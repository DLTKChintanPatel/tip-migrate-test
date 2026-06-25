// LINT_TAG 436DDD4CFE18B8148B5937E850888314F8B7D7A29DE58A9FFD9BEEE6D00F6526
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.ApqTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.FailureModeEffectsDAO;
import com.tiptech.tipqadatamodel.dao.FmeTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GtLocationDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.GtPreventMaintenanceDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.InterfaceCronsDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.ProcessAgentEscalationChDTO;
import com.tiptech.tipqadatamodel.dao.RiskManagementDAO;
import com.tiptech.tipqadatamodel.dao.RskTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.SfeClockDAO;
import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.dao.TrainingManagementDAO;
import com.tiptech.tipqadatamodel.dao.GLocationCodeDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AgentOptions;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeExt;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.ChTypeExt;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmTypeExtHist;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import com.tiptech.tipqadatamodel.domain.ExternalClockData;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeExt;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.domain.SrLetterDistribution;
import com.tiptech.tipqadatamodel.domain.TSRLetterDistributionOptions;
import com.tiptech.tipqadatamodel.domain.TSRMonthlyResultOptions;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.EmailResponseDTO;
import com.tiptech.tipqadatamodel.dto.ExternalApiConnectionResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.ProcessAgentEscalationCaDTO;
import com.tiptech.tipqadatamodel.dto.ProcessAgentEscalationDmDTO;
import com.tiptech.tipqadatamodel.dto.ProcessAgentEscalationNcDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.SrLetterDistributionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrLetterDistributionListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceDateListDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ExternalClockSendDataToApiFromCronRequestDTO;
import com.tiptech.tipqaservices.dto.TmNotificationTemplateFieldsDTO;
import com.tiptech.tipqaservices.dto.UserIdAndClockoutTimeDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.logging.Level;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;


