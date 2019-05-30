// LINT_TAG A77CC72FE60DD4A398005149D76AF040A3FB9D05BB5AB0B28BF83D652690EC7D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "ProcessAgentService")
public class ProcessAgentService {
    
    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;
    
    @Autowired
    InterfaceDAO interfaceDAO;
    
    @Autowired
    private InterfaceOracleToTipQaService interfaceOracleToTipQaService;
    
    Map<String, Future<Boolean>> futures = new HashMap<>();

    //Callable - run once
    public Boolean processAgentRunOnce(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws InterruptedException, ExecutionException{

        ScheduledExecutorService scheduler = scheduledTaskExecutorService.getInstance();
        ProcessAgentThreadRunOnce processAgent = new ProcessAgentThreadRunOnce(agentProcessRequest, agentInfo, interfaceOracleToTipQaService);
        String agentId = agentProcessRequest.getBusinessUnit() + agentProcessRequest.getMrpType() + agentProcessRequest.getAgentType();
        
        if (!Objects.isNull(scheduler)) {
            futures.putIfAbsent(agentId, (Future<Boolean>) scheduler.schedule(processAgent, 0, TimeUnit.MILLISECONDS));
        }
        /** Schedule a run-once task with a delay */
        //String sInterval = (StringHelper.isNullorEmpty(agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval) ? "1" : agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval);
        //int scheduleInterval = Integer.parseInt(sInterval);
        //String sType = (StringHelper.isNullorEmpty(agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType) ? "Minutes" : agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType);
        //TimeUnit scheduleType = this.convertScheduleType(sType);
        //futures.putIfAbsent(agentId, (Future<Boolean>) scheduler.schedule(processAgent, scheduleInterval, scheduleType));

        
        //Future<Boolean> future = executor.schedule(processAgentCallable, 0, TimeUnit.MILLISECONDS);
        
        return futures.get(agentId).get();
    }
    
    //Runnable - run in a scheduler with fixed delay between each run
    public void processAgentSchedule(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws InterruptedException, ExecutionException{

//        ScheduledExecutorService scheduler = scheduledTaskExecutorService.getInstance();
//        ProcessAgentThreadSchedule processAgent = new ProcessAgentThreadSchedule(agentProcessRequest, agentInfo, interfaceOracleToTipQaService, interfaceDAO);
//        String agentId = agentProcessRequest.getBusinessUnit() + agentProcessRequest.getMrpType() + agentProcessRequest.getAgentType();
//        
//        String sInterval = (StringHelper.isNullorEmpty(agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval) ? "1" : agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleInterval);
//        int scheduleInterval = Integer.parseInt(sInterval);
//        String sType = (StringHelper.isNullorEmpty(agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType) ? "Minutes" : agentInfo.getInterfaceOptions().oracleToQAOptions.scheduleType);
//        TimeUnit scheduleType = this.convertScheduleType(sType);
//
//        futures.putIfAbsent(agentId, (Future<Boolean>) scheduler.scheduleWithFixedDelay(processAgent, 0, scheduleInterval, scheduleType));
    }
    
}
