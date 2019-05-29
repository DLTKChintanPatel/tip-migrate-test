// LINT_TAG F546F50D646BC9846CFABCED83D1FBB857B3CA6FE1BD4A0CE5029BF4F3FE25F7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.Future;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "ProcessHostAgentSchedule")
public class ProcessHostAgentSchedule {
    
    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;
    
    //@Autowired
    //BackgroundServiceIntfc backgroundServiceIntfc;
    
    public static Map<String, Future<Boolean>> futuresToStaging = new HashMap<>();

    /** @TODO uncomment to activate scheduling /*
//    @Autowired
//    //public ProcessHostAgentSchedule(InterfaceDAO interfaceDAO) {
//    public ProcessHostAgentSchedule(InterfaceOracleToTipQaService interfaceOracleToTipQaService, InterfaceDAO interfaceDAO) {
//
//        if (!Objects.isNull(sessionFactoryORA)) {
//            /**@TODO get this information from interfaceDAO */
//            AgentProcessRequestDTO localRequest = new AgentProcessRequestDTO("PRD", "ORACLE", "Commodity"); 
//
//            AgentInfoDTO localAgentInfo = null;
//            try {
//                if (!Objects.isNull(localRequest)) {
//                    localAgentInfo = interfaceDAO.getAgentInfo(localRequest.getBusinessUnit(), 
//                        localRequest.getMrpType(), localRequest.getAgentType());
//                }
//            }
//            catch (SQLException ex) {
//                logger.error(ProcessHostAgentSchedule.class.getName() + ": " + ex);
//            }
//            catch (IOException ex) {
//                logger.error(ProcessHostAgentSchedule.class.getName() + ": " + ex);
//            }
//
//            if (!Objects.isNull(localAgentInfo) && "Active".equals(localAgentInfo.getAgentStatus())) {
//                ScheduledExecutorService scheduler = scheduledTaskExecutorService.getInstance();
//                ProcessHostAgentThreadSchedule processAgent = new ProcessHostAgentThreadSchedule(interfaceOracleToTipQaService, localAgentInfo, localRequest);
//
//                String agentKey = localRequest.getBusinessUnit() + localRequest.getMrpType() + localRequest.getAgentType();
//
//                String sInterval = (StringHelper.isNullorEmpty(localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval) ? "1" : localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval);
//                int scheduleInterval = Integer.parseInt(sInterval);
//                String sType = (StringHelper.isNullorEmpty(localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType) ? "Minutes" : localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType);
//                TimeUnit scheduleType = AgentUtil.convertScheduleType(sType);
//
//                if (!Objects.isNull(scheduler)) {
//                    if (!futuresToStaging.containsKey(agentKey)) {
//                        futuresToStaging.putIfAbsent(agentKey, (Future<Boolean>) scheduler.scheduleWithFixedDelay(processAgent, 0, scheduleInterval, scheduleType));
//                    }
//                }
//            }
//        }
//    }
            
    
}
