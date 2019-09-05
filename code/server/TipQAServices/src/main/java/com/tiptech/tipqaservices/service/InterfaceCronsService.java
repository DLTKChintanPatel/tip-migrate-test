// LINT_TAG 12A6572DD6CE82C1CF2B180E40E5DC09C8F89014BC4A641CEA989F8C73F004D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceCronsDAO;
import com.tiptech.tipqadatamodel.domain.AgentOptions;
import com.tiptech.tipqadatamodel.domain.TSRMonthlyResultOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;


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
        if ("trbPrevious".equals(tSrMonthlyResultOptions.monthBtns)) {
            req.setMonthType(EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.PREVIOUS);
            Calendar c = Calendar.getInstance();
            int month = c.get(Calendar.MONTH) == 0 ? 12 : c.get(Calendar.MONTH); //month is zero indexed
            int year = c.get(Calendar.MONTH) == 0 ? c.get(Calendar.YEAR) - 1 :  c.get(Calendar.YEAR);
            req.setRatingMonth(Integer.toString(month));
            req.setRatingYear(Integer.toString(year));
        }
        else if ("trbSpecific".equals(tSrMonthlyResultOptions.monthBtns)) {
            req.setMonthType(EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.SPECIFIC);
            req.setRatingMonth(tSrMonthlyResultOptions.MM);
            req.setRatingYear(tSrMonthlyResultOptions.YYYY);
        }
        else if ("trbRange".equals(tSrMonthlyResultOptions.monthBtns)) {
            req.setMonthType(EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.RANGE);
            req.setRatingMonth(tSrMonthlyResultOptions.dateGreater.substring(5, 7));
            req.setRatingYear(tSrMonthlyResultOptions.dateGreater.substring(0, 4));
            req.setRatingEndMonth(tSrMonthlyResultOptions.dateLess.substring(5, 7));
            req.setRatingEndYear(tSrMonthlyResultOptions.dateLess.substring(0, 4));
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
        try {
            interfaceCronsDAO.addInitializationLog(agentName, logId, agentInfo);
            if (req != null && req.validate()) {
                supplierPerformanceService.calculateSupplierRating(req);
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Supplier Performance Calculated.", logs);
                response = true;
            }
        } catch (Exception e) {
            interfaceCronsDAO.pushExceptionLog(logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed SR Monthly Result");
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
            interfaceCronsDAO.pushExceptionLog(logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed DPM Results");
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
            interfaceCronsDAO.pushExceptionLog(logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed PO Detail");
        }

        return response;
    }
}
