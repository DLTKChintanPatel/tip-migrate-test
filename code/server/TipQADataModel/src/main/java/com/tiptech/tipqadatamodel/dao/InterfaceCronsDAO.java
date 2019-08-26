// LINT_TAG 246F974E8B9AD9D9D43BF29FB899BB633CBD2AB8186A7ADB39066987726B1BD0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;


@Repository(value = "InterfaceCronsDAO")
@Transactional
public class InterfaceCronsDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceCronsDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public void addInitializationLog(String agentName, long logId, AgentInfoDTO agentInfo) throws Exception {
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started " + agentName);
    }

    public void pushExceptionLog(List<AgentLogDTO> logs, long logId, String agentName, Exception e) {
        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceCronsDAO.processAgent" + agentName + " Exception: " + e.getMessage(), logs);
    }

    public Boolean processAgentRiRoutings(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        Boolean response = false;
        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RI_ROUTINGS");
        lastRan = hostDateObj.getDateModified();

        Date hostRecordDate = null;
        Date currentDate = null;

        Session session = sessionFactory.getCurrentSession();

        if (!session.isConnected()) {
            hostRecordDate = currentDate;
            lastRan = hostRecordDate;
            currentDate = lastRan;
            return false;
        }

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        if ("F".equals(businessUnit.getActivateOutboundPoRouting())) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Create Outbound Purchase Detail Routing Records not enabled in AC\\Admin\\Product Setup\\Business Unit", logs);
            return false;
        }


        evaluatePoDetailsForRoutingCron();

        return response;
    }

    private void evaluatePoDetailsForRoutingCron() {

    }

}