@Service(value = "InterfaceCronsService")
@Scope("singleton")
public class InterfaceCronsService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceCronsService.class);

    @Autowired
    private InterfaceCronsDAO interfaceCronsDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    SupplierPerformanceService supplierPerformanceService;

    @Autowired
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private CaTaskPlanDAO caTaskPlanDAO;

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    private ChTypeDAO chTypeDAO;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private DMTypeDAO dmTypeDAO;

    @Autowired
    private AuditDAO auditDAO;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private GtTypeDOA gtTypeDAO;

    @Autowired
    private GtLocationDAO gtLocationDao;

    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    private TrainingManagementDAO trainingManagementDAO;

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private ApqTaskPlanDAO apqTaskPlanDAO;

    @Autowired
    private FailureModeEffectsDAO failureModeEffectsDAO;

    @Autowired
    private FmeTypeDAO fmeTypeDAO;

    @Autowired
    private FmeTaskPlanDAO fmeTaskPlanDAO;

    @Autowired
    private SupplierPerformanceReportService supplierPerformanceReportService;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CmTaskPlanDAO cmTaskPlanDAO;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private RiskManagementDAO riskManagementDAO;

    @Autowired
    private RskTypeDAO rskTypeDAO;

    @Autowired
    private RskTaskPlanDAO rskTaskPlanDAO;

    @Autowired
    private SfeClockDAO sfeClockDAO;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private UtilService utilService;

    @Autowired
    private AcIdsDAO acIdsDAO;

    @Autowired
    private GLocationCodeDAO gLocationCodeDAO;

    @Override
    Boolean processAgentRiROutings(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "RiRoutings";

        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);

            response = interfaceCronsDAO.processAgentRiRoutings(agentInfo, logId, logs, agentName);

        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Ri Routings");
        }

        return response;
    }

    @Override
    Boolean processAgentEscalation(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = true;
        String agentName = "Escalation";

        try {
//            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723] processAgentEscalation START BU=" + agentInfo.getBusinessUnit()
                            + " agentType=" + agentInfo.getAgentType() + " logId=" + logId, logs);
            logger.debug("processAgentEscalationForNc");
            processAgentEscalationForNc(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForNcTaskPlanning");
            processAgentEscalationForNcTaskPlanning(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForCh");
            processAgentEscalationForCh(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForCa");
            processAgentEscalationForCa(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForCaTaskPlanning");
            processAgentEscalationForCaTaskPlanning(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForDm");
            processAgentEscalationForDm(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForAm");
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723] --> calling processAgentEscalationForAm", logs);
            processAgentEscalationForAm(agentInfo, logId, logs);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723] <-- returned from processAgentEscalationForAm", logs);
            logger.debug("processAgentEscalationForGt");
            processAgentEscalationForGt(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForTm");
            processAgentEscalationForTm(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForApq");
            processAgentEscalationForApq(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForApqTaskPlanning");
            processAgentEscalationForApqTaskPlanning(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForFme");
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723] --> calling processAgentEscalationForFme", logs);
            processAgentEscalationForFme(agentInfo, logId, logs);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723] <-- returned from processAgentEscalationForFme", logs);
            logger.debug("processAgentEscalationForFmeTaskPlanning");
            processAgentEscalationForFmeTaskPlanning(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForCm");
            processAgentEscalationForCm(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForCmTaskPlanning");
            processAgentEscalationForCmTaskPlanning(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForRsk");
            processAgentEscalationForRsk(agentInfo, logId, logs);
            logger.debug("processAgentEscalationForRskTaskPlanning");
            processAgentEscalationForRskTaskPlanning(agentInfo, logId, logs);


            logger.debug("processAgentEscalation Complete");

        } catch (Exception e) {
            e.printStackTrace();
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
            response = false;
        } finally {
            agentLog.pushAgentLog(logs, true);
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Escalation");
        }
        logger.debug("processAgentEscalation return");
        return response;
    }

    private Integer getEscOverdueByNcStatus(NcTypeHistDTO ncTypeHist, String ncStatus){
        Integer response = null;
        switch (ncStatus) {
            case "NEW":
                response = ncTypeHist.getEscOverdueNew();
                break;
            case "SPR":
                response = ncTypeHist.getEscOverdueSpr();
                break;
            case "WCA":
                response = ncTypeHist.getEscOverdueWca();
                break;
            case "WPD":
                response = ncTypeHist.getEscOverdueWpd();
                break;
            case "WD":
                response = ncTypeHist.getEscOverdueWd();
                break;
            case "WA":
                response = ncTypeHist.getEscOverdueWa();
                break;
            case "WCL":
                response = ncTypeHist.getEscOverdueWcl();
                break;
            default:
                break;
        }
        return response;
    }

//    private Integer getEscNotifyByCaStatus(CaTypeHistDTO caTypeHist, String caStatus){
//        Integer response = null;
//        switch (caStatus) {
//            case "NEW":
//                response = caTypeHist.getEscNotifyNew();
//                break;
//            case "WCA":
//                response = caTypeHist.getEscNotifyWca();
//                break;
//            case "WA":
//                response = caTypeHist.getEscNotifyWa();
//                break;
//            case "WFL":
//                response = caTypeHist.getEscNotifyWfl();
//                break;
//            case "WCL":
//                response = caTypeHist.getEscNotifyWcl();
//                break;
//            default:
//                break;
//        }
//        return response;
//    }

    private Integer getEscOverdueByCaStatus(CaTypeHistDTO caTypeHist, String caStatus){
        Integer response = 0;
        switch (caStatus) {
            case "NEW":
                response = caTypeHist.getEscOverdueNew();
                break;
            case "WCA":
                response = caTypeHist.getEscOverdueWca();
                break;
            case "WA":
                response = caTypeHist.getEscOverdueWa();
                break;
            case "WFL":
                response = caTypeHist.getEscOverdueWfl();
                break;
            case "WCL":
                response = caTypeHist.getEscOverdueWcl();
                break;
            default:
                break;
        }
        return response;
    }

    private Integer getEscOverdueByDmStatus(DmTypeHist dmTypeHist, String dmStatus){
        Integer response = null;
        switch (dmStatus) {
            case "WE":
                response = dmTypeHist.getEscOverdueWe();
                break;
            case "WA":
                response = dmTypeHist.getEscOverdueWa();
                break;
            case "WR":
                response = dmTypeHist.getEscOverdueWr();
                break;
            case "REL":
                response = dmTypeHist.getEscOverdueRel();
                break;
            default:
                break;
        }
        return response;
    }

    private Integer getEscOverdueByGtStatus(GtType gtType, EnumTypes.GT_NOTIFICATION_TYPE gtNotificationType){
        Integer response = null;
        switch (gtNotificationType) {
            case CALIBRATION:
                response = gtType.getEscOverdueCalib();
                break;
            case TRANSACTION:
                response = gtType.getEscOverdueTran();
                break;
            case PREVENTIVE_MAINTENANCE:
                response = gtType.getEscOverduePm();
                break;
            default:
                break;
        }
        return response;
    }

//    private int getEscNotifyByCaStatus(CaTypeHistDTO caTypeHist, String caStatus){
//        int response = 0;
//        switch(caStatus){
//            case "NEW":
//                response = caTypeHist.getEscNotifyNew()  != null ? caTypeHist.getEscNotifyNew() : 0;
//                break;
//            case "WCA":
//                response = caTypeHist.getEscNotifyWca() != null ? caTypeHist.getEscNotifyWca() : 0;
//                break;
//            case "WA":
//                response = caTypeHist.getEscNotifyWa() != null ? caTypeHist.getEscNotifyWa() : 0;
//                break;
//            case "WFL":
//                response = caTypeHist.getEscNotifyWfl() != null ? caTypeHist.getEscNotifyWfl() : 0;
//                break;
//            case "WCL":
//                response = caTypeHist.getEscNotifyWcl() != null ? caTypeHist.getEscNotifyWcl() : 0;
//                break;
//            default:
//                break;
//        }
//        return response;
//    }

    private void processAgentEscalationForNc(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        List<String> ncStatusList = new ArrayList<>();
        ncStatusList.add("NEW");
        ncStatusList.add("SPR");
        ncStatusList.add("WCA");
        ncStatusList.add("WPD");
        ncStatusList.add("WD");
        ncStatusList.add("WA");
        ncStatusList.add("WCL");
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent EscalationForNc.",
                logs);
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        for (String ncStatus : ncStatusList) {
            List<ProcessAgentEscalationNcDTO> nonconformList = nonconformanceGeneralDAO.getNonconformanceList(ncStatus, agentInfo.getBusinessUnit());
            Date currentDate = dateUtils.getCurrentUTCDate();
            if (nonconformList != null && nonconformList.size() > 0) {
                for (ProcessAgentEscalationNcDTO record : nonconformList) {
                    Nonconform nonconformRecord = nonconformanceDAO.getNonconformance(record.getNcsn(), record.getBusinessUnit());
                    NcTypeHistDTO ncTypeHist = ncTypeDAO.getNcTypeHistForBu(nonconformRecord.getNcType(), nonconformRecord.getNcTypeRev() != null ? nonconformRecord.getNcTypeRev() : 0, record.getBusinessUnit());
                    if (ncTypeHist == null) {
                        ncTypeHist = new NcTypeHistDTO();
                    }
                    EmailResponseDTO emailResponse = null;

                    Date dateEscalationDue = null;
                    Integer escOverdue = getEscOverdueByNcStatus(ncTypeHist, ncStatus);
                    if ( escOverdue != null && escOverdue != 0 ) {
                        dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), nonconformRecord.getBusinessUnit());
                    }
                    if (nonconformRecord.getNextEscDate() != null && nonconformRecord.getNextEscDate().compareTo(currentDate) < 1) {
                        if (!StringHelper.isNullorEmpty(nonconformRecord.getLastEscLoginid())) {
                            String templateDescription = ncTypeHist.getNotiTempltEscalation();
                            try {
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Started to send email for NonconformRecord  : " + record.getNcsn() + ".",
                                            logs);
                                    emailResponse = notificationTemplateService.writeEmailRecordForNc(nonconformRecord, templateDescription, null, true, true, false);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }
                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                                        clearEscFieldsForNC(nonconformRecord);
                                    } else {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), nonconformRecord.getBusinessUnit());
                                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForNC(nonconformRecord);
                                        } else {
                                            nonconformRecord.setNextEscDate(dateEscalationDue);
                                            nonconformRecord.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }
                                    }
                                    nonconformRecord.setRevision(nonconformRecord.getRevision() + 1);
                                    nonconformRecord.setDateModified(currentDate);
                                    nonconformRecord.setWhoModified("system");
                                    nonconformanceDAO.updateNonconformance(nonconformRecord);

                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email sent successfully.",
                                            logs);
                                    }
                                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email was not sent.",
                                            logs);

                                }
                            } catch (Exception ex) {
                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                        "InterfaceCronsService.processAgentEscalationForNc Exception evaluating Email Writing: "
                                                + ex.getMessage(),
                                        logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                            }
                        } else {
                            String templateDescription = ncTypeHist.getNotiTempltWarnUser();
                            try {
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Started to send email for NonconformRecord  : " + record.getNcsn() + ".",
                                            logs);
                                    emailResponse = notificationTemplateService.writeEmailRecordForNc(nonconformRecord, templateDescription, null, true, false, false);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }
                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.getLastSuccessfulSentId() != null) {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), nonconformRecord.getBusinessUnit());
                                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForNC(nonconformRecord);
                                        } else {
                                            nonconformRecord.setNextEscDate(dateEscalationDue);
                                            nonconformRecord.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }
                                    } else {
                                        clearEscFieldsForNC(nonconformRecord);
                                    }
                                    nonconformRecord.setRevision(nonconformRecord.getRevision() + 1);
                                    nonconformRecord.setDateModified(currentDate);
                                    nonconformRecord.setWhoModified("system");
                                    nonconformanceDAO.updateNonconformance(nonconformRecord);
                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                                "Email sent Successfully.",
                                                logs);
                                    }
                                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email was not sent.",
                                            logs);
                                }
                            } catch (Exception ex) {
                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                        "InterfaceCronsService.processAgentEscalationForNc Exception evaluating Email Writing: "
                                                + ex.getMessage(),
                                        logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                            }
                        }
                    }
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent EscalationForNc.",
                logs);
    }



    private void processAgentEscalationForTm(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        TmSetup tmSetup = tmCodeMaintDAO.getTmSetupRecord(agentInfo.getBusinessUnit());
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent EscalationForTm.",
                logs);
        if(tmSetup == null || ((tmSetup.getEscNotify() == null || tmSetup.getEscNotify() == 0)
                && (tmSetup.getEscOverdue() == null || tmSetup.getEscOverdue() == 0))) {
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Completed Agent EscalationForTm.",
                    logs);
            return;
        }
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        List<PersonnelToSkillRelationDTO> personnelToSkillRelationRecord = gInspSkillLevelDAO.getPersonnelToSkillRelationByBu(agentInfo.getBusinessUnit());
        List<GSkillsToEmp> skillRelationsToUpdate = new ArrayList<>();
        if(personnelToSkillRelationRecord != null && personnelToSkillRelationRecord.size() > 0) {
            Date currentDate = dateUtils.getCurrentUTCDate();
            Date dateEscalationDue = null;
            Integer escOverdue = tmSetup.getEscOverdue();
            if (escOverdue != null && escOverdue != 0) {
                dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), agentInfo.getBusinessUnit());
            }
            for (PersonnelToSkillRelationDTO record : personnelToSkillRelationRecord) {
                EmailResponseDTO emailResponse = null;
                String subject = "";
                String templateDescription = "";

                TmNotificationTemplateFieldsDTO templateFieldsDTO = new TmNotificationTemplateFieldsDTO();
                templateFieldsDTO.setPersonnelFirstName(record.getFirstName());
                templateFieldsDTO.setPersonnelLastName(record.getLastName());
                templateFieldsDTO.setSkillLevel(record.getSkillLevel());
                templateFieldsDTO.setDateSkillExpires(record.getDateSkillExpires());
                templateFieldsDTO.setLoginId(record.getLoginId());
                templateFieldsDTO.setBusinessUnit(record.getBusinessUnit());
                templateFieldsDTO.setPersonnelId(record.getPersonnelId());
                templateFieldsDTO.setPisn(record.getPisn());
                templateFieldsDTO.setLastEscLoginId(record.getLastEscLoginId());

                GSkillsToEmp skillsToEmp = trainingManagementDAO.getGSkillsToEmpByPk(record.getgSkillsToEmpPk());

                if (record.getNextEscDate() != null && record.getNextEscDate().compareTo(currentDate) <= 0 && tmSetup.getEscNotify() != null && StringHelper.isNullorEmpty(record.getLastEscLoginId())) {
                    //Tm Escalation Cron-Warn User

                    subject = "TIPQA Alert: Skill Level Expiration  - Warning";
                    templateDescription = "<FISRT NAME> <LAST NAME>  Skill Level <SKILL LEVEL> is due to expire on <DATE SKILL EXPIRES>";

                    try {
                        if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Started to send email for Personnel to skill level record  : Personnel Id " + record.getPersonnelId() + " to Skill Level " + record.getSkillLevel() + ".",
                                    logs);
                            if("U".equals(tmSetup.getEscSentTo()) || "B".equals(tmSetup.getEscSentTo())) {
                                emailResponse = notificationTemplateService.writeEmailRecordForTm(templateFieldsDTO, templateDescription, true, false, subject);
                            }
                            if("S".equals(tmSetup.getEscSentTo()) || "B".equals(tmSetup.getEscSentTo())) {
                                templateFieldsDTO.setLastEscLoginId(templateFieldsDTO.getPersonnelId());
                                emailResponse = notificationTemplateService.writeEmailRecordForTm(templateFieldsDTO, templateDescription, true, true, subject);
                            }
                        } else {
                            emailResponse = mockingEmailSent();
                        }
                        if (emailResponse != null && emailResponse.isSentSuccess()) {
                            if(emailResponse.getLastSentSuccessfulPersonnelId() != null && skillsToEmp != null) {
                                TmPersonnelBum personnelBum = trainingManagementDAO.getTmPersonalBum(emailResponse.getLastSentSuccessfulPersonnelId().getPisn(),
                                        templateFieldsDTO.getBusinessUnit());
                                if(dateEscalationDue == null || personnelBum == null || StringHelper.isNullorEmpty(personnelBum.getSupervisor())) {
                                    skillsToEmp.setNextEscDate(null);
                                    skillsToEmp.setLastEscLoginid(null);
                                } else {
                                    skillsToEmp.setNextEscDate(dateEscalationDue);
                                    skillsToEmp.setLastEscLoginid(emailResponse.getLastSentSuccessfulPersonnelId().getPersonnelId());
                                }
                                skillsToEmp.setRevision(skillsToEmp.getRevision() + 1);
                                skillsToEmp.setWhoModified("system");
                                skillsToEmp.setDateModified(currentDate);
                                skillRelationsToUpdate.add(skillsToEmp);
                            }
                            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email sent successfully.",
                                        logs);
                            }
                        } else {
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Email was not sent.",
                                    logs);
                        }
                    } catch (Exception ex) {
                        String stackTrace = AgentUtil.getStackTraceMessage(ex);
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                "InterfaceCronsService.processAgentEscalationForTm Exception evaluating Email Writing: "
                                        + ex.getMessage(),
                                logs, stackTrace);
                        java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                } else if(record.getNextEscDate() != null && dateEscalationDue != null && record.getNextEscDate().compareTo(dateEscalationDue) < 0 && !StringHelper.isNullorEmpty(record.getLastEscLoginId())) {
                    //Tm Escalation Cron- Escalate
                    templateDescription = "<FISRT NAME> <LAST NAME>  Skill Level <SKILL LEVEL> is due to expire on <DATE SKILL EXPIRES>  and has been escalated";
                    subject = "TIPQA Alert: Skill Level Expiration  - Escalation";
                    try {
                        if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Started to send email for Personnel to skill level record  : Personnel Id " + record.getPersonnelId() + " to Skill Level " + record.getSkillLevel() + ".",
                                    logs);
                            templateFieldsDTO.setLastEscLoginId(record.getLastEscLoginId());
                            emailResponse = notificationTemplateService.writeEmailRecordForTm(templateFieldsDTO, templateDescription, true, true, subject);
                        } else {
                            emailResponse = mockingEmailSent();
                        }
                        if (emailResponse != null && emailResponse.isSentSuccess()) {
                            if(emailResponse.getLastSentSuccessfulPersonnelId() != null && skillsToEmp != null) {
                                TmPersonnelBum personnelBum = trainingManagementDAO.getTmPersonalBum(emailResponse.getLastSentSuccessfulPersonnelId().getPisn(),
                                        templateFieldsDTO.getBusinessUnit());
                                if (personnelBum == null || StringHelper.isNullorEmpty(personnelBum.getSupervisor())) {
                                    skillsToEmp.setNextEscDate(null);
                                    skillsToEmp.setLastEscLoginid(null);
                                } else {
                                    skillsToEmp.setNextEscDate(dateEscalationDue);
                                    skillsToEmp.setLastEscLoginid(record.getPersonnelId());
                                }
                                skillsToEmp.setRevision(skillsToEmp.getRevision() + 1);
                                skillsToEmp.setWhoModified("system");
                                skillsToEmp.setDateModified(currentDate);
                                skillRelationsToUpdate.add(skillsToEmp);
                            }
                            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email sent Successfully.",
                                        logs);
                            }
                        } else {
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Email was not sent.",
                                    logs);
                        }
                    } catch (Exception ex) {
                        String stackTrace = AgentUtil.getStackTraceMessage(ex);
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                "InterfaceCronsService.processAgentEscalationForTm Exception evaluating Email Writing: "
                                        + ex.getMessage(),
                                logs, stackTrace);
                        java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            }
            if(skillRelationsToUpdate != null && skillRelationsToUpdate.size() > 0) {
                trainingManagementDAO.saveOrUpdateObjects(skillRelationsToUpdate);
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent EscalationForTm.",
                logs);
    }

    private boolean shouldSendNotificationToAssigneeForAM(AmRecord amRecord, AmType amType, Date currentDate) {
        return (!"T".equals(amRecord.getAssigneeNotified()))
                && amRecord.getScheduledDate() != null
                && amType.getAssigneeDelay() != null
                && (!StringHelper.isNullorEmpty(amRecord.getAssignedTo()))
                && dateUtils.isTheDateWithinRange(
                    amRecord.getScheduledDate(),
                    currentDate,
                    nextDateInRange.calculateNextDate(currentDate, amType.getAssigneeDelay().intValue(), amRecord.getBusinessUnit())
                );
    }

    private boolean shouldSendNotificationToAuditedForAM(AmRecord amRecord, AmType amType, Date currentDate) {
        return (!"T".equals(amRecord.getAuditedNotified()))
                && amRecord.getScheduledDate() != null
                && amType.getAuditedDelay() != null
                && (!StringHelper.isNullorEmpty(amRecord.getToBeAudited()))
                && dateUtils.isTheDateWithinRange(
                    amRecord.getScheduledDate(),
                    currentDate,
                    nextDateInRange.calculateNextDate(currentDate, amType.getAuditedDelay().intValue(), amRecord.getBusinessUnit())
                );
    }

    private EmailResponseDTO processNotificationToAssignedForAmRecord(AmRecord record,
                                                                      AmType amType,
                                                                      AmTypeExt amTypeExt,
                                                                      Date currentDate,
                                                                      AgentInfoDTO agentInfo,
                                                                      long logId,
                                                                      List<AgentLogDTO> logs) {
        EmailResponseDTO emailResponseAssigned = null;
        try {
            if (shouldSendNotificationToAssigneeForAM(record, amType, currentDate)) {
                String templateDescription = amTypeExt.getNotiTempltAssigned();

                agentLog.addNextAgentLog(agentInfo, logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Started to send email for AmRecord : " + record.getAmsn() + ".",
                        logs);
                emailResponseAssigned = notificationTemplateService.writeEmailRecordForAm(record, templateDescription, null, false, false, false);
                if (emailResponseAssigned != null && emailResponseAssigned.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was sent  successfully.",
                            logs);
                } else if (emailResponseAssigned != null && !emailResponseAssigned.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);
                }

            }
        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processNotificationToAssignedForAmRecord Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
        return emailResponseAssigned;
    }

    private EmailResponseDTO processNotificationToAuditedForAmRecord(AmRecord record,
                                                                     AmType amType,
                                                                     AmTypeExt amTypeExt,
                                                                     Date currentDate,
                                                                     AgentInfoDTO agentInfo,
                                                                     long logId,
                                                                     List<AgentLogDTO> logs) {
        EmailResponseDTO emailResponseAudited = null;
        try {
            if (shouldSendNotificationToAuditedForAM(record, amType, currentDate)) {
                String templateDescription = amTypeExt.getNotiTempltAudited();
                agentLog.addNextAgentLog(agentInfo, logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Started to send email for AmRecord  " + record.getAmsn() + ".",
                        logs);
                emailResponseAudited = notificationTemplateService.writeEmailRecordForAm(record, templateDescription, null, false, false, true);

                if (emailResponseAudited != null && emailResponseAudited.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was sent successfully.",
                            logs);
                } else if (emailResponseAudited != null && !emailResponseAudited.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);
                }
            }
        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processNotificationToAuditedForAmRecord Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
        return emailResponseAudited;
    }

    private void processNotificationForAmRecord(AmRecord record, AmType amType, AmTypeExt amTypeExt, Date currentDate,
                                                AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723][AM-Notif] ENTRY amsn=" + record.getAmsn()
                            + " assigneeNotified=" + record.getAssigneeNotified()
                            + " auditedNotified=" + record.getAuditedNotified()
                            + " assignedTo=" + record.getAssignedTo()
                            + " toBeAudited=" + record.getToBeAudited(), logs);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723][AM-Notif] amsn=" + record.getAmsn()
                            + " assigneeDelay=" + (amType != null ? amType.getAssigneeDelay() : "null")
                            + " auditedDelay=" + (amType != null ? amType.getAuditedDelay() : "null"), logs);
            String assigneeNotified = record.getAssigneeNotified();
            String auditedNotified = record.getAuditedNotified();
            GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723][AM-Notif] amsn=" + record.getAmsn()
                            + " enableEmailAgent=" + (businessUnitRecord != null && businessUnitRecord.getgBusinessUnitExt() != null
                                                       ? businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent() : "null"), logs);

            EmailResponseDTO emailResponseAssigned = null;
            EmailResponseDTO emailResponseAudited = null;
            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                emailResponseAssigned = processNotificationToAssignedForAmRecord(record, amType, amTypeExt, currentDate, agentInfo, logId, logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][AM-Notif] amsn=" + record.getAmsn()
                                + " assignedEmailResult: "
                                + (emailResponseAssigned != null
                                    ? "sentSuccess=" + emailResponseAssigned.isSentSuccess()
                                            + " supNotFound=" + emailResponseAssigned.isSupervisorNotFound()
                                    : "null"), logs);
                emailResponseAudited = processNotificationToAuditedForAmRecord(record, amType, amTypeExt, currentDate, agentInfo, logId, logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][AM-Notif] amsn=" + record.getAmsn()
                                + " auditedEmailResult: "
                                + (emailResponseAudited != null
                                    ? "sentSuccess=" + emailResponseAudited.isSentSuccess()
                                            + " supNotFound=" + emailResponseAudited.isSupervisorNotFound()
                                    : "null"), logs);
            } else {
                emailResponseAssigned = mockingEmailSent();
                emailResponseAudited = mockingEmailSent();
            }

            boolean updateAmRecord = false;

            if (emailResponseAssigned != null && emailResponseAssigned.isSentSuccess()) {
                updateAmRecord = true;
                assigneeNotified = "T";
            }
            if (emailResponseAudited != null && emailResponseAudited.isSentSuccess()) {
                updateAmRecord = true;
                auditedNotified = "T";
            }
            if (updateAmRecord) {
                record.setRevision(record.getRevision() + 1);
                record.setAssigneeNotified(assigneeNotified);
                record.setAuditedNotified(auditedNotified);
                auditDAO.updateAmRecord(record, false);
            }
        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processNotificationForAmRecord Exception updating AM Record: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

    private void processEscalationEmailForAmRecord(AmRecord record, AmType amType, AmTypeExt amTypeExt, Date currentDate,
                                              AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723][AM-Esc] ENTRY amsn=" + record.getAmsn()
                            + " auditType=" + record.getAuditType()
                            + " auditStatus=" + record.getAuditStatus()
                            + " BU=" + record.getBusinessUnit()
                            + " escOverdue=" + (amType != null ? amType.getEscOverdue() : "null"), logs);
            GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            AmRecord recordEsc = auditDAO.getAmRecordEscalation(record.getAuditType(), record.getAuditStatus(), record.getBusinessUnit(), record.getAmsn());
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723][AM-Esc] getAmRecordEscalation result for amsn=" + record.getAmsn() + ": "
                            + (recordEsc != null
                                ? "FOUND nextEscDate=" + recordEsc.getNextEscDate()
                                        + " lastEscLoginid=" + recordEsc.getLastEscLoginid()
                                : "NULL"), logs);
            if (recordEsc != null && recordEsc.getNextEscDate() != null && recordEsc.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid()) ?
                        amTypeExt.getNotiTempltWarnUser() : amTypeExt.getNotiTempltEscalation();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid());
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][AM-Esc] amsn=" + record.getAmsn()
                                + " sendToSupervisor=" + sendToSupervisor
                                + " template=" + templateDescription
                                + " (lastEscLoginid=" + recordEsc.getLastEscLoginid() + ")", logs);
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for Audit Record  : " + recordEsc.getAmsn() + ".",
                            logs);
                    emailResponse = notificationTemplateService.writeEmailRecordForAm(recordEsc,
                            templateDescription,
                            null,
                            true,
                            sendToSupervisor,
                            false);
                } else {
                    emailResponse = mockingEmailSent();
                }
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][AM-Esc] writeEmailRecordForAm result amsn=" + record.getAmsn()
                                + " sentSuccess=" + (emailResponse != null ? emailResponse.isSentSuccess() : "null")
                                + " supNotFound=" + (emailResponse != null ? emailResponse.isSupervisorNotFound() : "null")
                                + " lastSuccessfulSentId=" + (emailResponse != null && emailResponse.getLastSuccessfulSentId() != null
                                                              ? emailResponse.getLastSuccessfulSentId().getLoginid() : "null"), logs);
                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    if (amType.getEscOverdue() == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForAM(recordEsc);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                recordEsc.getBusinessUnit());
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "[BUG-2326723][AM-Esc] getAcIdsBum result for loginid=" + emailResponse.getLastSuccessfulSentId().getLoginid()
                                        + " BU=" + recordEsc.getBusinessUnit() + ": "
                                        + (acIdsBum != null
                                            ? "FOUND supervisor=" + acIdsBum.getSupervisor()
                                            : "NULL"), logs);
                                          if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForAM(recordEsc);
                        } else {
                            recordEsc.setNextEscDate(nextDateInRange.calculateNextDate(currentDate, amType.getEscOverdue().intValue(), recordEsc.getBusinessUnit()));
                            recordEsc.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    recordEsc.setRevision(recordEsc.getRevision() + 1);
                    recordEsc.setDateModified(currentDate);
                    recordEsc.setWhoModified("system");
                    auditDAO.updateAmRecord(recordEsc, false);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);

                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processEscalationEmailForAmRecord Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

    private void processAgentEscalationForAm(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        List<String> amStatusList = new ArrayList<>();
        amStatusList.add("W");
        amStatusList.add("S");
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent EscalationForAm.",
                logs);

        for (String amStatus : amStatusList) {
            List<AmRecord> amRecordList = auditDAO.getAmRecordList(amStatus, agentInfo.getBusinessUnit());
            Date currentDate = dateUtils.getCurrentUTCDate();
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723][AM] BU=" + agentInfo.getBusinessUnit()
                            + " status=" + amStatus
                            + " records found=" + (amRecordList != null ? amRecordList.size() : 0)
                            + " currentDate=" + currentDate, logs);
            if (amRecordList != null && amRecordList.size() > 0) {
                for (AmRecord record : amRecordList) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][AM] === Processing amsn=" + record.getAmsn()
                                    + " auditType=" + record.getAuditType()
                                    + " auditTypeRev=" + record.getAuditTypeRev()
                                    + " BU=" + record.getBusinessUnit()
                                    + " status=" + record.getAuditStatus(), logs);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][AM] amsn=" + record.getAmsn()
                                    + " assignedTo=" + record.getAssignedTo()
                                    + " toBeAudited=" + record.getToBeAudited()
                                    + " scheduledDate=" + record.getScheduledDate()
                                    + " nextEscDate=" + record.getNextEscDate()
                                    + " lastEscLoginid=" + record.getLastEscLoginid(), logs);

                    List<String> buList = businessUnitService.getBusinessUnitList(record.getBusinessUnit());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][AM] *** Expanded buList for amsn=" + record.getAmsn()
                                    + " from BU=" + record.getBusinessUnit()
                                    + " --> " + buList, logs);

                    AmType amType = null;
                    AmTypeExt amTypeExt = null;
                    try {
                        long resolvedTypeRev = record.getAuditTypeRev() != null ? record.getAuditTypeRev() : 0;
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "[BUG-2326723][AM] >>> Calling getAmType(auditType=" + record.getAuditType()
                                        + ", typeRev=" + resolvedTypeRev
                                        + ", buList=" + buList + ")", logs);
                        amType = auditDAO.getAmType(record.getAuditType(), resolvedTypeRev, buList);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "[BUG-2326723][AM] <<< getAmType result for amsn=" + record.getAmsn() + ": "
                                        + (amType != null
                                            ? "FOUND amTypePk=" + amType.getAmTypePk()
                                                    + " BU=" + amType.getBusinessUnit()
                                                    + " typeRev=" + amType.getTypeRev()
                                                    + " RStatus=" + amType.getRStatus()
                                            : "NULL"), logs);

                        if (amType != null) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "[BUG-2326723][AM] >>> Calling getAmTypeExt(amTypePk=" + amType.getAmTypePk() + ")", logs);
                            amTypeExt = auditDAO.getAmTypeExt(amType.getAmTypePk());
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "[BUG-2326723][AM] <<< getAmTypeExt result: "
                                            + (amTypeExt != null ? "FOUND" : "NULL"), logs);
                        }
                    } catch (Exception ex) {
                        String stackTrace = AgentUtil.getStackTraceMessage(ex);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                "[BUG-2326723][AM] !!! EXCEPTION fetching AmType/AmTypeExt for amsn=" + record.getAmsn()
                                        + " auditType=" + record.getAuditType()
                                        + " auditTypeRev=" + record.getAuditTypeRev()
                                        + " buList=" + buList
                                        + " : " + ex.getMessage(), logs, stackTrace);
                        java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                        continue;
                    }

                    if (amType == null) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "[BUG-2326723][AM] SKIPPING amsn=" + record.getAmsn() + " — amType is NULL", logs);
                        continue;
                    }

                    if (amTypeExt == null) {
                        amTypeExt = new AmTypeExt();
                    }

                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][AM] >>> Calling processNotificationForAmRecord amsn=" + record.getAmsn(), logs);
                    processNotificationForAmRecord(record, amType, amTypeExt, currentDate, agentInfo, logId, logs);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][AM] <<< Returned from processNotificationForAmRecord amsn=" + record.getAmsn(), logs);

                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][AM] >>> Calling processEscalationEmailForAmRecord amsn=" + record.getAmsn(), logs);
                    processEscalationEmailForAmRecord(record, amType, amTypeExt, currentDate, agentInfo, logId, logs);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][AM] <<< Returned from processEscalationEmailForAmRecord amsn=" + record.getAmsn(), logs);
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent EscalationForAm.",
                logs);
    }

    private void processAgentEscalationForGt(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        List<String> gtStatusList = new ArrayList<>();
        gtStatusList.add("OE");
        gtStatusList.add("OS");
        gtStatusList.add("OC");
        List<String> gtStatusListForTrans = new ArrayList<>();
        gtStatusListForTrans.add("OE");
        gtStatusListForTrans.add("OS");
		gtStatusListForTrans.add("OC");
        List<String> buList = new ArrayList<>();
        buList.add(agentInfo.getBusinessUnit());
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent EscalationForGt.",
                logs);
        List<GtMaster> selectedGtCalibrationList = gtMasterDAO.getGtMasterByStatus(gtStatusList, agentInfo.getBusinessUnit());
        List<GtPreventMaintenance> selectedGtPmList = gtPreventMaintenanceDAO.getGtPreventMaintenanceByToolStatus(agentInfo.getBusinessUnit(),gtStatusList);
        Date currentDate = dateUtils.getCurrentUTCDate();
        if (selectedGtCalibrationList != null && selectedGtCalibrationList.size() > 0) {
            for (GtMaster record : selectedGtCalibrationList) {
                this.processEmailNotificationByType(record, record.getEscCalibDate(), record.getEscCalibLoginid(), agentInfo, logId, logs, EnumTypes.GT_NOTIFICATION_TYPE.CALIBRATION, buList, currentDate, null);
            }
        }
        List<GtMaster> selectedGtTransactionList = gtMasterDAO.getGtMasterByStatus(gtStatusListForTrans, agentInfo.getBusinessUnit());
        if (selectedGtTransactionList != null && selectedGtTransactionList.size() > 0) {
            for (GtMaster record : selectedGtTransactionList) {
                this.processEmailNotificationByType(record, record.getEscTransDate(), record.getEscTransLoginid(), agentInfo, logId, logs, EnumTypes.GT_NOTIFICATION_TYPE.TRANSACTION, buList, currentDate, null);
            }
        }
        if (selectedGtPmList != null && selectedGtPmList.size() > 0) {
            Map<String, GtMaster> gtMasterByToolNum = new HashMap<>();
            List<String> gtToolNumByPmRecord = new ArrayList<>();

            for (GtPreventMaintenance pmRecord : selectedGtPmList) {
                gtToolNumByPmRecord.add(pmRecord.getToolNum());
            }

            List<GtMaster> gtGtMasterByPmRecord= gtMasterDAO.getGtMasterByToolNumList(gtToolNumByPmRecord, agentInfo.getBusinessUnit());
            for (GtMaster gtMaster : gtGtMasterByPmRecord) {
                 gtMasterByToolNum.put(gtMaster.getToolNum(),gtMaster);
            }

            for (GtPreventMaintenance pmRecord : selectedGtPmList) {
                GtMaster gtMaster = gtMasterByToolNum.get(pmRecord.getToolNum());

                if(gtMaster != null) {
                    this.processEmailNotificationByType(gtMaster, pmRecord.getEscPmDate(), pmRecord.getEscPmLoginid(), agentInfo, logId, logs, EnumTypes.GT_NOTIFICATION_TYPE.PREVENTIVE_MAINTENANCE, buList, currentDate, pmRecord);
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent EscalationForGt.",
                logs);
    }

    private void clearEscFieldsForGT(GtMaster record, EnumTypes.GT_NOTIFICATION_TYPE notificationType,GtPreventMaintenance pmRecord) {
        if(EnumTypes.GT_NOTIFICATION_TYPE.CALIBRATION.equals(notificationType)) {
            record.setEscCalibDate(null);
            record.setEscCalibLoginid(null);
        }
        if(EnumTypes.GT_NOTIFICATION_TYPE.TRANSACTION.equals(notificationType)) {
            record.setEscTransDate(null);
            record.setEscTransLoginid(null);
        }
        if (EnumTypes.GT_NOTIFICATION_TYPE.PREVENTIVE_MAINTENANCE.equals(notificationType)) {
            pmRecord.setEscPmDate(null);
            pmRecord.setEscPmLoginid(null);
        }
    }

    private void processEmailNotificationByType(GtMaster record, Date escDate, String escLoginid, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, EnumTypes.GT_NOTIFICATION_TYPE notificationType,List<String> buList, Date currentDate, GtPreventMaintenance pmRecord) {
        List<String> ccLoginIdList = new ArrayList<>();
        GtType gtType = gtTypeDAO.getGtType(record.getGtype(), record.getBusinessUnit(), buList);
        if (gtType == null) {
            gtType = new GtType();
        }
        if (gtType.getGtTypeExt() == null) {
            gtType.setGtTypeExt(new GtTypeExt());
        }
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        EmailResponseDTO emailResponse = null;
        Date dateEscalationDue = null;
        Integer escOverdue = getEscOverdueByGtStatus(gtType, notificationType);
        if ( escOverdue != null && escOverdue != 0 ) {
            dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), record.getBusinessUnit());
        }
        if (escDate != null && escDate.compareTo(currentDate) < 1) {
            if (!StringHelper.isNullorEmpty(escLoginid)) {
                String templateDescription = gtType.getGtTypeExt().getNotiTempltEscalation();
                try {
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Started to send email for GT  : " + record.getToolNum()+ ".",
                                logs);
                    }
                    if ("T".equalsIgnoreCase(gtType.getCcPrimaryLocationContact()) || "T".equalsIgnoreCase(gtType.getCcSecondaryLocationContact()) || "T".equalsIgnoreCase(gtType.getCcAlternateLocationContact())) {
                        GtLocation aRecord = gtLocationDao.getStockRoomLocation(record.getLocation(), record.getGtype(), record.getStockRoom(), "A", buList);
                        if (aRecord != null) {
                            if (!StringHelper.isNullorEmpty(aRecord.getPrimaryGtLocationContact()) && "T".equalsIgnoreCase(gtType.getCcPrimaryLocationContact())) {
                                ccLoginIdList.add(aRecord.getPrimaryGtLocationContact());
                            }
                            if (!StringHelper.isNullorEmpty(aRecord.getSecondaryGtLocationContact()) && "T".equalsIgnoreCase(gtType.getCcSecondaryLocationContact())) {
                                ccLoginIdList.add(aRecord.getSecondaryGtLocationContact());
                            }
                            if (!StringHelper.isNullorEmpty(aRecord.getAlternateGtLocationContact()) && "T".equalsIgnoreCase(gtType.getCcAlternateLocationContact())) {
                                ccLoginIdList.add(aRecord.getAlternateGtLocationContact());
                            }
                        }
                        getCCLoginIdListFromGLocationCode(record.getLocationCode(), buList, gtType, ccLoginIdList);
                    }
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        emailResponse = notificationTemplateService.writeEmailRecordForGt(record, pmRecord, escLoginid, templateDescription, null, true, true, ccLoginIdList);
                    } else {
                        emailResponse = mockingEmailSent();
                    }
                    if (emailResponse != null && emailResponse.isSentSuccess()) {
                        if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                            clearEscFieldsForGT(record, notificationType,pmRecord);
                        } else {
                            AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), record.getBusinessUnit());
                            if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                clearEscFieldsForGT(record, notificationType,pmRecord);
                            } else {
                                if (EnumTypes.GT_NOTIFICATION_TYPE.CALIBRATION.equals(notificationType)) {
                                    record.setEscCalibDate(dateEscalationDue);
                                    record.setEscCalibLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                }
                                if (EnumTypes.GT_NOTIFICATION_TYPE.TRANSACTION.equals(notificationType)) {
                                    record.setEscTransDate(dateEscalationDue);
                                    record.setEscTransLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                }
                                if (EnumTypes.GT_NOTIFICATION_TYPE.PREVENTIVE_MAINTENANCE.equals(notificationType)) {
                                    pmRecord.setEscPmDate(dateEscalationDue);
                                    pmRecord.setEscPmLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                }
                            }
                        }

                        if(EnumTypes.GT_NOTIFICATION_TYPE.CALIBRATION.equals(notificationType) || EnumTypes.GT_NOTIFICATION_TYPE.TRANSACTION.equals(notificationType)) {
                            record.setDateModified(currentDate);
                            record.setWhoModified("system");
                            record.setToolNumRev(record.getToolNumRev()+1);
                            gtMasterDAO.saveOrUpdateGtMaster(record, false);
                        } else {
                            gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(pmRecord, false);
                        }
                        if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Email sent successfully.",
                                    logs);
                        }
                    } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email was not sent.",
                                logs);

                    }
                } catch (Exception ex) {
                    String stackTrace = AgentUtil.getStackTraceMessage(ex);
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceCronsService.processAgentEscalationForGt Exception evaluating Email Writing: "
                            + ex.getMessage(),
                            logs, stackTrace);
                    java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                }
            } else {
                String templateDescription = gtType.getGtTypeExt().getNotiTempltWarnUser();
                try {
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Started to send email for GT  : " + record.getToolNum()+ ".",
                                logs);
                    }
                    if( "T".equalsIgnoreCase(gtType.getCcPrimaryLocationContact()) || "T".equalsIgnoreCase(gtType.getCcSecondaryLocationContact()) || "T".equalsIgnoreCase(gtType.getCcAlternateLocationContact())) {
                        GtLocation aRecord = gtLocationDao.getStockRoomLocation(record.getLocation(), record.getGtype(), record.getStockRoom(), "A", buList);
                        if(aRecord != null) {
                            if (!StringHelper.isNullorEmpty(aRecord.getPrimaryGtLocationContact()) && "T".equalsIgnoreCase(gtType.getCcPrimaryLocationContact())) {
                                ccLoginIdList.add(aRecord.getPrimaryGtLocationContact());
                            }
                            if (!StringHelper.isNullorEmpty(aRecord.getSecondaryGtLocationContact()) && "T".equalsIgnoreCase(gtType.getCcSecondaryLocationContact())) {
                                ccLoginIdList.add(aRecord.getSecondaryGtLocationContact());
                            }
                            if (!StringHelper.isNullorEmpty(aRecord.getAlternateGtLocationContact()) && "T".equalsIgnoreCase(gtType.getCcAlternateLocationContact())) {
                                ccLoginIdList.add(aRecord.getAlternateGtLocationContact());
                            }
                        }
                        getCCLoginIdListFromGLocationCode(record.getLocationCode(), buList, gtType, ccLoginIdList);
                    }
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        emailResponse = notificationTemplateService.writeEmailRecordForGt(record, pmRecord, escLoginid, templateDescription, null, true, false, ccLoginIdList);
                    } else {
                        emailResponse = mockingEmailSent();
                    }
                    if (emailResponse != null && emailResponse.isSentSuccess()) {
                        if (emailResponse.getLastSuccessfulSentId() != null) {
                            AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), record.getBusinessUnit());
                            if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                clearEscFieldsForGT(record, notificationType, pmRecord);
                            } else {
                                if (EnumTypes.GT_NOTIFICATION_TYPE.CALIBRATION.equals(notificationType)) {
                                    record.setEscCalibDate(dateEscalationDue);
                                    record.setEscCalibLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                }
                                if (EnumTypes.GT_NOTIFICATION_TYPE.TRANSACTION.equals(notificationType)) {
                                    record.setEscTransDate(dateEscalationDue);
                                    record.setEscTransLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                }
                                if (EnumTypes.GT_NOTIFICATION_TYPE.PREVENTIVE_MAINTENANCE.equals(notificationType)) {
                                    pmRecord.setEscPmDate(dateEscalationDue);
                                    pmRecord.setEscPmLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                }
                            }
                        } else {
                            clearEscFieldsForGT(record, notificationType, pmRecord);
                        }

                        if(EnumTypes.GT_NOTIFICATION_TYPE.CALIBRATION.equals(notificationType) || EnumTypes.GT_NOTIFICATION_TYPE.TRANSACTION.equals(notificationType)) {
                            record.setDateModified(currentDate);
                            record.setWhoModified("system");
                            record.setToolNumRev(record.getToolNumRev()+1);
                            gtMasterDAO.saveOrUpdateGtMaster(record, false);
                        } else {
                            gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(pmRecord, false);
                        }
                        if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Email sent Successfully.",
                                    logs);
                        }
                    } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email was not sent.",
                                logs);
                    }
                } catch (Exception ex) {
                    String stackTrace = AgentUtil.getStackTraceMessage(ex);
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceCronsService.processAgentEscalationForGt Exception evaluating Email Writing: "
                            + ex.getMessage(),
                            logs, stackTrace);
                    java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                }
            }
        }
    }

    private void processAgentEscalationForNcTaskPlanning (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception{
        List<NcTaskPlan> ncTaskPlanList = nonconformanceGeneralDAO.getNcTaskPlanList(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentUTCDate();
        agentLog.addNextAgentLog(agentInfo, logId,
            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
            "Started Agent EscalationForNcTaskPlanning.",
            logs);
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        if (ncTaskPlanList != null && ncTaskPlanList.size() > 0) {
            for (NcTaskPlan record : ncTaskPlanList) {
                Nonconform nonconformRecord = nonconformanceDAO.getNonconformance(record.getNcsn(), record.getBusinessUnit());
                if ("VD".equals(nonconformRecord.getNcStatus()) || "CLS".equals(nonconformRecord.getNcStatus())) {
                    continue;
                }
                NcTaskCode ncTaskCode = nonconformanceGeneralDAO.getNcTaskCodeData(record.getTaskCode(), record.getBusinessUnit());
                NcTypeHistDTO ncTypeHist = ncTypeDAO.getNcTypeHistForBu(nonconformRecord.getNcType(), nonconformRecord.getNcTypeRev() != null ? nonconformRecord.getNcTypeRev() : 0, record.getBusinessUnit());
                if (ncTypeHist == null) {
                    ncTypeHist = new NcTypeHistDTO();
                }
                EmailResponseDTO emailResponse = null;
                Date dateEscalationDue = null;
                Integer taskEscOverdue = ncTypeHist.getTaskEscOverdue();
                if ( taskEscOverdue != null && taskEscOverdue != 0 ) {
                    dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, taskEscOverdue.intValue(), record.getBusinessUnit());
                }
                if (ncTaskCode != null && record.getNextEscDate() != null && record.getNextEscDate().compareTo(currentDate) < 1 &&
                    ((ncTaskCode.getTaskPlanType().equals("B") && record.getTaskComplete().equals("F") && record.getInspectComplete().equals("F"))
                    || (ncTaskCode.getTaskPlanType().equals("T") && record.getTaskComplete().equals("F"))
                    || (ncTaskCode.getTaskPlanType().equals("I") && record.getInspectComplete().equals("F")))) {

                    if (!StringHelper.isNullorEmpty(record.getLastEscLoginid())) {
                        String templateDescription = ncTypeHist.getNotiTempltEscalation();
                        try {
                            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Started to send email for NonconformRecord Task Planning  : " + record.getNcsn() + ".",
                                        logs);
                                emailResponse = notificationTemplateService.writeEmailRecordForNcTaskPlanning(nonconformRecord, templateDescription, null, true, true,
                                    record.getLastEscLoginid(), record.getAssignTo());
                            } else {
                                emailResponse = mockingEmailSent();
                            }
                            if (emailResponse != null && emailResponse.isSentSuccess()) {
                                if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                                    clearEscFieldsforNCTaskPlan(record);
                                } else {
                                    AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), nonconformRecord.getBusinessUnit());
                                    if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                        clearEscFieldsforNCTaskPlan(record);
                                    } else {
                                        record.setNextEscDate(dateEscalationDue);
                                        record.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                    }
                                }
                                record.setRevision(record.getRevision() + 1);
                                record.setDateModified(currentDate);
                                record.setWhoModified("system");
                                nonconformanceTaskDAO.saveNcTaskPlan(record);
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email sent successfully.",
                                            logs);
                                }
                            } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email was not sent.",
                                        logs);
                            }
                        } catch (Exception ex) {
                            String stackTrace = AgentUtil.getStackTraceMessage(ex);
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "InterfaceCronsService.processAgentEscalationForNc Exception evaluating Email Writing: "
                                            + ex.getMessage(),
                                    logs, stackTrace);
                            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                        }
                    } else {
                        String templateDescription = ncTypeHist.getNotiTempltWarnUser();
                        try {
                            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Started to send email for NonconformRecord Task Planning : " + record.getNcsn() + ".",
                                        logs);
                                emailResponse = notificationTemplateService.writeEmailRecordForNcTaskPlanning(nonconformRecord, templateDescription, null, true, false,
                                    null, record.getAssignTo());
                            } else {
                                emailResponse = mockingEmailSent();

                            }                            if (emailResponse != null && emailResponse.isSentSuccess()) {
                                if (emailResponse.getLastSuccessfulSentId() != null) {
                                    AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), nonconformRecord.getBusinessUnit());
                                    if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                        clearEscFieldsforNCTaskPlan(record);
                                    } else {
                                        record.setNextEscDate(dateEscalationDue);
                                        record.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                    }
                                } else {
                                    clearEscFieldsforNCTaskPlan(record);
                                }
                                record.setRevision(record.getRevision() + 1);
                                record.setDateModified(currentDate);
                                record.setWhoModified("system");
                                nonconformanceTaskDAO.saveNcTaskPlan(record);
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email sent Successfully.",
                                            logs);
                                }
                            } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email was not sent.",
                                        logs);
                            }
                        } catch (Exception ex) {
                            String stackTrace = AgentUtil.getStackTraceMessage(ex);
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "InterfaceCronsService.processAgentEscalationForNc Exception evaluating Email Writing: "
                                            + ex.getMessage(),
                                    logs, stackTrace);
                            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                        }
                    }
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
            "Completed Agent EscalationForNcTaskPlanning.",
            logs);
    }

    private void processAgentEscalationForCa (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception{
        List<String> caStatusList = new ArrayList<>();
        caStatusList.add("NEW");
        caStatusList.add("WCA");
        caStatusList.add("WA");
        caStatusList.add("WFL");
        caStatusList.add("WCL");
        List<String> buList = businessUnitService.getBusinessUnitList(agentInfo.getBusinessUnit());
        agentLog.addNextAgentLog(agentInfo, logId,
            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
            "Started Agent EscalationForCa.",
            logs);

        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        for(String caStatus : caStatusList){
            List<ProcessAgentEscalationCaDTO> correctiveList = correctiveActionDAO.getCorrectList(caStatus, agentInfo.getBusinessUnit());
            Date currentDate = dateUtils.getCurrentUTCDate();
            if(correctiveList != null && correctiveList.size() > 0){
                for (ProcessAgentEscalationCaDTO record : correctiveList) {
                    Correct correctRecord = correctiveActionDAO.getCaRecords(record.getBusinessUnit(),
                            record.getCasn());
                    CaTypeHistDTO caTypeHist = caTypeDAO.getCaTypeHistDTO(correctRecord.getCaType(),
                            correctRecord.getTypeRev(), buList);
                    if (caTypeHist == null) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "CA Type not found for EscalationForCa.",
                                logs);
                        continue;
                    }
                    Integer escOverdue = getEscOverdueByCaStatus(caTypeHist, caStatus);
                    Date dateEscalationDue = null;
                    if ( escOverdue != null && escOverdue != 0 ) {
                        dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), record.getBusinessUnit());
                    }
                    EmailResponseDTO emailResponse = null;
//                    Date compareDateWarnUser = dateUtils.addDay(currentDate, getEscNotifyByCaStatus(caTypeHist,
//                    caStatus));
//                    if (record.getActionDate() != null && record.getActionDate().compareTo(compareDateWarnUser) ==
//                    -1) { // nextEscDue will be set when CA updated/created; no need to check
                    if (correctRecord.getNextEscDate() != null && correctRecord.getNextEscDate().compareTo(
                            currentDate) < 1) {
                        // 39589: If the record being evaluated NEXT_ESC_DATE <= he current escalation cron runtime,
                        // then the record is a candidate for an email to be sent
                        if (StringUtils.isNotEmpty(correctRecord.getLastEscLoginid())) { // 39589: If the LAST_ESC_LOGINID is populated
                            // with a login ID, then the "ESCALATE" email template shall be used
                            String templateDescription = caTypeHist.getNotiTempltEscalation();
                            try {
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Started to send email for CaRecord : " + record.getCasn() + ".", logs);
                                    emailResponse = notificationTemplateService.writeEmailRecordForCa(correctRecord,
                                            templateDescription, null, true, true, "", "", false, null);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }
                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                                        clearEscFieldsForCA(
                                                correctRecord); // 39589: if there is no AC_IDS_BUM.SUPERVISOR then
                                        // the email and date next escalation will stop
                                    } else {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(
                                                emailResponse.getLastSuccessfulSentId().getLoginid(),
                                                correctRecord.getBusinessUnit());
                                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForCA(correctRecord);
                                        } else {
                                            correctRecord.setNextEscDate(dateEscalationDue);
                                            correctRecord.setLastEscLoginid(
                                                    emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }
                                    }
                                    correctRecord.setRevision(correctRecord.getRevision() + 1);
                                    correctRecord.setDateModified(currentDate);
                                    correctRecord.setWhoModified("system");
                                    correctiveActionDAO.updateCaRecord(correctRecord);
                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was sent successfully.",
                                                logs);
                                    }
                                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was not sent", logs);
                                }
                            } catch (Exception ex) {
                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                        "InterfaceCronsService.processAgentEscalationForCa Exception evaluating " +
                                                "Email" + " Writing: " + ex.getMessage(),
                                        logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(
                                        Level.SEVERE, null, ex);
                            }
                        } else { // 39589: If the LAST_ESC_LOGINID is <NULL> (blank) then the "WARN" email template
                            // shall be used
                            String templateDescription = caTypeHist.getNotiTempltWarnUser();
                            try {
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Started to send email for CaRecord :" + record.getCasn() + ".", logs);
                                    emailResponse = notificationTemplateService.writeEmailRecordForCa(correctRecord,
                                            templateDescription, null, true, false, "", "", false, null);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }

                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.getLastSuccessfulSentId() != null) {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(
                                                emailResponse.getLastSuccessfulSentId().getLoginid(),
                                                correctRecord.getBusinessUnit());
                                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForCA(correctRecord);
                                        } else {
                                            correctRecord.setNextEscDate(dateEscalationDue);
                                            correctRecord.setLastEscLoginid(
                                                    emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }

                                    } else {
                                        clearEscFieldsForCA(correctRecord);
                                    }
                                    correctRecord.setRevision(correctRecord.getRevision() + 1);
                                    correctRecord.setDateModified(currentDate);
                                    correctRecord.setWhoModified("system");
                                    correctiveActionDAO.updateCaRecord(correctRecord);
                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was sent successfully.",
                                                logs);
                                    }
                                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was not sent.", logs);
                                }
                            } catch (Exception ex) {
                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                        "InterfaceCronsService.processAgentEscalationForCa Exception evaluating " +
                                                "Email" + " Writing: " + ex.getMessage(),
                                        logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(
                                        Level.SEVERE, null, ex);
                            }
                        }
                    }
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
            "Completed Agent EscalationForCa.",
            logs);
    }

    private void processAgentEscalationForCaTaskPlanning (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception{
        List<CaTaskPlan> caTaskPlanList = caTaskPlanDAO.getCaTaskPlanList(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentUTCDate();
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent EscalationForCaTaskPlanning.",
                logs);
        List<String> buList = new ArrayList<>();
        buList.add(agentInfo.getBusinessUnit());
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        if (caTaskPlanList != null && caTaskPlanList.size() > 0) {
            for (CaTaskPlan record : caTaskPlanList) {
                Correct caRecord = correctiveActionDAO.getCaRecords(record.getBusinessUnit(), record.getCasn());
                if ("VD".equals(caRecord.getCaStatus()) || "NEW".equals(caRecord.getCaStatus()) || "WCA".equals(caRecord.getCaStatus()) || "WA".equals(caRecord.getCaStatus()) || "CLS".equals(caRecord.getCaStatus())) {
                    continue;
                }
                CaTypeHistDTO caTypeHist = caTypeDAO.getCaTypeHistDTO(caRecord.getCaType(),
                        caRecord.getTypeRev(), buList);
                if (caTypeHist == null) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "CA Type not found for EscalationForCaTask.",
                            logs);
                    continue;
                }
                EmailResponseDTO emailResponse = null;
                Date dateEscalationDue = null;
                Integer taskEscOverdue = caTypeHist.getEscOverdueWfl();
                if ( taskEscOverdue != null && taskEscOverdue != 0 ) {
                    dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, taskEscOverdue.intValue(), record.getBusinessUnit());
                }
                if (record.getNextEscDate() != null && record.getNextEscDate().compareTo(currentDate) < 1 && record.getDateVerified() == null) {
                    if (!StringHelper.isNullorEmpty(record.getLastEscLoginid())) {
                        String templateDescription = caTypeHist.getNotiTempltReassigned(); //TODO - change it to correct template
                        try {
                            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Started to send email for CA Task Planning  : " + record.getCasn() + ".",
                                        logs);
                                emailResponse = notificationTemplateService.writeEmailRecordForCa(caRecord,
                                        templateDescription, null, true, true, record.getAssignTo(), record.getLastEscLoginid(), true, record);
                            } else {
                                emailResponse = mockingEmailSent();
                            }

                            if (emailResponse != null && emailResponse.isSentSuccess()) {
                                if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                                    clearEscFieldsforCATaskPlan(record);
                                } else {
                                    AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), caRecord.getBusinessUnit());
                                    if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                        clearEscFieldsforCATaskPlan(record);
                                    } else {
                                        record.setNextEscDate(dateEscalationDue);
                                        record.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                    }
                                }
                                record.setRevision(record.getRevision() + 1);
                                record.setDateModified(currentDate);
                                record.setWhoModified("system");
                                caTaskPlanDAO.saveTaskPlan(record);
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email sent successfully.",
                                            logs);
                                }
                            } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email was not sent.",
                                        logs);
                            }
                        } catch (Exception ex) {
                            String stackTrace = AgentUtil.getStackTraceMessage(ex);
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "InterfaceCronsService.processAgentEscalationForCATask Exception evaluating Email Writing: "
                                            + ex.getMessage(),
                                    logs, stackTrace);
                            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                        }
                    } else {
                        String templateDescription = caTypeHist.getNotiTempltWarnUser();
                        try {
                            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Started to send email for CA Task Planning : " + record.getCasn() + ".",
                                        logs);
                                emailResponse = notificationTemplateService.writeEmailRecordForCa(caRecord,
                                        templateDescription, null, false, false, record.getAssignTo(), "", true, record);
                            } else {
                                emailResponse = mockingEmailSent();
                            }
                            if (emailResponse != null && emailResponse.isSentSuccess()) {
                                if (emailResponse.getLastSuccessfulSentId() != null) {
                                    AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), caRecord.getBusinessUnit());
                                    if (StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                        clearEscFieldsforCATaskPlan(record);
                                    } else {
                                        record.setNextEscDate(dateEscalationDue);
                                        record.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                    }
                                } else {
                                    clearEscFieldsforCATaskPlan(record);
                                }
                                record.setRevision(record.getRevision() + 1);
                                record.setDateModified(currentDate);
                                record.setWhoModified("system");
                                caTaskPlanDAO.saveTaskPlan(record);
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email sent Successfully.",
                                            logs);
                                }
                            } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email was not sent.",
                                        logs);
                            }
                        } catch (Exception ex) {
                            String stackTrace = AgentUtil.getStackTraceMessage(ex);
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "InterfaceCronsService.processAgentEscalationForCATask Exception evaluating Email Writing: "
                                            + ex.getMessage(),
                                    logs, stackTrace);
                            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                        }
                    }
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent EscalationForCaTaskPlanning.",
                logs);
    }

    private void clearEscFieldsForCA(Correct correctRecord) {
        correctRecord.setNextEscDate(null);
        correctRecord.setLastEscLoginid(null);
    }

    private void clearEscFieldsForNC(Nonconform nonconformRecord) {
        nonconformRecord.setNextEscDate(null);
        nonconformRecord.setLastEscLoginid(null);
    }

    private void clearEscFieldsForAM(AmRecord amRecord) {
        amRecord.setNextEscDate(null);
        amRecord.setLastEscLoginid(null);
    }

    private void clearEscFieldsforNCTaskPlan(NcTaskPlan ncTaskPlan) {
        ncTaskPlan.setNextEscDate(null);
        ncTaskPlan.setLastEscLoginid(null);
    }

    private void clearEscFieldsforCATaskPlan(CaTaskPlan caTaskPlan) {
        caTaskPlan.setNextEscDate(null);
        caTaskPlan.setLastEscLoginid(null);
    }

    private void processAgentEscalationForCh (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception{
        List<String> chStatusList = new ArrayList();
        chStatusList.add("NEW");
        chStatusList.add("WCA");
        chStatusList.add("WC");
        chStatusList.add("WA");
        chStatusList.add("WCL");
        chStatusList.add("WE");
        agentLog.addNextAgentLog(agentInfo, logId,
            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
            "Started Agent EscalationForCh.",
            logs);

        List<String> buList = new ArrayList();
        buList.add(agentInfo.getBusinessUnit());
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        for(String chStatus : chStatusList){
            List<ProcessAgentEscalationChDTO> chIdentList = complaintHandlingDAO.getChIdentificationRecordsOfMaximumActionDate(chStatus, agentInfo.getBusinessUnit());
            Date currentDate = dateUtils.getCurrentUTCDate();
            if (chIdentList != null && chIdentList.size() > 0) {
                for (ProcessAgentEscalationChDTO record : chIdentList) {
                    ChIdentification chIdentRecord = complaintHandlingDAO.getChRecord(record.getChsn(), record.getBusinessUnit());
                    ChType chType = chTypeDAO.getChType(chIdentRecord.getChType(), chIdentRecord.getChTypeRev() != null ? chIdentRecord.getChTypeRev() : 0, buList);
                    if (chType == null) {
                        chType = new ChType();
                    }
                    if (chType.getChTypeExt() == null) {
                        chType.setChTypeExt(new ChTypeExt());
                    }
                    EmailResponseDTO emailResponse = null;
                    Date dateEscalationDue = null;
                    Integer escOverdue = getEscOverdueByChStatus(chType, chStatus);
                    if ( escOverdue != null && escOverdue != 0 ) {
                        dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), record.getBusinessUnit());
                    }
                    if (chIdentRecord.getNextEscDate() != null && chIdentRecord.getNextEscDate().compareTo(currentDate) < 1) {
                        if (!StringHelper.isNullorEmpty(chIdentRecord.getLastEscLoginid())) {
                            String templateDescription = chType.getChTypeExt().getNotiTempltEscalation();
                            try {
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Started to send email for ChRecord : " + chIdentRecord.getChsn() +".",
                                            logs);
                                    emailResponse = notificationTemplateService.writeEmailRecordForCh(chIdentRecord, templateDescription, null, true, true, null, false);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }
                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                                        clearEscFieldsForCH(chIdentRecord);
                                    } else {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), chIdentRecord.getBusinessUnit());
                                        if (StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForCH(chIdentRecord);
                                        } else {
                                            chIdentRecord.setNextEscDate(dateEscalationDue);
                                            chIdentRecord.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }
                                    }
                                    chIdentRecord.setRevision(chIdentRecord.getRevision() + 1);
                                    chIdentRecord.setDateModified(currentDate);
                                    chIdentRecord.setWhoModified("system");
                                    complaintHandlingDAO.updateChRecord(chIdentRecord);
                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                                    "Email was sent successfully.",
                                                    logs);
                                    }
                                } else if(emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email was not sent.",
                                        logs);
                                }
                            } catch (Exception ex) {
                                    String stackTrace =  AgentUtil.getStackTraceMessage(ex);
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                            "InterfaceCronsService.processAgentEscalationForCh Exception evaluating Email Writing: "
                                            + ex.getMessage(),
                                            logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                            }
                        } else {
                            String templateDescription = chType.getChTypeExt().getNotiTempltWarnUser();
                            try {
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                                "Started to send email for ChRecord : " + record.getChsn() +".",
                                                logs);
                                    emailResponse = notificationTemplateService.writeEmailRecordForCh(chIdentRecord, templateDescription, null, true, false, null, false);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }
                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.getLastSuccessfulSentId() != null) {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(), chIdentRecord.getBusinessUnit());
                                        if (StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForCH(chIdentRecord);
                                        } else {
                                            chIdentRecord.setNextEscDate(dateEscalationDue);
                                            chIdentRecord.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }
                                    } else {
                                        clearEscFieldsForCH(chIdentRecord);
                                    }
                                    chIdentRecord.setRevision(chIdentRecord.getRevision() + 1);
                                    chIdentRecord.setDateModified(currentDate);
                                    chIdentRecord.setWhoModified("system");
                                    complaintHandlingDAO.updateChRecord(chIdentRecord);
                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Email was sent successfully.",
                                            logs);
                                    }
                                } else if(emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Email was not sent.",
                                        logs);
                                }
                            } catch (Exception ex) {
                                String stackTrace =  AgentUtil.getStackTraceMessage(ex);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "InterfaceCronsService.processAgentEscalationForCh Exception evaluating Email Writing: "
                                    + ex.getMessage(),
                                    logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                            }
                        }
                    }
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
            "Completed Agent EscalationForCh.",
            logs);
    }

    private void clearEscFieldsForCH(ChIdentification chIdentRecord) {
        chIdentRecord.setNextEscDate(null);
        chIdentRecord.setLastEscLoginid(null);
    }

    public void clearEscFieldsForDm(DmDocument dmDocumentRecord) {
        dmDocumentRecord.setNextEscDate(null);
        dmDocumentRecord.setLastEscLoginid(null);
    }

    public void processAgentEscalationForDm(AgentInfoDTO agentInfo, long logId,
                                            List<AgentLogDTO> logs) throws Exception {
        List<String> dmStatusList = new ArrayList<>();
        dmStatusList.add("WE");
        dmStatusList.add("WA");
        dmStatusList.add("WR");
        dmStatusList.add("REL");
        List<String> buList = new ArrayList<>();
        buList.add(agentInfo.getBusinessUnit());
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent EscalationForDm.", logs);
        for (String dmStatus : dmStatusList) {
            List<ProcessAgentEscalationDmDTO> dmDocumentList = dmDocumentDAO.getDmDocList(dmStatus,
                    agentInfo.getBusinessUnit());
            Date currentDate = dateUtils.getCurrentUTCDate();

            if (dmDocumentList != null && dmDocumentList.size() > 0) {
                for (ProcessAgentEscalationDmDTO record : dmDocumentList) {
                    DmDocument dmDocumentRecord = dmDocumentDAO.getDmDocumentRecord(record.getDmsn(),
                            record.getBusinessUnit());
                    DmTypeHist dmTypeHist = dmTypeDAO.getLatestDmTypeHist(record.getDmTypeCode(),
                            record.getBusinessUnit());
                    if (dmTypeHist == null) {
                        dmTypeHist = new DmTypeHist();
                    }
                    if (dmTypeHist.getDmTypeExtHist() == null) {
                        dmTypeHist.setDmTypeExtHist(new DmTypeExtHist());
                    }
                    EmailResponseDTO emailResponse = null;
                    // Date compareDateWarnUser = dateUtils.addDay(currentDate, getEscNotifyBydDmStatus(dmTypeHist,
                    // dmStatus));
                    Date dateEscalationDue = null;
                    Integer escOverdue = getEscOverdueByDmStatus(dmTypeHist, dmStatus);
                    if ( escOverdue != null && escOverdue != 0 ) {
                        dateEscalationDue = nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), record.getBusinessUnit());
                    }
                    if (dmDocumentRecord.getNextEscDate() != null && dmDocumentRecord.getNextEscDate().compareTo(
                            currentDate) < 1) {
                        if (!StringHelper.isNullorEmpty(dmDocumentRecord.getLastEscLoginid())) {
                            String templateDescription = dmTypeHist.getDmTypeExtHist().getNotiTempltEscalation();
                            try {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Started to send email for DmRecord : " + record.getDmsn() + ".", logs);
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    emailResponse = notificationTemplateService.writeEmailRecordForDm(dmDocumentRecord,
                                            templateDescription, null, true, true);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }

                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                                        clearEscFieldsForDm(dmDocumentRecord);
                                    } else {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(
                                                emailResponse.getLastSuccessfulSentId().getLoginid(),
                                                dmDocumentRecord.getBusinessUnit());
                                        if (StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForDm(dmDocumentRecord);
                                        } else {
                                            dmDocumentRecord.setNextEscDate(dateEscalationDue);
                                            dmDocumentRecord.setLastEscLoginid(
                                                    emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }
                                    }
                                    dmDocumentRecord.setRevision(dmDocumentRecord.getRevision() + 1);
                                    dmDocumentRecord.setDateModified(currentDate);
                                    dmDocumentRecord.setWhoModified("system");
                                    dmDocumentDAO.saveOrUpdateDmDocumentRecord(dmDocumentRecord);
                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was sent successfully.",
                                            logs);
                                    }
                                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was not sent.", logs);
                                }
                            } catch (Exception ex) {
                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                        "InterfaceCronsService.processAgentEscalationForDm Exception evaluating " +
                                                "Email" + " Writing: " + ex.getMessage(),
                                        logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(
                                        Level.SEVERE, null, ex);
                            }
                        } else {
                            String templateDescription = dmTypeHist.getDmTypeExtHist().getNotiTempltWarnUser();
                            try {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Started to send email for NonconformRecord : " + record.getDmsn() + ".", logs);
                                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                    emailResponse = notificationTemplateService.writeEmailRecordForDm(dmDocumentRecord,
                                            templateDescription, null, true, false);
                                } else {
                                    emailResponse = mockingEmailSent();
                                }
                                if (emailResponse != null && emailResponse.isSentSuccess()) {
                                    if (emailResponse.isSupervisorNotFound() || emailResponse.getLastSuccessfulSentId() == null) {
                                        clearEscFieldsForDm(dmDocumentRecord);
                                    } else {
                                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(
                                                emailResponse.getLastSuccessfulSentId().getLoginid(),
                                                dmDocumentRecord.getBusinessUnit());
                                        if (StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                                            clearEscFieldsForDm(dmDocumentRecord);
                                        } else {
                                            dmDocumentRecord.setNextEscDate(dateEscalationDue);
                                            dmDocumentRecord.setLastEscLoginid(
                                                    emailResponse.getLastSuccessfulSentId().getLoginid());
                                        }
                                    }
                                    dmDocumentRecord.setRevision(dmDocumentRecord.getRevision() + 1);
                                    dmDocumentRecord.setDateModified(currentDate);
                                    dmDocumentRecord.setWhoModified("system");
                                    dmDocumentDAO.saveOrUpdateDmDocumentRecord(dmDocumentRecord);
                                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                                        agentLog.addNextAgentLog(agentInfo, logId,
                                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was sent successfully.",
                                                logs);
                                    }
                                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                                    agentLog.addNextAgentLog(agentInfo, logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Email was not sent.", logs);
                                }
                            } catch (Exception ex) {
                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                        "InterfaceCronsService.processAgentEscalationForDm Exception evaluating " +
                                         "Email" + " Writing: " + ex.getMessage(),
                                        logs, stackTrace);
                                java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(
                                        Level.SEVERE, null, ex);
                            }
                        }
                    }
                }
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent EscalationForDm.", logs);
    }

    private Integer getEscOverdueByChStatus(ChType chType, String chStatus){
        Integer response = null;
        switch (chStatus) {
            case "NEW":
                response = chType.getEscOverdueNew();
                break;
            case "WE":
                response = chType.getEscOverdueWe();
                break;
            case "WCA":
                response = chType.getEscOverdueWca();
                break;
            case "WC":
                response = chType.getEscOverdueWc();
                break;
            case "WA":
                response = chType.getEscOverdueWa();
                break;
            case "WCL":
                response = chType.getEscOverdueWcl();
                break;
            default:
                break;
        }
        return response;
    }

