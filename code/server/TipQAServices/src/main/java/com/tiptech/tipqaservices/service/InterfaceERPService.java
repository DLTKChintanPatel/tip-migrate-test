// LINT_TAG DDDCFD8F54A1819075BFB9D611F002F34E1A8B126779FB37FF6427D604DAB691
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author muntasir
 */
@Service(value = "InterfaceERPService")
@Scope("singleton")
public class InterfaceERPService extends BaseBackgroundService {

    @Autowired
    InterfaceDAO interfaceDAO;

    @Autowired
    InterfaceToTipQaService interfaceToTipQaService;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    AgentStatusDAO agentStatusDAO;

    final static Logger logger = LogManager.getLogger(InterfaceERPService.class);

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {

        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(),
                request.getMrpType(), request.getAgentType());

        // 3 time while loop, how to determine connection is not available, and how to reconnect
        int reConnectTry = 0;
        boolean canOpen = false;
        while (reConnectTry < 3) {
            SessionFactory sessionFactory = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            canOpen = canConnectionOpen(sessionFactory, agentInfo);
            if(canOpen) {
                break;
            }
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not Connect to host database. Trying To Reconnect");
            Thread.sleep(5000);
            reConnectTry++;
        }
        if(!canOpen) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Cant not Connect to host database. Tried 3 times");
            return  false;
        }

        if ((EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(agentInfo.getAgentStatus()))) {
            GAgentStatus status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue());
            agentStatusDAO.update(status);
            response = processAgent(request, agentInfo);

            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue());
            agentStatusDAO.update(status);
        }

        return response;
    }

    private Boolean canConnectionOpen(SessionFactory sessionFactory, AgentInfoDTO agentInfo) {
        Session session = sessionFactory.openSession();

        String queryString = "";


        //todo get db type from database
        if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())) {
            queryString = "SELECT 1 FROM dual";
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue())) {
            queryString = "SELECT GETDATE()";
        }

        SQLQuery query = session.createSQLQuery(queryString);
        boolean response = true;
        try {
            query.uniqueResult();
        } catch (Exception e) {
            String errorMessage = e.getMessage();
            if (errorMessage.contains("org.hibernate.exception.JDBCConnectionException")) {
                response = false;
            }
        }
        session.close();
        return response;
    }
    
}
