// LINT_TAG 8C89BF236C63591A5C686C09D0B238FEE6F6690822B281F78C897B0A614D236A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.IOException;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "ProcessHostAgentSchedule")
public class ProcessHostAgentSchedule {
    
    private final static Logger logger = LogManager.getLogger(ProcessHostAgentSchedule.class);

    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;
    
    //@Autowired
    //BackgroundServiceIntfc backgroundServiceIntfc;
    
    public static Map<String, Future<Boolean>> futuresToStaging = new HashMap<>();
    public static Map<String, InterfaceAgentOptions> agents = new HashMap<>();

    /** comment the constructor code to inactivate scheduling */
    @Autowired
    public ProcessHostAgentSchedule(InterfaceOracleToTipQaService interfaceOracleToTipQaService, InterfaceDAO interfaceDAO) {
            
        String serverName = null;
        try {
            serverName = InetAddress.getLocalHost().getHostName();
        } catch (UnknownHostException ex) {
            logger.error(ProcessHostAgentSchedule.class.getName() + ": " + ex);
        }

        List<AgentInfoDTO> localAgentsInfo = new ArrayList();
        try {
            if (!StringHelper.isNullorEmpty(serverName)) {
                localAgentsInfo = interfaceDAO.getAgentsInfoByServer(EnumTypes.MRP_TYPE.ORACLE, serverName);
            }

        } catch (SQLException ex) {
            logger.error(ProcessHostAgentSchedule.class.getName() + ": " + ex);
        } catch (IOException ex) {
            logger.error(ProcessHostAgentSchedule.class.getName() + ": " + ex);
        }

        if (!Objects.isNull(localAgentsInfo) && !localAgentsInfo.isEmpty()) { 
            for (AgentInfoDTO agentInfo : localAgentsInfo) {
                if (!Objects.isNull(agentInfo) && "Active".equals(agentInfo.getAgentStatus())) {
                    AgentProcessRequestDTO agentRequest = new AgentProcessRequestDTO(agentInfo.getBusinessUnit(), agentInfo.getMrpType(), agentInfo.getAgentType()); 
                    String agentKey = agentRequest.getBusinessUnit() + agentRequest.getMrpType() + agentRequest.getAgentType();

                    if (!agents.containsKey(agentKey)) {
                        InterfaceAgentOptions agentOptions = agentInfo.getAgentOptions().interfaceAgentOptions;
                        agents.putIfAbsent(agentKey, agentOptions);
                        ScheduledExecutorService scheduler = scheduledTaskExecutorService.getInstance();
                        ProcessHostAgentThreadSchedule processAgent = new ProcessHostAgentThreadSchedule(interfaceOracleToTipQaService, agentInfo, agentRequest);
                        
                        
                        /** @TODO: Convert schedule interval / type
                            String sInterval = (StringHelper.isNullorEmpty(agentOptions.scheduleInterval) ? "1" : agentOptions.scheduleInterval);
                            int scheduleInterval = Integer.parseInt(sInterval);
                            String sType = (StringHelper.isNullorEmpty(agentOptions.scheduleType) ? "Minutes" : agentOptions.scheduleType);
                            TimeUnit scheduleType = AgentUtil.convertScheduleType(sType);
                         */
                        int scheduleInterval = 1;
                        TimeUnit scheduleType = TimeUnit.MINUTES;
                        
                        if (!Objects.isNull(scheduler) && !futuresToStaging.containsKey(agentKey)) {
                            futuresToStaging.putIfAbsent(agentKey, (Future<Boolean>) scheduler.scheduleWithFixedDelay(processAgent, 0, scheduleInterval, scheduleType));
                        }
                    }
                }
            }
        }
    }
            
    
}