//    private int getEscNotifyByChStatus(ChType chType, String chStatus){
//        int response = 0;
//        switch (chStatus) {
//            case "NEW":
//                response = chType.getEscNotifyNew() != null ? chType.getEscNotifyNew() : 0;
//                break;
//            case "WE":
//                response = chType.getEscNotifyWe()!= null ? chType.getEscNotifyWe() : 0;
//                break;
//            case "WCA":
//                response = chType.getEscNotifyWca()!= null ? chType.getEscNotifyWca() : 0;
//                break;
//            case "WC":
//                response = chType.getEscNotifyWc()!= null ? chType.getEscNotifyWc() : 0;
//                break;
//            case "WA":
//                response = chType.getEscNotifyWa()!= null ? chType.getEscNotifyWa() : 0;
//                break;
//            case "WCL":
//                response = chType.getEscNotifyWcl()!= null ? chType.getEscNotifyWcl() : 0;
//                break;
//            default:
//                break;
//        }
//        return response;
//    }

    @Override
    Boolean processAgentSrMonthlyResult(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "Sr Monthly Result";
        SupplierPerformanceRequestDTO req = new SupplierPerformanceRequestDTO();
        AgentOptions agentOptions = agentInfo.getAgentOptions();
        TSRMonthlyResultOptions tSrMonthlyResultOptions = agentOptions.gettSrMonthlyResultOptions();
        String calcTypeSet = tSrMonthlyResultOptions.calcTypeSet;
        if (calcTypeSet.contains("ctVendor")) {
            req.setRatingBySupplier(true);
        }
        else {
            req.setRatingBySupplier(false);
        }
        if (calcTypeSet.contains("ctPartNumber")) {
            req.setRatingByPartNumber(true);
        }
        else {
            req.setRatingByPartNumber(false);
        }
        if (calcTypeSet.contains("ctCommRef")) {
            req.setRatingByCommodityCode(true);
        }
        else {
            req.setRatingByCommodityCode(false);
        }
        req.setSupplier(tSrMonthlyResultOptions.supplierNum);
        req.setPartNumber(tSrMonthlyResultOptions.partNum);
        req.setCommodityCode(tSrMonthlyResultOptions.commCode);
        req.setPrintGroup(tSrMonthlyResultOptions.printGrp);
        req.setProcessType(EnumTypes.SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE.CRON);

        List<SupplierPerformanceDateListDTO> reqList = new ArrayList<>();

        if ("trbPrevious".equals(tSrMonthlyResultOptions.monthBtns)) {
            req.setMonthType(EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.PREVIOUS);
            Calendar c = Calendar.getInstance();
            int month = c.get(Calendar.MONTH) == 0 ? 12 : c.get(Calendar.MONTH); //month is zero indexed
            int year = c.get(Calendar.MONTH) == 0 ? c.get(Calendar.YEAR) - 1 :  c.get(Calendar.YEAR);
            if(tSrMonthlyResultOptions.periodPerRun != null){
                for(Long i = tSrMonthlyResultOptions.periodPerRun; i > 0; i--) {
                    reqList.add(new SupplierPerformanceDateListDTO(Integer.toString(month), Integer.toString(year)));
                    if(month > 1){
                        month--;
                    } else {
                        month = 12;
                        year--;
                    }
                }
            } else {
                reqList.add(new SupplierPerformanceDateListDTO(tSrMonthlyResultOptions.MM, tSrMonthlyResultOptions.YYYY));
            }
            //reqList.add(new SupplierPerformanceDateListDTO(Integer.toString(month), Integer.toString(year)));

//            req.setRatingMonth(Integer.toString(month));
//            req.setRatingYear(Integer.toString(year));
        }
        else if ("trbSpecific".equals(tSrMonthlyResultOptions.monthBtns)) {
            req.setMonthType(EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.SPECIFIC);

            if(tSrMonthlyResultOptions.periodPerRun != null){
                int month = Integer.valueOf(tSrMonthlyResultOptions.MM);
                int year = Integer.valueOf(tSrMonthlyResultOptions.YYYY);
                for(Long i = tSrMonthlyResultOptions.periodPerRun; i > 0; i--) {
                    reqList.add(new SupplierPerformanceDateListDTO(Integer.toString(month), Integer.toString(year)));
                    if(month > 1){
                        month--;
                    } else {
                        month = 12;
                        year--;
                    }
                }
            } else {
                reqList.add(new SupplierPerformanceDateListDTO(tSrMonthlyResultOptions.MM, tSrMonthlyResultOptions.YYYY));
            }

//            req.setRatingMonth(tSrMonthlyResultOptions.MM);
//            req.setRatingYear(tSrMonthlyResultOptions.YYYY);
        }
        else if ("trbRange".equals(tSrMonthlyResultOptions.monthBtns)) {
            req.setMonthType(EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.RANGE);
            Long difference = (Long.parseLong(tSrMonthlyResultOptions.dateGreater.substring(0, 4)) - Long.parseLong(tSrMonthlyResultOptions.dateLess.substring(0, 4))) * 12 + (Long.parseLong(tSrMonthlyResultOptions.dateGreater.substring(5, 7)) - Long.parseLong(tSrMonthlyResultOptions.dateLess.substring(5, 7))) + 1;
            int month = Integer.valueOf(tSrMonthlyResultOptions.dateGreater.substring(5, 7));
            int year = Integer.valueOf(tSrMonthlyResultOptions.dateGreater.substring(0, 4));

            for(Long i = difference; i > 0; i--) {
                reqList.add(new SupplierPerformanceDateListDTO(Integer.toString(month), Integer.toString(year)));
                if(month > 1){
                    month--;
                } else {
                    month = 12;
                    year--;
                }
            }

//            req.setRatingMonth(tSrMonthlyResultOptions.dateGreater.substring(5, 7));
//            req.setRatingYear(tSrMonthlyResultOptions.dateGreater.substring(0, 4));
//            req.setRatingEndMonth(tSrMonthlyResultOptions.dateLess.substring(5, 7));
//            req.setRatingEndYear(tSrMonthlyResultOptions.dateLess.substring(0, 4));


        }
        req.setSiteCode(tSrMonthlyResultOptions.siteCode);
        req.setSrCategorySupplier(tSrMonthlyResultOptions.srCategory);
        req.setSrCategoryPartNumber(tSrMonthlyResultOptions.srCategory_Partnbr);
        req.setSrCategoryCommodity(tSrMonthlyResultOptions.srCategory_CommRef);
        if ("Debugging".equals(tSrMonthlyResultOptions.errorLoggingName)){
            req.setDebugMode(true);
        }
        else {
            req.setDebugMode(false);
        }
        req.setBusinessUnit(agentInfo.getBusinessUnit());
        req.setAgentType(agentInfo.getAgentType());
        req.setLogId(logId);
        // need reverse list. Calculate old to new.
        Collections.reverse(reqList);
        SupplierPerformanceDateListDTO temp = new SupplierPerformanceDateListDTO();
        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);
            if (req != null && req.validate()) {
                temp = reqList.get(0);
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Starting Month = " + temp.getRatingMonth() + " Year = " + temp.getRatingYear());
                for(SupplierPerformanceDateListDTO dates : reqList) {
                    if(!temp. equals(dates)){
                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Completed Month = " + temp.getRatingMonth() + " Year = " + temp.getRatingYear() + ". " + "Starting Month = " + dates.getRatingMonth() + " Year = " + dates.getRatingYear());
                    }
                    req.setRatingMonth(dates.getRatingMonth());
                    req.setRatingYear(dates.getRatingYear());
                    supplierPerformanceService.calculateSupplierRating(req, true, agentInfo);
                    temp = dates;
                    response = true;
                }
            }
        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Completed Month = " + temp.getRatingMonth() + " Year = " + temp.getRatingYear() + ". No additional periods to process", logs);
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed SR Monthly Result");
        }

        return response;
    }

    @Override
    Boolean processAgentDpmResults(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "DPM";

        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);

            response = interfaceCronsDAO.processAgentDpmResult(agentInfo, logId, logs, agentName);

        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed DPM Results");
        }

        return response;
    }

    @Override
    Boolean processAgentPODetail(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "PO Detail";

        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);

            response = interfaceCronsDAO.processAgentPODetail(agentInfo, logId, logs, agentName);

        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed PO Detail");
        }

        return response;
    }

    @Override
    Boolean processAgentAutoSamp(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "AUTOSAMP";

        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);

            response = interfaceCronsDAO.processAgentAutoSamp(agentInfo, logId, logs, agentName);

        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Auto Sampling");
        }

        return response;
    }

    private Long getEscOverdueByApqStatus(ApqTypeHist apqTypeHist, String apqStatus){
        Long response = null;
        switch (apqStatus) {
            case "NEW":
                response = apqTypeHist.getEscOverdueNew();
                break;
            case "WA":
                response = apqTypeHist.getEscOverdueWa();
                break;
            case "WCL":
                response = apqTypeHist.getEscOverdueWcl();
                break;
            case "WP":
                response = apqTypeHist.getEscOverdueWp();
                break;
            default:
                break;
        }
        return response;
    }

    private void processAgentEscalationForApq(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Apq.",
                logs);

        List<ApqRecord> apqRecordList = advProductQualityDAO.getApqRecordListForEscalation(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(agentInfo.getBusinessUnit());

        if (apqRecordList != null && apqRecordList.size() > 0) {
            for (ApqRecord record : apqRecordList) {
                ApqTypeHist typeHist = apqTypeDAO.getApqTypeHist(record.getApqType() , record.getTypeRev() != null ?
                        record.getTypeRev() : 0, businessUnitList);
                if(typeHist != null) {
                    processEscalationEmailForApqRecord(record, typeHist, currentDate, agentInfo, logId, logs);
                }
            }
        }

        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Apq.",
                logs);
    }

    private void processEscalationEmailForApqRecord(ApqRecord recordEsc, ApqTypeHist typeHist, Date currentDate,
                                                   AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            if (recordEsc != null && recordEsc.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid()) ?
                        typeHist.getNotifiTempltWarnUser() : typeHist.getNotifiTempltEscalation();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid());
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for APQ Record with Apqsn: " + recordEsc.getApqsn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForApqEscalation(recordEsc,
                            templateDescription,
                            null,
                            false,
                            null);
                } else {
                    emailResponse = mockingEmailSent();
                }

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = getEscOverdueByApqStatus(typeHist, recordEsc.getApqStatus());
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForApq(recordEsc);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                recordEsc.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForApq(recordEsc);
                        } else {
                            recordEsc.setNextEscDate(nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), recordEsc.getBusinessUnit()));
                            recordEsc.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    recordEsc.setRevision(recordEsc.getRevision() + 1);
                    recordEsc.setDateModified(currentDate);
                    recordEsc.setWhoModified("system");
                    advProductQualityDAO.updateApqRecord(recordEsc);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);
                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processEscalationEmailForApqRecord Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

    private void clearEscFieldsForApq(ApqRecord apqRecord) {
        apqRecord.setNextEscDate(null);
        apqRecord.setLastEscLoginid(null);
    }

    private void processAgentEscalationForApqTaskPlanning (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {

        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Apq Task Planning.",
                logs);

        List<ApqTaskPlan> taskPlanList = apqTaskPlanDAO.getApqTaskPlanListForEscalation(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> buList = new ArrayList<>();
        buList.add(agentInfo.getBusinessUnit());

        if (taskPlanList != null && taskPlanList.size() > 0) {
            for (ApqTaskPlan record : taskPlanList) {
                ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(record.getApqsn(), record.getBusinessUnit());
                if ("VD".equals(apqRecord.getApqStatus()) || "CLS".equals(apqRecord.getApqStatus())) {
                    continue;
                }
                ApqTypeHist typeHist = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), buList);
                if (typeHist == null) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "APQ Type not found for Escalation For Apq Task Plan.",
                            logs);
                    continue;
                }
                processEscaltionEmailForApqTaskPlan(record, apqRecord, typeHist, currentDate, agentInfo, logId, logs);
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Apq Task Planning.",
                logs);
    }

    private void processEscaltionEmailForApqTaskPlan(ApqTaskPlan apqTaskPlan, ApqRecord apqRecord, ApqTypeHist typeHist,
                                                     Date currentDate, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            if (apqTaskPlan != null && apqTaskPlan.getNextEscDate() != null && apqTaskPlan.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = typeHist.getNotifiTempltTaskCompleted();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(apqTaskPlan.getLastEscLoginid());
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for APQ Task Planning with APQSN: " + apqTaskPlan.getApqsn()
                                    + " and TPSN: " + apqTaskPlan.getTpsn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForApqEscalation(apqRecord,
                            templateDescription,
                            null,
                            true,
                            apqTaskPlan);
                } else {
                    emailResponse = mockingEmailSent();
                }

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = typeHist.getEscOverdueWp();
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForApqTaskPlan(apqTaskPlan);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                apqTaskPlan.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForApqTaskPlan(apqTaskPlan);
                        } else {
                            apqTaskPlan.setNextEscDate(nextDateInRange.calculateNextDate(currentDate,
                                    escOverdue.intValue(),
                                    apqTaskPlan.getBusinessUnit()));
                            apqTaskPlan.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    apqTaskPlan.setRevision(apqTaskPlan.getRevision() + 1);
                    apqTaskPlan.setDateModified(currentDate);
                    apqTaskPlan.setWhoModified("system");
                    apqTaskPlanDAO.saveOrUpdateApqTaskPlan(apqTaskPlan);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);

                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processAgentEscalationForApqTaskPlanning Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

    private void clearEscFieldsForApqTaskPlan(ApqTaskPlan apqTaskPlan) {
        apqTaskPlan.setNextEscDate(null);
        apqTaskPlan.setLastEscLoginid(null);
    }

    private Long getEscOverdueByFmeStatus(FmeTypeHist fmeTypeHist, String fmeStatus){
        Long response = null;
        switch (fmeStatus) {
            case "NEW":
                response = fmeTypeHist.getEscOverdueNew();
                break;
            case "WA":
                response = fmeTypeHist.getEscOverdueWa();
                break;
            case "WCL":
                response = fmeTypeHist.getEscOverdueWcl();
                break;
            case "WP":
                response = fmeTypeHist.getEscOverdueWp();
                break;
            default:
                break;
        }
        return response;
    }

    private void processAgentEscalationForFme(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Fme.",
                logs);

        List<FmeRecord> fmeRecordList = failureModeEffectsDAO.getFmeRecordListForEscalation(agentInfo.getBusinessUnit());
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "[BUG-2326723][FME] BU=" + agentInfo.getBusinessUnit()
                        + " FME records eligible=" + (fmeRecordList != null ? fmeRecordList.size() : 0), logs);

        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(agentInfo.getBusinessUnit());

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "[BUG-2326723][FME] businessUnitList for FmeTypeHist lookup=" + businessUnitList
                        + " currentDate=" + currentDate, logs);

        if (fmeRecordList != null && fmeRecordList.size() > 0) {
            for (FmeRecord record : fmeRecordList) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][FME] === Processing fmesn=" + record.getFmesn()
                                + " fmeType=" + record.getFmeType()
                                + " typeRev=" + record.getTypeRev()
                                + " BU=" + record.getBusinessUnit(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][FME] fmesn=" + record.getFmesn()
                                + " fmeStatus=" + record.getFmeStatus()
                                + " nextEscDate=" + record.getNextEscDate()
                                + " lastEscLoginid=" + record.getLastEscLoginid()
                                + " whoResp=" + record.getFmeWhoResp(), logs);

                FmeTypeHist typeHist = null;
                try {
                    long resolvedTypeRev = record.getTypeRev() != null ? record.getTypeRev() : 0;
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][FME] >>> Calling getFmeTypeHist(type=" + record.getFmeType()
                                    + ", typeRev=" + resolvedTypeRev
                                    + ", buList=" + businessUnitList + ")", logs);
                    typeHist = fmeTypeDAO.getFmeTypeHist(record.getFmeType(), resolvedTypeRev, businessUnitList);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][FME] <<< getFmeTypeHist result: "
                                    + (typeHist != null
                                        ? "FOUND fmeTypeHistPk=" + typeHist.getFmeTypeHistPk()
                                                + " BU=" + typeHist.getBusinessUnit()
                                        : "NULL"), logs);
                } catch (Exception ex) {
                    String stackTrace = AgentUtil.getStackTraceMessage(ex);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "[BUG-2326723][FME] !!! EXCEPTION in getFmeTypeHist for fmesn=" + record.getFmesn()
                                    + " fmeType=" + record.getFmeType()
                                    + " typeRev=" + record.getTypeRev()
                                    + " buList=" + businessUnitList
                                    + " : " + ex.getMessage(), logs, stackTrace);
                    java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
                    continue;
                }

                if(typeHist != null) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][FME] >>> Calling processEscalationEmailForFmeRecord for fmesn=" + record.getFmesn(), logs);
                    processEscalationEmailForFmeRecord(record, typeHist, currentDate, agentInfo, logId, logs);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][FME] <<< Returned from processEscalationEmailForFmeRecord for fmesn=" + record.getFmesn(), logs);
                } else {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "[BUG-2326723][FME] SKIPPING fmesn=" + record.getFmesn() + " — typeHist is NULL", logs);
                }
            }
        }

        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Fme.",
                logs);
    }

    private void processEscalationEmailForFmeRecord(FmeRecord recordEsc, FmeTypeHist typeHist, Date currentDate,
                                                    AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "[BUG-2326723][FME-Email] ENTRY fmesn=" + (recordEsc != null ? recordEsc.getFmesn() : "null")
                            + " nextEscDate=" + (recordEsc != null ? recordEsc.getNextEscDate() : "null")
                            + " currentDate=" + currentDate
                            + " due=" + (recordEsc != null && recordEsc.getNextEscDate() != null
                                          && recordEsc.getNextEscDate().compareTo(currentDate) < 1), logs);
            if (recordEsc != null && recordEsc.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid()) ?
                        typeHist.getNotifiTempltWarnUser() : typeHist.getNotifiTempltEscalation();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid());
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][FME-Email] fmesn=" + recordEsc.getFmesn()
                                + " template=" + templateDescription
                                + " sendToSupervisor=" + sendToSupervisor
                                + " (lastEscLoginid=" + recordEsc.getLastEscLoginid() + ")", logs);
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for FME Record with Fmesn: " + recordEsc.getFmesn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForFmeEscalation(recordEsc,
                            templateDescription,
                            null,
                            false,
                            null);
                } else {
                    emailResponse = mockingEmailSent();
                }
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "[BUG-2326723][FME-Email] writeEmailRecordForFmeEscalation result fmesn=" + recordEsc.getFmesn()
                                + " sentSuccess=" + (emailResponse != null ? emailResponse.isSentSuccess() : "null")
                                + " supNotFound=" + (emailResponse != null ? emailResponse.isSupervisorNotFound() : "null")
                                + " lastSuccessfulSentId=" + (emailResponse != null && emailResponse.getLastSuccessfulSentId() != null
                                                              ? emailResponse.getLastSuccessfulSentId().getLoginid() : "null"), logs);

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = getEscOverdueByFmeStatus(typeHist, recordEsc.getFmeStatus());
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForFme(recordEsc);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                recordEsc.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForFme(recordEsc);
                        } else {
                            recordEsc.setNextEscDate(nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), recordEsc.getBusinessUnit()));
                            recordEsc.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    recordEsc.setRevision(recordEsc.getRevision() + 1);
                    recordEsc.setDateModified(currentDate);
                    recordEsc.setWhoModified("system");
                    failureModeEffectsDAO.updateFmeRecord(recordEsc);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);
                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processEscalationEmailForFmeRecord Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

    private void clearEscFieldsForFme(FmeRecord fmeRecord) {
        fmeRecord.setNextEscDate(null);
        fmeRecord.setLastEscLoginid(null);
    }

    private void processAgentEscalationForFmeTaskPlanning (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {

        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Fme Task Planning.",
                logs);

        List<FmeTaskPlanDTO> taskPlanList = fmeTaskPlanDAO.convertFmeTaskPlanDTOList(
                fmeTaskPlanDAO.getFmeTaskPlanListForEscalation(agentInfo.getBusinessUnit()));
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> buList = new ArrayList<>();
        buList.add(agentInfo.getBusinessUnit());

        if (taskPlanList != null && taskPlanList.size() > 0) {
            for (FmeTaskPlanDTO record : taskPlanList) {
                FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(record.getFmesn(), record.getBusinessUnit());
                if ("VD".equals(fmeRecord.getFmeStatus()) || "CLS".equals(fmeRecord.getFmeStatus())) {
                    continue;
                }
                FmeTypeHist typeHist = fmeTypeDAO.getFmeTypeHist(fmeRecord.getFmeType(), fmeRecord.getTypeRev(), buList);
                if (typeHist == null) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "APQ Type not found for Escalation For Fme Task Plan.",
                            logs);
                    continue;
                }
                processEscaltionEmailForFmeTaskPlan(record, fmeRecord, typeHist, currentDate, agentInfo, logId, logs);
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Fme Task Planning.",
                logs);
    }

    private void processEscaltionEmailForFmeTaskPlan(FmeTaskPlanDTO fmeTaskPlan, FmeRecord fmeRecord, FmeTypeHist typeHist,
                                                     Date currentDate, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            if (fmeTaskPlan != null && fmeTaskPlan.getNextEscDate() != null && fmeTaskPlan.getNextEscDate().compareTo(currentDate) < 1) {
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                String templateDescription = typeHist.getNotifiTempltTaskCompleted();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(fmeTaskPlan.getLastEscLoginid());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for FME Task Planning with FMESN: " + fmeTaskPlan.getFmesn()
                                    + " and TPSN: " + fmeTaskPlan.getTpsn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForFmeEscalation(fmeRecord,
                            templateDescription,
                            null,
                            true,
                            fmeTaskPlan);
                } else {
                    emailResponse = mockingEmailSent();
                }

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = typeHist.getEscOverdueWp();
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForFmeTaskPlan(fmeTaskPlan);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                fmeTaskPlan.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForFmeTaskPlan(fmeTaskPlan);
                        } else {
                            fmeTaskPlan.setNextEscDate(nextDateInRange.calculateNextDate(currentDate,
                                    escOverdue.intValue(),
                                    fmeTaskPlan.getBusinessUnit()));
                            fmeTaskPlan.setLastEscDate(currentDate);
                            fmeTaskPlan.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    fmeTaskPlan.setRevision(fmeTaskPlan.getRevision() + 1);
                    fmeTaskPlan.setDateModified(currentDate);
                    fmeTaskPlan.setWhoModified("system");

                    FmeTaskPlan fmeTaskPlanCopy = new FmeTaskPlan();
                    copyProperties(fmeTaskPlan, fmeTaskPlanCopy);

                    fmeTaskPlanDAO.saveOrUpdateFmeTaskPlan(fmeTaskPlanCopy);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);

                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processAgentEscalationForFmeTaskPlanning Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

    private void clearEscFieldsForFmeTaskPlan(FmeTaskPlan fmeTaskPlan) {
        fmeTaskPlan.setNextEscDate(null);
        fmeTaskPlan.setLastEscDate(null);
        fmeTaskPlan.setLastEscLoginid(null);
    }

    public Boolean processAgentSrLetterDistribution(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        String agentName = "Sr Letter Distribution";
        AgentOptions agentOptions = agentInfo.getAgentOptions();
        TSRLetterDistributionOptions srLetterDistOptions = agentOptions.getSrLetterDistOptions();
        List<AgentLogDTO> logs = new ArrayList<>();
        String businessUnit = agentInfo.getBusinessUnit();

        interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);
        if (!"T".equals(srLetterDistOptions.enableAutomateEmail)) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Automate Supplier Distributions is not enabled");
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sr Letter Distribution");
            response = true;
            return response;
        }
        try {
            List<SrLetterDistribution> srLetterDistributionList = getSrLetterDistributionList(businessUnit);

            for (SrLetterDistribution srLetterDistribution : srLetterDistributionList) {
                if (!("T".equals(srLetterDistribution.getUseSupplier()) && "T".equals(srLetterDistribution.getAutomateDistribution()))) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Use of Supplier Report Setup Destination and/or Automate Distribution is not checked for the Distribution Letter record: Description Name: "
                                    + srLetterDistribution.getDistributionName() , logs);
                    continue;
                }
                SupplierLetterDistributionRequestDTO supplierLetterDistributionRequestDTO = setSupplierLetterDistributionRequestDTO(srLetterDistribution);
                supplierLetterDistributionRequestDTO.setLogId(logId);
                supplierLetterDistributionRequestDTO.setAgentInfo(agentInfo);
                supplierLetterDistributionRequestDTO.setLogs(logs);

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Supplier letter Distribution prepare letter to send: Description Name: " + srLetterDistribution.getDistributionName() , logs);
                if (supplierLetterDistributionRequestDTO.getSetupType() == null) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Supplier letter Distribution : Description Name: " + srLetterDistribution.getDistributionName() + " : Missing Letter Setup Type", logs);
                    continue;
                }
                BaseDTO letterSendResponse = supplierPerformanceReportService.prepareLetterToSend(supplierLetterDistributionRequestDTO);

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Supplier letter Distribution complete letter to send: Description Name: " + srLetterDistribution.getDistributionName()
                                + " Letter Send Response: " + (letterSendResponse.getMessage() != null ? PropertyUtil.getString(letterSendResponse.getMessage()) : "Success"), logs);
            }
            response = true;
        }
        catch (Exception ex) {
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, ex);
        }
        finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sr Letter Distribution");
        }
        return response;
    }

    private List<SrLetterDistribution> getSrLetterDistributionList(String businessUnit) {
        SrLetterDistributionListRequestDTO srLetterDistributionListRequest = new SrLetterDistributionListRequestDTO();

        srLetterDistributionListRequest.setBusinessUnit(businessUnit);
        srLetterDistributionListRequest.setrStatus("A");

        SrLetterDistributionListResponseDTO srLetterDistributionListResponse = new SrLetterDistributionListResponseDTO();
        srLetterDistributionListResponse = supplierPerformanceReportService.getSrLetterDistributionList(srLetterDistributionListRequest);

        return srLetterDistributionListResponse.getSrLetterDistributionList();
    }

    private SupplierLetterDistributionRequestDTO setSupplierLetterDistributionRequestDTO (SrLetterDistribution srLetterDistribution) throws Exception  {

        SupplierLetterDistributionRequestDTO supplierLetterDistributionRequestDTO = new SupplierLetterDistributionRequestDTO();
        try {

            Date now = dateUtils.getCurrentUTCDate();
            int month = DateUtils.getMonthFromDate(now);
            int year = DateUtils.getYearFromDate(now);
            supplierLetterDistributionRequestDTO.setMonth(String.valueOf(month));
            supplierLetterDistributionRequestDTO.setYear(String.valueOf(year));

            supplierLetterDistributionRequestDTO.setLimitRating(srLetterDistribution.getLimitRating());
            supplierLetterDistributionRequestDTO.setIncludeMonth(srLetterDistribution.getIncludeMonth());
            supplierLetterDistributionRequestDTO.setUseSupplier(srLetterDistribution.getUseSupplier());
            supplierLetterDistributionRequestDTO.setSetupType(srLetterDistribution.getSetupType());
            supplierLetterDistributionRequestDTO.setReportOption(srLetterDistribution.getReportOption());
            supplierLetterDistributionRequestDTO.setSupplier(srLetterDistribution.getSupplier());
            supplierLetterDistributionRequestDTO.setSiteCode(srLetterDistribution.getSiteCode());
            if("<ALL>".equals(srLetterDistribution.getSiteCode())){
                supplierLetterDistributionRequestDTO.setUseAllSiteCodes("T");
            } else {
                supplierLetterDistributionRequestDTO.setUseAllSiteCodes("F");
            }
            supplierLetterDistributionRequestDTO.setSupplierType(srLetterDistribution.getSupplierType());
            supplierLetterDistributionRequestDTO.setPrintGroup(srLetterDistribution.getPrintGroup());
            supplierLetterDistributionRequestDTO.setMrpStatus(srLetterDistribution.getMrpStatus());
            supplierLetterDistributionRequestDTO.setSrCategory(srLetterDistribution.getSrCategory());
            supplierLetterDistributionRequestDTO.setQualOneMonth(srLetterDistribution.getQualOneMonth());
            supplierLetterDistributionRequestDTO.setDelOneMonth(srLetterDistribution.getDelOneMonth());
            supplierLetterDistributionRequestDTO.setOverallOneMonth(srLetterDistribution.getOverallOneMonth());
            supplierLetterDistributionRequestDTO.setQualThreeMonth(srLetterDistribution.getQualThreeMonth());
            supplierLetterDistributionRequestDTO.setDelThreeMonth(srLetterDistribution.getDelThreeMonth());
            supplierLetterDistributionRequestDTO.setOverallThreeMonth(srLetterDistribution.getOverallThreeMonth());
            supplierLetterDistributionRequestDTO.setQualSixMonth(srLetterDistribution.getQualSixMonth());
            supplierLetterDistributionRequestDTO.setDelSixMonth(srLetterDistribution.getDelSixMonth());
            supplierLetterDistributionRequestDTO.setOverallSixMonth(srLetterDistribution.getOverallSixMonth());
            supplierLetterDistributionRequestDTO.setQualTwelveMonth(srLetterDistribution.getQualTwelveMonth());
            supplierLetterDistributionRequestDTO.setDelTwelveMonth(srLetterDistribution.getDelTwelveMonth());
            supplierLetterDistributionRequestDTO.setOverallTwelveMonth(srLetterDistribution.getOverallTwelveMonth());

            supplierLetterDistributionRequestDTO.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
            supplierLetterDistributionRequestDTO.setFromInterface(true);
            supplierLetterDistributionRequestDTO.setBusinessUnit(srLetterDistribution.getBusinessUnit());

            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(supplierLetterDistributionRequestDTO.getBusinessUnit());
            supplierLetterDistributionRequestDTO.setDefaultSiteCode(gBusinessUnit.getDefaultSiteCode());
            supplierLetterDistributionRequestDTO.setReportHeaderImageFromBlob(gBusinessUnit.getReportHeaderImage());
        } catch (Exception ex) {
            throw ex;
        }
        return supplierLetterDistributionRequestDTO;
    }

    private void processAgentEscalationForCmTaskPlanning (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {

        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Cm Task Planning.",
                logs);

        List<CmTaskPlan> taskPlanList = cmTaskPlanDAO.getCmTaskPlanListForEscalation(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> buList = new ArrayList<>();
        buList.add(agentInfo.getBusinessUnit());

        if (taskPlanList != null && taskPlanList.size() > 0) {
            for (CmTaskPlan record : taskPlanList) {
                CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(record.getCmsn(), record.getBusinessUnit());
                if ("VD".equals(cmRecord.getCmStatus()) || "CLS".equals(cmRecord.getCmStatus())) {
                    continue;
                }
                CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), buList);
                if (typeHist == null) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "CM Type not found for Escalation For Cm Task Plan.",
                            logs);
                    continue;
                }
                processEscaltionEmailForCmTaskPlan(record, cmRecord, typeHist, currentDate, agentInfo, logId, logs);
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Cm Task Planning.",
                logs);
    }

    private void processEscaltionEmailForCmTaskPlan(CmTaskPlan cmTaskPlan, CmRecord cmRecord, CmTypeHist typeHist,
                                                     Date currentDate, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            if (cmTaskPlan != null && cmTaskPlan.getNextEscDate() != null && cmTaskPlan.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = typeHist.getNotifiTempltTaskCompleted();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(cmTaskPlan.getLastEscLoginid());
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for CM Task Planning with CMSN: " + cmTaskPlan.getCmsn()
                                    + " and TPSN: " + cmTaskPlan.getTpsn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForCmEscalation(cmRecord,
                            templateDescription,
                            null,
                            true,
                            cmTaskPlan);
                } else {
                    emailResponse = mockingEmailSent();
                }

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = typeHist.getEscOverdueWp();
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForCmTaskPlan(cmTaskPlan);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                cmTaskPlan.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForCmTaskPlan(cmTaskPlan);
                        } else {
                            cmTaskPlan.setNextEscDate(nextDateInRange.calculateNextDate(currentDate,
                                    escOverdue.intValue(),
                                    cmTaskPlan.getBusinessUnit()));
                            cmTaskPlan.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    cmTaskPlan.setRevision(cmTaskPlan.getRevision() + 1);
                    cmTaskPlan.setDateModified(currentDate);
                    cmTaskPlan.setWhoModified("system");
                    cmTaskPlanDAO.saveOrUpdateCmTaskPlan(cmTaskPlan);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);

                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processAgentEscalationForCmTaskPlanning Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

    private void clearEscFieldsForCmTaskPlan(CmTaskPlan cmTaskPlan) {
        cmTaskPlan.setNextEscDate(null);
        cmTaskPlan.setLastEscLoginid(null);
    }

    private void processAgentEscalationForCm(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Cm.", logs);

        List<CmRecord> cmRecordList = changeManagementDAO.getCmRecordListForEscalation(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(agentInfo.getBusinessUnit());

        if (cmRecordList != null && cmRecordList.size() > 0) {
            for (CmRecord record : cmRecordList) {
                CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(record.getCmType() , record.getTypeRev() != null ?
                        record.getTypeRev() : 0, businessUnitList);
                processEscalationEmailForCmRecord(record, typeHist, currentDate, agentInfo, logId, logs);
            }
        }

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Cm.", logs);
    }

    private void processEscalationEmailForCmRecord(CmRecord recordEsc, CmTypeHist typeHist, Date currentDate,
                                                    AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            if (recordEsc != null && recordEsc.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid()) ?
                        typeHist.getNotifiTempltWarnUser() : typeHist.getNotifiTempltEscalation();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid());
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for CM Record with Cmsn: " + recordEsc.getCmsn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForCmEscalation(recordEsc,
                            templateDescription,
                            null,
                            false,
                            null);
                } else {
                    emailResponse = mockingEmailSent();
                }

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = getEscOverdueByCmStatus(typeHist, recordEsc.getCmStatus());
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForCm(recordEsc);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                recordEsc.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForCm(recordEsc);
                        } else {
                            recordEsc.setNextEscDate(nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), recordEsc.getBusinessUnit()));
                            recordEsc.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    recordEsc.setRevision(recordEsc.getRevision() + 1);
                    recordEsc.setDateModified(currentDate);
                    recordEsc.setWhoModified("system");
                    changeManagementDAO.saveOrUpdateCmRecord(recordEsc);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);
                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processEscalationEmailForCmRecord Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

    private Long getEscOverdueByCmStatus(CmTypeHist cmTypeHist, String cmStatus){
        Long response = null;
        switch (cmStatus) {
            case "NEW":
                response = cmTypeHist.getEscOverdueNew();
                break;
            case "WA":
                response = cmTypeHist.getEscOverdueWa();
                break;
            case "WCL":
                response = cmTypeHist.getEscOverdueWcl();
                break;
            case "WP":
                response = cmTypeHist.getEscOverdueWp();
                break;
            default:
                break;
        }
        return response;
    }

    private void clearEscFieldsForCm(CmRecord cmRecord) {
        cmRecord.setNextEscDate(null);
        cmRecord.setLastEscLoginid(null);
    }

    private void processAgentEscalationForRsk(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Rsk.", logs);

        List<RskRecord> rskRecordList = riskManagementDAO.getRskRecordListForEscalation(agentInfo.getBusinessUnit());
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(agentInfo.getBusinessUnit());
        if (rskRecordList != null && rskRecordList.size() > 0) {
            for (RskRecord record : rskRecordList) {
                RskTypeHist typeHist = rskTypeDAO.getRskTypeHistByRevision(record.getRskType() , record.getTypeRev() != null ?
                        record.getTypeRev() : 0, businessUnitList);
                if (typeHist == null) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "RSK Type not found for Escalation For Rsk.",
                            logs);
                    continue;
                }
                processEscalationEmailForRskRecord(record, typeHist, currentDate, agentInfo, logId, logs);
            }
        }

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Rsk.", logs);
    }

    private void processEscalationEmailForRskRecord(RskRecord recordEsc, RskTypeHist typeHist, Date currentDate,
                                                   AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            if (recordEsc != null && recordEsc.getNextEscDate() != null && recordEsc.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid()) ?
                        typeHist.getNotifiTempltWarnUser() : typeHist.getNotifiTempltEscalation();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(recordEsc.getLastEscLoginid());
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for RSK Record with Rsksn: " + recordEsc.getRsksn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForRskEscalation(recordEsc,
                            templateDescription,
                            null,
                            false,
                            null);
                } else {
                    emailResponse = mockingEmailSent();
                }

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = getEscOverdueByRskStatus(typeHist, recordEsc.getRskStatus());
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForRsk(recordEsc);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                recordEsc.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForRsk(recordEsc);
                        } else {
                            recordEsc.setNextEscDate(nextDateInRange.calculateNextDate(currentDate, escOverdue.intValue(), recordEsc.getBusinessUnit()));
                            recordEsc.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    recordEsc.setRevision(recordEsc.getRevision() + 1);
                    recordEsc.setDateModified(currentDate);
                    recordEsc.setWhoModified("system");
                    riskManagementDAO.saveOrUpdateRskRecord(recordEsc);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);
                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processEscalationEmailForRskRecord Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

    private Long getEscOverdueByRskStatus(RskTypeHist rskTypeHist, String cmStatus){
        Long response = null;
        switch (cmStatus) {
            case "NEW":
                response = rskTypeHist.getEscOverdueNew();
                break;
            case "WA":
                response = rskTypeHist.getEscOverdueWa();
                break;
            case "WCL":
                response = rskTypeHist.getEscOverdueWcl();
                break;
            case "WP":
                response = rskTypeHist.getEscOverdueWp();
                break;
            default:
                break;
        }
        return response;
    }

    private void clearEscFieldsForRsk(RskRecord rskRecord) {
        rskRecord.setNextEscDate(null);
        rskRecord.setLastEscLoginid(null);
    }

    private void processAgentEscalationForRskTaskPlanning (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {

        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Started Agent Escalation For Rsk Task Planning.",
                logs);

        List<RskTaskPlanDTO> taskPlanList = rskTaskPlanDAO.convertRskTaskPlanDTOList(rskTaskPlanDAO.getRskTaskPlanListForEscalation(agentInfo.getBusinessUnit()));
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<String> buList = new ArrayList<>();
        buList.add(agentInfo.getBusinessUnit());

        if (taskPlanList != null && taskPlanList.size() > 0) {
            for (RskTaskPlanDTO record : taskPlanList) {
                RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(record.getRsksn(), record.getBusinessUnit());
                if ("VD".equals(rskRecord.getRskStatus()) || "CLS".equals(rskRecord.getRskStatus())) {
                    continue;
                }
                RskTypeHist typeHist = rskTypeDAO.getRskTypeHistByRevision(rskRecord.getRskType(), rskRecord.getTypeRev(), buList);
                if (typeHist == null) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "RSK Type not found for Escalation For Rsk Task Plan.",
                            logs);
                    continue;
                }
                processEscaltionEmailForRskTaskPlan(record, rskRecord, typeHist, currentDate, agentInfo, logId, logs);
            }
        }
        agentLog.addNextAgentLog(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                "Completed Agent Escalation For Rsk Task Planning.",
                logs);
    }

    private void processEscaltionEmailForRskTaskPlan(RskTaskPlanDTO rskTaskPlan, RskRecord rskRecord, RskTypeHist typeHist,
                                                    Date currentDate, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        try {
            if (rskTaskPlan != null && rskTaskPlan.getNextEscDate() != null && rskTaskPlan.getNextEscDate().compareTo(currentDate) < 1) {
                String templateDescription = typeHist.getNotifiTempltTaskCompleted();
                boolean sendToSupervisor = !StringHelper.isNullorEmpty(rskTaskPlan.getLastEscLoginid());
                GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                EmailResponseDTO emailResponse = null;
                if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Started to send email for RSK Task Planning with RSKSN: " + rskTaskPlan.getRsksn()
                                    + " and TPSN: " + rskTaskPlan.getTpsn() + ".",
                            logs);

                    emailResponse = notificationTemplateService.writeEmailRecordForRskEscalation(rskRecord,
                            templateDescription,
                            null,
                            true,
                            rskTaskPlan);
                } else {
                    emailResponse = mockingEmailSent();
                }

                if (emailResponse != null && emailResponse.isSentSuccess()) {
                    Long escOverdue = typeHist.getEscOverdueWp();
                    if (escOverdue == null
                            || (sendToSupervisor && emailResponse.isSupervisorNotFound())
                            || emailResponse.getLastSuccessfulSentId() == null) {
                        clearEscFieldsForRskTaskPlan(rskTaskPlan);
                    } else {
                        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(emailResponse.getLastSuccessfulSentId().getLoginid(),
                                rskTaskPlan.getBusinessUnit());
                        if (acIdsBum == null || StringHelper.isNullorEmpty(acIdsBum.getSupervisor())) {
                            clearEscFieldsForRskTaskPlan(rskTaskPlan);
                        } else {
                            rskTaskPlan.setNextEscDate(nextDateInRange.calculateNextDate(currentDate,
                                    escOverdue.intValue(),
                                    rskTaskPlan.getBusinessUnit()));
                            rskTaskPlan.setLastEscLoginid(emailResponse.getLastSuccessfulSentId().getLoginid());
                        }
                    }
                    rskTaskPlan.setRevision(rskTaskPlan.getRevision() + 1);
                    rskTaskPlan.setDateModified(currentDate);
                    rskTaskPlan.setWhoModified("system");

                    RskTaskPlan rskTaskPlanCopy = new RskTaskPlan();
                    copyProperties(rskTaskPlan, rskTaskPlanCopy);
                    rskTaskPlanDAO.saveOrUpdateRskTaskPlan(rskTaskPlanCopy);
                    if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Email sent successfully.",
                                logs);
                    }
                } else if (emailResponse != null && !emailResponse.isSentSuccess()) {
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Email was not sent.",
                            logs);

                }
            }

        } catch (Exception ex) {
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsService.processAgentEscalationForRskTaskPlanning Exception evaluating Email Writing: "
                            + ex.getMessage(),
                    logs, stackTrace);
            java.util.logging.Logger.getLogger(InterfaceCronsService.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

    private void clearEscFieldsForRskTaskPlan(RskTaskPlanDTO rskTaskPlan) {
        rskTaskPlan.setNextEscDate(null);
        rskTaskPlan.setLastEscLoginid(null);
    }

    @Override
    Boolean processAgentLaborDataSync(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "LaborDataSync";
        GHostTableDates hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "LaborData", null);
        try {
            GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

            boolean isFoundProperResopnseFromAPI = false;
            Document responseDocument  = null;
            ExternalApiConnectionResponseDTO externalApiConResponse = getResponseCodeFromExternalAPI(agentInfo, businessUnitObj, hostDate);
            HttpURLConnection connection = externalApiConResponse.getConnection();
            if (externalApiConResponse.getResponseCode() == 200) {
                try (BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(connection.getInputStream(), "utf-8"))) {
                    String readLine = null;
                    StringBuilder responseFromExternalAPI = new StringBuilder();
                    while ((readLine = bufferedReader.readLine()) != null) {
                        responseFromExternalAPI.append(readLine.trim());
                    }
                    String stringResponse = responseFromExternalAPI.toString();
                    responseDocument = Jsoup.parse(stringResponse);

                    Elements errorElement = responseDocument.getElementsByClass("ERROR");
                    if(errorElement != null && !errorElement.isEmpty()) {
                        String errorMessageFromApi = errorElement.get(0).ownText();
                        String errorMessage = "Response errors from External API: " + errorMessageFromApi;
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                errorMessage, logs);

                    } else {
                        isFoundProperResopnseFromAPI = true;
                    }
                }
            } else {
                //If we are here that means our request did not reach the server.
                String responseMessageFromAPI = "The response code received from Labor data API is:" + externalApiConResponse.getResponseCode();
                logger.error(responseMessageFromAPI);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        responseMessageFromAPI, logs);
                InputStream stream = connection.getErrorStream();
                if (stream == null) {
                    stream = connection.getInputStream();
                }
                String responseFromExternalAPI;
                try (Scanner scanner = new Scanner(stream)) {
                    scanner.useDelimiter("\\Z");
                    responseFromExternalAPI = scanner.next();
                }
                String errorMessageFromAPI = "The Error message received from the Labor data API is:" + responseFromExternalAPI;
                if (responseFromExternalAPI.contains("<html>")) {
                    responseFromExternalAPI = "{ \"errorDetail\": [{ \"message\": \"" + responseFromExternalAPI + "\"}]}";
                }
                logger.error(errorMessageFromAPI);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        errorMessageFromAPI, logs);
                try {
                    JsonNode responseJson = JsonHelper.stringToJSON(responseFromExternalAPI);
                    ArrayNode errorDetail = (ArrayNode) responseJson.get("errorDetail");
                    if (errorDetail != null) {
                        addErrorMessageInLog(errorDetail, "Couldn't connect to External API: ", agentInfo, logId, logs);
                    }
                } catch (Exception ex){
                    logger.error(ex);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Couldn't connect to External API: Exception: " + ex.getMessage()  , logs);
                }
            }
            connection.disconnect();
            if (isFoundProperResopnseFromAPI) {
                List<UserIdAndClockoutTimeDTO> userIdAndClockoutListFromAPI = getUserIdAndClockOutListingFromApiResponse(responseDocument, hostDate);
                List<UserIdAndClockoutTimeDTO> userIdAndClockoutTimeDTOList = getUserIdAndClockoutTimeList(userIdAndClockoutListFromAPI, agentInfo.getBusinessUnit());

                clockOutRecordsFromTipQA(userIdAndClockoutTimeDTOList, businessUnitObj, agentInfo, logId, logs);

                //Send data to External API
                ExternalClockSendDataToApiFromCronRequestDTO sendDataToApiRequestDTO = new ExternalClockSendDataToApiFromCronRequestDTO(true,
                        agentInfo, logId);
                shopFloorService.sendDataToExternalAPI(new ArrayList<>(), sendDataToApiRequestDTO, logs);
            }
            this.clockOutUsersClockInBeforeThreshold(agentInfo, businessUnitObj);
        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }

        return response;
    }

    public void clockOutUsersClockInBeforeThreshold(AgentInfoDTO agentInfo, GBusinessUnit businessUnitObj) throws Exception {
        int autoCleanupThreshold = 24;
        if (!isNull(agentInfo.getAgentOptions()) && agentInfo.getAgentOptions().getLaborDataSyncOptions().autoCleanupThreshold != null) {
            autoCleanupThreshold = agentInfo.getAgentOptions().getLaborDataSyncOptions().autoCleanupThreshold.intValue();
        }
        Date tresholdDate = dateUtils.addOrSubtractMinutes(dateUtils.getCurrentUTCDate(), autoCleanupThreshold * -60);
        List<SfeClock> sfeClockList = sfeClockDAO.getCurrentSfeClockInRecords();
        for (SfeClock sfeClock: sfeClockList) {
            if (tresholdDate.after(sfeClock.getClockInOutTime())) {
                SfeClock newSfeClock = new SfeClock();
                BeanUtils.copyProperties(sfeClock, newSfeClock);
                newSfeClock.setSfeClockPk(0);
                newSfeClock.setClockSn(0);
                newSfeClock.setTransactType("O");
                newSfeClock.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                newSfeClock.setClockInOutTime(dateUtils.getCurrentUTCDate());
                sfeClockDAO.saveSfeClockRecord(newSfeClock);
            }
        }
        // Also add inactive external clock record
        List<ExternalClockData> externalClockDataList = sfeClockDAO.getCurrentClockedInExternalClockDataForLaborDataCron();
        for (ExternalClockData externalClockData : externalClockDataList) {
            if (tresholdDate.after(externalClockData.getClockInOutTime())) {
                ExternalClockData externalClockDataToSave = shopFloorService.prepareClockoutExternalClockDataToSave(externalClockData,
                        businessUnitObj, true);
                externalClockDataToSave.setClockInOutTime(dateUtils.getCurrentUTCDate());
                //Added to clock out the pair in record (according to design the pair records should match
                externalClockData.setClockedOut("T");
                externalClockData.setrStatus("I");
                sfeClockDAO.saveOrUpdate(externalClockData);
                sfeClockDAO.saveOrUpdate(externalClockDataToSave);
            }
        }



    }

    public List<UserIdAndClockoutTimeDTO> getUserIdAndClockOutListingFromApiResponse(Document responseDocument,  GHostTableDates hostDate) throws ParseException {
        List<UserIdAndClockoutTimeDTO> userIdAndClockoutListFromAPI = new ArrayList<>();
        Elements dataElementsHead =  responseDocument.getElementsByClass("data").get(0).getElementsByTag("tbody");
       List<Date>clockOutDate = new ArrayList<>();
        if(!dataElementsHead.isEmpty()) {
            Elements dataElements = dataElementsHead.get(0).getElementsByTag("tr");

            for(int dataElementIndex = 0; dataElementIndex < dataElements.size(); dataElementIndex++) {
                Element rowElement = dataElements.get(dataElementIndex);
                Elements columnElements = rowElement.getElementsByTag("td");
                if(columnElements != null && !columnElements.isEmpty()) {
                    String userId = columnElements.get(0).ownText();
                    Date clockOutTime = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.0").parse(columnElements.get(3).ownText());
                    clockOutDate.add(clockOutTime);
                    UserIdAndClockoutTimeDTO userIdAndClockOutTimeDto = new UserIdAndClockoutTimeDTO(userId, clockOutTime);
                    userIdAndClockoutListFromAPI.add(userIdAndClockOutTimeDto);
                }
            }
        }
        Date maximumDate = dateUtils.getGreatestDate(clockOutDate);
        if(maximumDate == null){
            maximumDate = dateUtils.getDateForMissingGHostTableDate();
        }
        try {
            interfaceDAO.setAgentHostTableDate(hostDate, maximumDate, hostDate.getDateModified(), null);
        } catch (SQLException ex) {
            ex.printStackTrace();
        }
        return userIdAndClockoutListFromAPI;
    }



    public ExternalApiConnectionResponseDTO getResponseCodeFromExternalAPI(AgentInfoDTO agentInfo, GBusinessUnit buObject,  GHostTableDates hostDate) throws Exception {
        ExternalApiConnectionResponseDTO connectionResponseDTO = new ExternalApiConnectionResponseDTO();
        String cronApiUrlExtension = getLabourSyncCronApiUrlExtension(agentInfo,  hostDate);
        HttpURLConnection con = getHttpConnectionForLabourSyncApiCall(buObject, cronApiUrlExtension);
        connectionResponseDTO.setResponseCode(con.getResponseCode());
        connectionResponseDTO.setConnection(con);
        return connectionResponseDTO;
    }

    private HttpURLConnection getHttpConnectionForLabourSyncApiCall(GBusinessUnit buObject, String urlExtension) throws IOException {
        URL url = new URL( buObject.getgBusinessUnitExt().getSftApiBaseUrl() + urlExtension);
        HttpURLConnection con = (HttpURLConnection)url.openConnection();
        con.setRequestMethod("GET");
        con.setDoOutput(true);
        con.setDoInput(true);

        con.setRequestProperty("Content-Type", "application/json");
        con.setRequestProperty("Transfer-Encoding", "chunked");
        con.setRequestProperty("Accept", "application/xml");
        con.setRequestProperty("Authorization", utilService.getBasicAuthenticationHeader(buObject.getgBusinessUnitExt().getSftUsername(), buObject.getgBusinessUnitExt().getSftPassword()));
        return con;
    }

    private String getLabourSyncCronApiUrlExtension(AgentInfoDTO agentInfoDTO, GHostTableDates hostDate) {
        SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd%20HH:mm:ss");
        String date = df.format(hostDate.getDateModified());
        String cronApiUrlExtenstion = PropertyUtil.getSystemPropertiesValue("LABOUR_SYNC_CRON_API_EXTENSION");
        cronApiUrlExtenstion = cronApiUrlExtenstion.replace("*reportName*", PropertyUtil.getSystemPropertiesValue("LABOUR_SYNC_CRON_REPORT_NAME"));
        cronApiUrlExtenstion = cronApiUrlExtenstion.replace("*adhocField1*", date);
        return cronApiUrlExtenstion;
    }

    private String getDateForLabourSyncApiParams(AgentInfoDTO agentInfo) {
        SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd%20HH:mm:ss");
        String date = df.format(dateUtils.getDateForMissingGHostTableDate()); //default 1970-01-01
        if (agentInfo.getLastRunTime() != null) {
            date = df.format(agentInfo.getLastRunTime());
        }
        return date;
    }


    private void addErrorMessageInLog(ArrayNode errorDetail, String prefixMessage, AgentInfoDTO agentInfo,
                                      long logId, List<AgentLogDTO> logs) {
        String errorMsg = "";
        if (errorDetail != null) {
            for (JsonNode error : errorDetail) {
                errorMsg += error.get("message") + "\n";
            }
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    prefixMessage + errorMsg, logs);
        }
    }

    private List<UserIdAndClockoutTimeDTO> getUserIdAndClockoutTimeList(List<UserIdAndClockoutTimeDTO> userIdAndClockoutListFromAPI, String businessUnit) {
        List<UserIdAndClockoutTimeDTO> userIdAndClockoutTimeDTOList = new ArrayList<>();
        for (UserIdAndClockoutTimeDTO userClockoutDTO : userIdAndClockoutListFromAPI) {
            List<String> loginIdsOfPersonnelId = acIdsDAO.getLoginIdsAssociatedToPersonnelId(userClockoutDTO.getUserId(), businessUnit);
            for (String loginId : loginIdsOfPersonnelId) {
                UserIdAndClockoutTimeDTO userClock = new UserIdAndClockoutTimeDTO();
                userClock.setUserId(loginId);
                userClock.setClockOutTime(userClockoutDTO.getClockOutTime());
                userIdAndClockoutTimeDTOList.add(userClock);
            }
        }
        return userIdAndClockoutTimeDTOList;
    }

    private SfeClock prepareClockoutSfeClockDataToSave(SfeClock sfeClock, Date clockoutTime) {
        SfeClock sfeClockToSave = new SfeClock();
        String[] excluded = {"sfeClockPk"};
        copyProperties(sfeClock, sfeClockToSave, excluded);
        sfeClockToSave.setClockSn(0);
        sfeClockToSave.setTransactType("O");
        sfeClockToSave.setClockInOutTime(clockoutTime);
        sfeClockToSave.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        return sfeClockToSave;
    }

    public void clockOutRecordsFromTipQA(List<UserIdAndClockoutTimeDTO> userIdAndClockoutTimeDTOList,
                                         GBusinessUnit businessUnitObj, AgentInfoDTO agentInfo,
                                         long logId, List<AgentLogDTO> logs) throws Exception {
        for (UserIdAndClockoutTimeDTO userClockoutDTO : userIdAndClockoutTimeDTOList) {
            clockOutFromSfeClock(userClockoutDTO, agentInfo, logId, logs);
            clockOutFromExternalClockData(userClockoutDTO, businessUnitObj, agentInfo, logId, logs);
        }
    }

    public void clockOutFromSfeClock(UserIdAndClockoutTimeDTO userClockoutDTO, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        List<SfeClock> sfeClockList = sfeClockDAO.getClockedInRecordsForClockedOutUser(userClockoutDTO.getUserId(),
                userClockoutDTO.getClockOutTime(), agentInfo.getBusinessUnit());

        for (SfeClock sfeClock : sfeClockList) {
            SfeClock sfeClockToSave = prepareClockoutSfeClockDataToSave(sfeClock, userClockoutDTO.getClockOutTime());
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Processing SFE Clock data" +
                            " LoginId: " + sfeClockToSave.getLoginid() +
                            " Work Order: " + sfeClockToSave.getWorkOrder() +
                            " Operation Code: " + sfeClockToSave.getOperationCode() +
                            " Step Order: " + sfeClockToSave.getStepOrder() +
                            " Sub Step Order: " + sfeClockToSave.getStepOrderSub(), logs);
            sfeClockDAO.saveSfeClockRecord(sfeClockToSave);
        }
    }

    public void clockOutFromExternalClockData(UserIdAndClockoutTimeDTO userClockoutDTO, GBusinessUnit businessUnitObj,
                                              AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        List<ExternalClockData> externalClockDataList = sfeClockDAO.getClockedInExternalClockDataForLaborDataCron(userClockoutDTO.getUserId(),
                agentInfo.getBusinessUnit(), userClockoutDTO.getClockOutTime());

        for (ExternalClockData externalClockData : externalClockDataList) {
            ExternalClockData externalClockDataToSave = shopFloorService.prepareClockoutExternalClockDataToSave(externalClockData,
                    businessUnitObj, true);
            externalClockDataToSave.setClockInOutTime(userClockoutDTO.getClockOutTime());
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Processing External Clock Data" +
                            " LoginId: " + externalClockData.getLoginid() +
                            " Work Order: " + externalClockData.getWorkOrder() +
                            " Operation Code: " + externalClockData.getOperationCode() +
                            " Step Order: " + externalClockData.getStepOrder() +
                            " Sub Step Order: " + externalClockData.getStepOrderSub(), logs);
            //Added to clock out the pair in record (according to design the pair records should match
            externalClockData.setClockedOut("T");
            externalClockData.setrStatus("I");
            sfeClockDAO.saveOrUpdate(externalClockData);
            sfeClockDAO.saveOrUpdate(externalClockDataToSave);
        }
    }
    public static void main(String[] args) throws Exception {
        FileReader fileR = new FileReader("C:\\TipGit\\server\\TipQABase\\TipQAServices\\src\\main\\resources\\input.html");

        try (BufferedReader bufferedReader = new BufferedReader(fileR)) {
            String readLine = null;
            StringBuilder responseFromExternalAPI = new StringBuilder();
            while ((readLine = bufferedReader.readLine()) != null) {
                responseFromExternalAPI.append(readLine.trim());
            }
            String stringResponse = responseFromExternalAPI.toString();
            Document responseDocument = Jsoup.parse(stringResponse);



            Elements errorElement = responseDocument.getElementsByClass("ERROR");
            if(errorElement != null && !errorElement.isEmpty()) {
                String errorMessageFromApi = errorElement.get(0).ownText();
                String errorMessage = "Response errors from External API: " + errorMessageFromApi;
                System.out.println("Error Message ius : " +errorMessage);

            } else {
                System.out.println("The Document is : "+responseDocument);
            }
        }
    }

    private void getCCLoginIdListFromGLocationCode(String locationCode, List<String> buList, GtType gtType, List<String> ccLoginIdList) {
        GLocationCodes gLocationCodes = gLocationCodeDAO.getLocationCode(locationCode, buList);
        if (gLocationCodes != null) {
            if (!StringHelper.isNullorEmpty(gLocationCodes.getPrimaryLocationContact()) && "T".equalsIgnoreCase(gtType.getCcPrimaryLocationContact())) {
                ccLoginIdList.add(gLocationCodes.getPrimaryLocationContact());
            }
            if (!StringHelper.isNullorEmpty(gLocationCodes.getSecondaryLocationContact()) && "T".equalsIgnoreCase(gtType.getCcSecondaryLocationContact())) {
                ccLoginIdList.add(gLocationCodes.getSecondaryLocationContact());
            }
            if (!StringHelper.isNullorEmpty(gLocationCodes.getAlternateLocationContact()) && "T".equalsIgnoreCase(gtType.getCcAlternateLocationContact())) {
                ccLoginIdList.add(gLocationCodes.getAlternateLocationContact());
            }
        }
    }

    private EmailResponseDTO mockingEmailSent() {
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSupervisorNotFound(true);
        emailResponse.setSentSuccess(true); // mocking
        return emailResponse;
    }
}
