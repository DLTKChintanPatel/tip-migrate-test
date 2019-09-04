// LINT_TAG C93A3DE84D832641C9FCFBA148C24802A5F258B8B2596B98CFDE3DC2A6C54A3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceCronsDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTypeExtHist;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ProcessAgentEscalationNcDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;


@Service(value = "InterfaceCronsService")
@Scope("singleton")
public class InterfaceCronsService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceCronsService.class);

    @Autowired
    private InterfaceCronsDAO interfaceCronsDAO;

    @Autowired
    private AgentLog agentLog;
    
    @Autowired
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Override
    Boolean processAgentRiROutings(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "RiRoutings";

        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);

            response = interfaceCronsDAO.processAgentRiRoutings(agentInfo, logId, logs, agentName);

        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Ri Routings");
        }

        return response;
    }
    
    @Override
    Boolean processAgentEscalation(AgentInfoDTO agentInfo, long logId) throws Exception {
        
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = true;
        String agentName = "Escalation";

        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);
            processAgentEscalationForNc(agentInfo);
            processAgentEscalationForNcTaskPlanning(agentInfo);
    //        processAgentEscalationForCa(agentInfo);
        
        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(logs, logId, agentName, e);
            response = false;
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Item Master");
        }

        return response;
    }
    
    private int getEscOverdueByNcStatus(NcTypeHist ncTypeHist, String ncStatus){
        int response = 0;
        switch (ncStatus) {
            case "NEW":
                response = ncTypeHist.getEscOverdueNew() != null ? ncTypeHist.getEscOverdueNew() : 0;
                break;
            case "SPR":
                response = ncTypeHist.getEscOverdueSpr() != null ? ncTypeHist.getEscOverdueSpr() : 0;
                break;
            case "WCA":
                response = ncTypeHist.getEscOverdueWca() != null ? ncTypeHist.getEscOverdueWca() : 0;
                break;
            case "WPD":
                response = ncTypeHist.getEscOverdueWpd() != null ? ncTypeHist.getEscOverdueWpd() : 0;
                break;
            case "WD":
                response = ncTypeHist.getEscOverdueWd() != null ? ncTypeHist.getEscOverdueWd() : 0;
                break;
            case "WA":
                response = ncTypeHist.getEscOverdueWa() != null ? ncTypeHist.getEscOverdueWa() : 0;
                break;
            case "WCL":
                response = ncTypeHist.getEscOverdueWcl() != null ? ncTypeHist.getEscOverdueWcl() : 0;
                break;
            default:
                break;
        }
        return response;
    }
    
    private void processAgentEscalationForNc (AgentInfoDTO agentInfo) throws Exception{
        List<String> ncStatusList = new ArrayList<>();
        ncStatusList.add("NEW");
        ncStatusList.add("SPR");
        ncStatusList.add("WCA");
        ncStatusList.add("WPD");
        ncStatusList.add("WD");
        ncStatusList.add("WA");
        ncStatusList.add("WCL");
        
        for(String ncStatus : ncStatusList){            
            List<ProcessAgentEscalationNcDTO> nonconformList = nonconformanceGeneralDAO.getNonconformanceList(ncStatus, agentInfo.getBusinessUnit());
            Date currentDate = dateUtils.getCurrentDBDate();

            if(nonconformList != null && nonconformList.size() > 0){
                  for(ProcessAgentEscalationNcDTO record : nonconformList){
                    Nonconform nonconformRecord = nonconformanceDAO.getNonconformance(record.getNcsn(), record.getBusinessUnit());
                    NcTypeHist ncTypeHist = ncTypeDAO.getNcTypeHist(nonconformRecord.getNcType(), nonconformRecord.getNcTypeRev() != null ? nonconformRecord.getNcTypeRev() : 0, record.getBusinessUnit());
                    if(ncTypeHist == null){
                       ncTypeHist = new NcTypeHist(); 
                    }
                    if(ncTypeHist.getNcTypeExtHist() == null) {
                        ncTypeHist.setNcTypeExtHist(new NcTypeExtHist());
                    }
                    Date compareDateWarnUser = dateUtils.addDay(currentDate, ncTypeHist.getEscNotifyNew() != null ? ncTypeHist.getEscNotifyNew() : 0);
                    
                    if (record.getActionDate() != null && record.getActionDate().compareTo(compareDateWarnUser) == -1) {
                        Nonconform ncEscalationRecord = nonconformanceGeneralDAO.getNcEscalationRecord(record.getNcnumber(), record.getNcStatus(), record.getBusinessUnit());
                        Date dateEscalationDue = dateUtils.addDay(currentDate, getEscOverdueByNcStatus(ncTypeHist, ncStatus));
                        if(ncEscalationRecord != null){
                            if (ncEscalationRecord.getNextEscDate() != null && ncEscalationRecord.getNextEscDate().compareTo(dateEscalationDue) == -1) {
                                String templateDescription = ncTypeHist.getNcTypeExtHist().getNotiTempltEscalation();
                                try {
                                    Boolean sendSuccess = notificationTemplateService.writeEmailRecordForNc(nonconformRecord, templateDescription, null, true, true);
                                    if(sendSuccess){
                                        nonconformRecord.setNextEscDate(dateEscalationDue);
                                        AcIds acIds = businessUnitDAO.getAcIds(businessUnitDAO.getAcIdsBum(nonconformRecord.getNcWhoResp(), nonconformRecord.getBusinessUnit()).getSupervisor());
                                        nonconformRecord.setLastEscLoginid(acIds.getLoginid());
                                        nonconformRecord.setRevision(nonconformRecord.getRevision() + 1);
                                        nonconformanceDAO.updateNonconformance(nonconformRecord);
                                    }
                                } catch (Exception ex) {
                                    java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                                }
                            }
                        } else{
                            String templateDescription = ncTypeHist.getNcTypeExtHist().getNotiTempltWarnUser();
                            try {
                                Boolean sendSuccess = notificationTemplateService.writeEmailRecordForNc(nonconformRecord, templateDescription, null, false, false); 
                                if(sendSuccess){
                                    nonconformRecord.setNextEscDate(dateEscalationDue);
                                    nonconformRecord.setRevision(nonconformRecord.getRevision() + 1);
                                    nonconformanceDAO.updateNonconformance(nonconformRecord);
                                }
                            } catch (Exception ex) {
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                            }
                        }
                    }
                }
            }
        }
    }
    
    private void processAgentEscalationForNcTaskPlanning (AgentInfoDTO agentInfo) throws Exception{
        List<NcTaskPlan> ncTaskPlanList = nonconformanceGeneralDAO.getNcTaskPlanList(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentDBDate();

        if(ncTaskPlanList != null && ncTaskPlanList.size() > 0){
              for(NcTaskPlan record : ncTaskPlanList){
                Nonconform nonconformRecord = nonconformanceDAO.getNonconformance(record.getNcsn(), record.getBusinessUnit());
                NcTaskCode ncTaskCode = nonconformanceGeneralDAO.getNcTaskCodeData(record.getTaskCode(), record.getBusinessUnit());
                NcTypeHist ncTypeHist = ncTypeDAO.getNcTypeHist(nonconformRecord.getNcType(), nonconformRecord.getNcTypeRev() != null ? nonconformRecord.getNcTypeRev() : 0, record.getBusinessUnit());
                if(ncTypeHist == null){
                    ncTypeHist = new NcTypeHist();
                }
                if(ncTypeHist.getNcTypeExtHist() == null) {
                    ncTypeHist.setNcTypeExtHist(new NcTypeExtHist());
                }
                
                Date compareDateWarnUser = dateUtils.addDay(currentDate, ncTypeHist.getTaskEscNotify() != null ? ncTypeHist.getTaskEscNotify() : 0);
                Date compareDateEscalation = dateUtils.addDay(currentDate, ncTypeHist.getTaskEscOverdue() != null ? ncTypeHist.getTaskEscOverdue() : 0);
                
                if((record.getDateActionDue() != null && record.getDateActionDue().compareTo(compareDateWarnUser) == -1) && record.getNextEscDate() == null){
                    if((ncTaskCode.getTaskPlanType().equals("B") && record.getTaskComplete().equals("F") && record.getInspectComplete().equals("F"))
                        || (ncTaskCode.getTaskPlanType().equals("T") && record.getTaskComplete().equals("F")) 
                        || (ncTaskCode.getTaskPlanType().equals("I") && record.getInspectComplete().equals("F")))
                    {
                        String templateDescription = ncTypeHist.getNcTypeExtHist().getNotiTempltWarnUser();
                        Boolean sendSuccess = notificationTemplateService.writeEmailRecordForNcTaskPlanning(nonconformRecord, templateDescription, null, false, false, record.getAssignTo());
                        if(sendSuccess){
                            Date newNextEscalationDate = dateUtils.addDay(currentDate, ncTypeHist.getTaskEscOverdue() != null ? ncTypeHist.getTaskEscOverdue() : 0);
                            record.setNextEscDate(newNextEscalationDate);
                            record.setLastEscLoginid(record.getAssignTo());
                            record.setRevision(record.getRevision() + 1);
                            nonconformanceTaskDAO.saveNcTaskPlan(record);
                        }
                    }
                } else if(((record.getDateActionDue() != null && record.getDateActionDue().compareTo(compareDateEscalation) == -1) && record.getNextEscDate() != null)
                    && ((ncTaskCode.getTaskPlanType().equals("B") && record.getTaskComplete().equals("F") && record.getInspectComplete().equals("F"))
                    || (ncTaskCode.getTaskPlanType().equals("T") && record.getTaskComplete().equals("F")) 
                    || (ncTaskCode.getTaskPlanType().equals("I") && record.getInspectComplete().equals("F"))))
                {
                    String templateDescription = ncTypeHist.getNcTypeExtHist().getNotiTempltEscalation();
                    Boolean sendSuccess = notificationTemplateService.writeEmailRecordForNcTaskPlanning(nonconformRecord, templateDescription, null, false, true, record.getAssignTo());
                    if(sendSuccess){
                        Date newNextEscalationDate = dateUtils.addDay(currentDate, ncTypeHist.getTaskEscOverdue() != null ? ncTypeHist.getTaskEscOverdue() : 0);
                        record.setNextEscDate(newNextEscalationDate);
                        record.setLastEscLoginid(record.getAssignTo());
                        record.setRevision(record.getRevision() + 1);
                        nonconformanceTaskDAO.saveNcTaskPlan(record);
                    }
                }
            }
        }
    }
    
    /*private void processAgentEscalationForCa (AgentInfoDTO agentInfo, List<String> ncStatusList) throws Exception{
        for(String ncStatus : ncStatusList){
            List<ProcessAgentEscalationNcDTO> nonconformList = nonconformanceGeneralDAO.getNonconformanceList(ncStatus, agentInfo.getBusinessUnit());
            Date currentDate = dateUtils.getCurrentDBDate();

            if(nonconformList != null && nonconformList.size() > 0){
                  for(ProcessAgentEscalationNcDTO record : nonconformList){
                    Nonconform nonconformRecord = nonconformanceGeneralDAO.getNonconformanceByPk(record.getNonconformPk());
                    NcTypeHist ncTypeHist = ncTypeDAO.getNcTypeHist(nonconformRecord.getNcType(), nonconformRecord.getNcTypeRev(), record.getBusinessUnit());
                    if(ncTypeHist.getNcTypeExtHist() == null) {
                        ncTypeHist.setNcTypeExtHist(new NcTypeExtHist());
                    }
                    Date compareDateWarnUser = dateUtils.addDay(currentDate, ncTypeHist.getEscNotifyNew() != null ? ncTypeHist.getEscNotifyNew() : 0);
                    if (record.getActionDate() != null && record.getActionDate().compareTo(compareDateWarnUser) == -1) {
                        Nonconform ncEscalationRecord = nonconformanceGeneralDAO.getNcEscalationRecord(record.getNcnumber(), record.getNcStatus(), record.getBusinessUnit());
                        Date dateEscalationDue = dateUtils.addDay(currentDate, getEscOverdueByNcStatus(ncTypeHist, ncStatus));
                        if(ncEscalationRecord != null){
                            if (ncEscalationRecord.getNextEscDate() != null && ncEscalationRecord.getNextEscDate().compareTo(dateEscalationDue) == -1) {
                                String templateDescription = ncTypeHist.getNcTypeExtHist().getNotiTempltEscalation();
                                try {
                                    Boolean sendSuccess = notificationTemplateService.writeEmailRecordForNc(nonconformRecord, templateDescription, null, true, true);
                                    if(sendSuccess){
                                        nonconformRecord.setNextEscDate(dateEscalationDue);
                                        AcIds acIds = businessUnitDAO.getAcIds(businessUnitDAO.getAcIdsBum(nonconformRecord.getNcWhoResp(), nonconformRecord.getBusinessUnit()).getSupervisor());
                                        nonconformRecord.setLastEscLoginid(acIds.getLoginid());
                                        nonconformRecord.setRevision(nonconformRecord.getRevision() + 1);
                                        nonconformanceDAO.updateNonconformance(nonconformRecord);
                                    }
                                } catch (Exception ex) {
                                    java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                                }
                            }
                        } else{
                            String templateDescription = ncTypeHist.getNcTypeExtHist().getNotiTempltWarnUser();
                            try {
                                Boolean sendSuccess = notificationTemplateService.writeEmailRecordForNc(nonconformRecord, templateDescription, null, true, false); 
                                if(sendSuccess){
                                    nonconformRecord.setNextEscDate(dateEscalationDue);
                                    nonconformRecord.setRevision(nonconformRecord.getRevision() + 1);
                                    nonconformanceDAO.updateNonconformance(nonconformRecord);
                                }
                            } catch (Exception ex) {
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                            }
                        }
                    }
                }
            }
        }
    }*/
}
