// LINT_TAG 18DF4ACED7F9E631FBB030EEEFC958250516B507E4B40EB7AAECA31B81AEBD77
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
@Service(value = "ProcessTipQaAgentSchedule")
public class ProcessTipQaAgentSchedule {
    
    //private final static Logger logger = LogManager.getLogger(ProcessTipQaAgentSchedule.class);

    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;

    public static Map<String, Future<Boolean>> futuresToTipQa = new HashMap<>();


    /** @TODO uncomment to activate scheduling /*
//    @Autowired
//    public ProcessTipQaAgentSchedule(InterfaceToTipQaService interfaceToTipQaService, InterfaceDAO interfaceDAO) {
//
//        /**@TODO get this information from interfaceDAO */
//        AgentProcessRequestDTO localRequest = new AgentProcessRequestDTO("PRD", "ORACLE", "Commodity"); 
//        
//        AgentInfoDTO localAgentInfo = null;
//        try {
//            if (!Objects.isNull(localRequest)) {
//                localAgentInfo = interfaceDAO.getAgentInfo(localRequest.getBusinessUnit(), 
//                    localRequest.getMrpType(), localRequest.getAgentType());
//            }
//        }
//        catch (SQLException ex) {
//            logger.error(ProcessTipQaAgentSchedule.class.getName() + ": " + ex);
//        }
//        catch (IOException ex) {
//            logger.error(ProcessTipQaAgentSchedule.class.getName() + ": " + ex);
//        }
//
//        if (!Objects.isNull(localAgentInfo) && "Active".equals(localAgentInfo.getAgentStatus())) {
//            ScheduledExecutorService scheduler = scheduledTaskExecutorService.getInstance();
//            ProcessTipQaAgentThreadSchedule processAgent = new ProcessTipQaAgentThreadSchedule(interfaceToTipQaService, localAgentInfo, localRequest);
//
//            String agentKey = localRequest.getBusinessUnit() + localRequest.getMrpType() + localRequest.getAgentType();
//
//            String sInterval = (StringHelper.isNullorEmpty(localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval) ? "1" : localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval);
//            int scheduleInterval = Integer.parseInt(sInterval);
//            String sType = (StringHelper.isNullorEmpty(localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType) ? "Minutes" : localAgentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType);
//            TimeUnit scheduleType = AgentUtil.convertScheduleType(sType);
//
//            //int scheduleInterval = 5;
//            //TimeUnit scheduleType = TimeUnit.MILLISECONDS;
//            if (!Objects.isNull(scheduler)) {
//                if (!futuresToTipQa.containsKey(agentKey)) {
//                    futuresToTipQa.putIfAbsent(agentKey, (Future<Boolean>) scheduler.scheduleWithFixedDelay(processAgent, 0, scheduleInterval, scheduleType));
//                }
//            }
//        }
//    }

}
