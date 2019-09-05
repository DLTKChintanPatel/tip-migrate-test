// LINT_TAG A826C6643096A1F1CCBBEF4914569290F40D41E4AD3B80BB1C437BCEDC2611A7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceReportsDAO;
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


@Service(value = "InterfaceReportsService")
@Scope("singleton")
public class InterfaceReportsService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceCronsService.class);

    @Autowired
    private InterfaceReportsDAO interfaceReportsDAO;

    @Autowired
    private AgentLog agentLog;

    @Override
    Boolean processAgentRiWarning(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "RiWarning";

        try {
            interfaceReportsDAO.addInitializationLog(agentName, logId, agentInfo);

            response = interfaceReportsDAO.processAgentRiWarning(agentInfo, logId, logs, agentName);

        } catch (Exception e) {
            interfaceReportsDAO.pushExceptionLog(logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed RI Warning");
        }

        return response;
    }
}
