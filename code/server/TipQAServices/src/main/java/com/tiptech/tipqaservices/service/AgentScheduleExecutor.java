// LINT_TAG 3B29C988B51D1DE5FFA38AC68A0E31410D8F78CE79A5C77C1AFCBBB6FF27AF34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.AgentScheduleDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.util.AgentUtil;
import org.apache.logging.log4j.util.Strings;
import java.net.InetAddress;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.concurrent.Future;

/**
 * @author mob
 * @author touhid
 */
@Service(value = "AgentScheduleExecutor")
public class AgentScheduleExecutor implements Runnable {
    private final static Logger logger = LogManager.getLogger(AgentScheduleExecutor.class);

    @Autowired
    private InterfaceOracleToTipQaService interfaceOracleToTipQaService;

    @Autowired
    private InterfaceTipQaToOracleService interfaceTipQaToOracleService;

    @Autowired
    private InterfaceDeltekToTipQaService interfaceDeltekToTipQaService;
    
    @Autowired
    private InterfaceCronsService interfaceCronsService;
    
    @Autowired
    private InterfaceReportsService interfaceReportsService;

    private final InterfaceDAO interfaceDAO;

    private static Map<String, Future<?>> threadMap = new HashMap<>();

    @Autowired
    public AgentScheduleExecutor(
            InterfaceDAO interfaceDAO
    ) {
        this.interfaceDAO = interfaceDAO;
    }

    @Override
    @Scheduled(fixedDelay = 60000)
    public void run() {
        String serverName;
        List<AgentInfoDTO> agents = null;
        ScheduledExecutorService scheduler = ScheduledTaskExecutorService.getInstance();

        if (Objects.isNull(scheduler)) {
            return;
        }

        try {
            serverName = InetAddress.getLocalHost().getHostName();

            if (!StringHelper.isNullorEmpty(serverName)) {
                agents = interfaceDAO.getAgentsInfoByServer(
                        null,
                        serverName,
                        null
                );
            }

        } catch (Exception e) {
            logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e));
            return;
        }

        if (Objects.isNull(agents) || agents.isEmpty()) {
            return;
        }
        

        for (AgentInfoDTO agent : agents) {    
            try {      
                String scheduleType = AgentUtil.getScheduleType (agent);
                String scheduleInterval = AgentUtil.getScheduleInterval (agent);
                AgentProcessRequestDTO c = new AgentProcessRequestDTO(
                        agent.getBusinessUnit(),
                        agent.getMrpType(),
                        agent.getAgentType()
                );
                String k = c.getKey();

                boolean shouldSkipProcessing = (EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(agent.getAgentStatus()))
                        || (Strings.isBlank(scheduleType) || Strings.isBlank(scheduleInterval))
                        || (agent.getNextStartTime() == null);

                if (shouldSkipProcessing) {
                    if (threadMap.containsKey(k)) {
                        threadMap.get(k).cancel(true);
                        threadMap.remove(k);
                    }
                    continue;
                }

                if (!EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(agent.getAgentStatus())){
                    continue;
                }

                AgentETLScheduler processAgent = null;

                if (EnumTypes.MRP_TYPE.ORACLE.getValue().equals(agent.getMrpType())
                        && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue())) {
                    processAgent = new AgentETLScheduler(interfaceOracleToTipQaService, agent, c);
                } else if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agent.getMrpType())
                        && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue())) {
                    processAgent = new AgentETLScheduler(interfaceDeltekToTipQaService, agent, c);
                } else if (EnumTypes.MRP_TYPE.ORACLE.getValue().equals(agent.getMrpType())
                        && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOORACLE.getValue())) {
                    processAgent = new AgentETLScheduler(interfaceTipQaToOracleService, agent, c);
                } else if(EnumTypes.MRP_TYPE.CRONS.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceCronsService, agent, c);
                } else if (EnumTypes.MRP_TYPE.REPORTS.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceReportsService, agent, c);
                } else {
                    continue;
                }

                AgentScheduleDTO scheduleInfo = AgentUtil.calculateSchedule(
                        agent.getNextStartTime().getTime(),
                        scheduleType,
                        scheduleInterval
                );


                if (threadMap.containsKey(k)) {
                    ScheduledFuture task = (ScheduledFuture) threadMap.get(k);
                    long maxDelayAllowedInSeconds = 60L * 5L;

                    if (Math.abs(scheduleInfo.getLapse() - task.getDelay(scheduleInfo.getUnit())) > maxDelayAllowedInSeconds) {
                        threadMap.get(k).cancel(true);
                        threadMap.remove(k);
                    } else {
                        continue;
                    }
                }

                if (scheduleInfo.getLapse() <= 0L) { 
                   Date nextStartTime = null;
                   nextStartTime = AgentUtil.calculateNextRunTime(null, scheduleType, scheduleInterval);
                   interfaceDAO.updateAgentStatusForAgent(agent.getAgentStatusPk(), agent.getAgentStatus(), nextStartTime);
                   scheduleInfo = AgentUtil.calculateSchedule(
                        agent.getNextStartTime().getTime(),
                        scheduleType,
                        scheduleInterval
                    );
                }
                threadMap.putIfAbsent(k,
                        scheduler.scheduleWithFixedDelay(
                                processAgent,
                                scheduleInfo.getLapse(),
                                scheduleInfo.getDelay(),
                                scheduleInfo.getUnit()));
            
                } catch (Exception e) {
                    logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e));
                } 
        }

    }
}
