// LINT_TAG AC28303AAE4351B485EA536FD371392B9F97547D2311F3075617CDEEEF22A2B6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceCronsDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;


@Service(value = "InterfaceCronsService")
@Scope("singleton")
public class InterfaceCronsService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceCronsService.class);

    @Autowired
    private InterfaceCronsDAO interfaceCronsDAO;

    @Autowired
    private AgentLog agentLog;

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
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Item Master");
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
            interfaceCronsDAO.pushExceptionLog(logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Auto Sampling");
        }

        return response;
    }
}
