// LINT_TAG 70D11DE076649D0911155718A4F3F7091E83783FB94D67027CD0B1EBA4173BF5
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
import com.tiptech.tipqadatamodel.dto.AgentScheduleDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.util.AgentUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.InetAddress;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;

/**
 * @author mob
 * @author touhid
 */
@Service(value = "AgentScheduleExecutor")
public class AgentScheduleExecutor implements Runnable {
    private final static Logger logger = LogManager.getLogger(AgentScheduleExecutor.class);

    private final InterfaceOracleToTipQaService interfaceOracleToTipQaService;
    private final InterfaceDAO interfaceDAO;

    private Map<String, Future<?>> threadMap = new HashMap<>();

    @Autowired
    public AgentScheduleExecutor(
            InterfaceOracleToTipQaService interfaceOracleToTipQaService,
            InterfaceDAO interfaceDAO
    ) {
        this.interfaceOracleToTipQaService = interfaceOracleToTipQaService;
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
                        EnumTypes.MRP_TYPE.ORACLE,
                        serverName
                );
            }

        } catch (IOException | SQLException e) {
            logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e));
            return;
        }

        if (Objects.isNull(agents) || agents.isEmpty()) {
            return;
        }

        for (AgentInfoDTO agent : agents) {
            InterfaceAgentOptions agentOptions;
            agentOptions = agent.getAgentOptions().interfaceAgentOptions;


            AgentProcessRequestDTO c = new AgentProcessRequestDTO(
                    agent.getBusinessUnit(),
                    agent.getMrpType(),
                    agent.getAgentType()
            );

            String k = c.getKey();

            AgentETLScheduler processAgent = new AgentETLScheduler(interfaceOracleToTipQaService, agent, c);

            boolean shouldSkipProcessing = (EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(agent.getAgentStatus()))
                    || (Strings.isBlank(agentOptions.scheduleType) || Strings.isBlank(agentOptions.scheduleInterval)) || (agent.getNextStartTime() == null);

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

            try {
                AgentScheduleDTO scheduleInfo = AgentUtil.calculateSchedule(
                        agent.getNextStartTime().getTime(),
                        agentOptions.scheduleType,
                        agentOptions.scheduleInterval
                );


                if (threadMap.containsKey(k)) {
                    ScheduledFuture task = (ScheduledFuture) threadMap.get(k);
                    //todo remove logging
                    logger.debug("muntasir logging: " + task.getDelay(scheduleInfo.getUnit()));
                    logger.debug("muntasir logging: " + scheduleInfo.getDelay());
                    long maxDelayAllowedInSeconds = 60L * 5L;

                    if (Math.abs(scheduleInfo.getLapse() - task.getDelay(scheduleInfo.getUnit())) > maxDelayAllowedInSeconds) {
                        threadMap.get(k).cancel(true);
                        threadMap.remove(k);
                    } else {
                        continue;
                    }
                }

                if (scheduleInfo.getLapse() <= 0L) {
                    continue;
                }


                threadMap.putIfAbsent(k,
                        scheduler.scheduleWithFixedDelay(
                                processAgent,
                                scheduleInfo.getLapse(),
                                scheduleInfo.getDelay(),
                                scheduleInfo.getUnit()));
            } catch (Exception e) {
                logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e));
                return;
            }
        }
    }
}
