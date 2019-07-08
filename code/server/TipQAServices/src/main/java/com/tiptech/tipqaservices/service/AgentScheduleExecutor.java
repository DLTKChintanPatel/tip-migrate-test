// LINT_TAG 5E1E7669AB12C4C65F64392A900DE7B477709CD8B5AF3FC66E1B0A5CF955168B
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
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.InetAddress;
import java.sql.SQLException;
import java.text.ParseException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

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
    // TODO uncomment after review
    // @Scheduled(fixedDelay = 60000)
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

            if (!EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(agent.getAgentStatus())){
                continue;
            }

            AgentProcessRequestDTO c = new AgentProcessRequestDTO(
                    agent.getBusinessUnit(),
                    agent.getMrpType(),
                    agent.getAgentType()
            );

            String k = c.getKey();

            AgentETLScheduler processAgent = new AgentETLScheduler(interfaceOracleToTipQaService, agent, c);

            if (Strings.isBlank(agentOptions.scheduleType) || Strings.isBlank(agentOptions.scheduleInterval)) {
                if (!threadMap.containsKey(k)) {
                    continue;
                }
                threadMap.get(k).cancel(true);
                threadMap.remove(k);
            }

            try {
                AgentScheduleDTO scheduleInfo = AgentUtil.calculateSchedule(
                        agent.getNextStartTime().getTime(),
                        agentOptions.scheduleType,
                        agentOptions.scheduleInterval
                );


                if (scheduleInfo.getLapse() <= 0L) {
                    continue;
                }

                if (threadMap.containsKey(k)) {
                    threadMap.get(k).cancel(true);
                    threadMap.remove(k);
                }

                threadMap.putIfAbsent(k,
                        scheduler.scheduleWithFixedDelay(
                                processAgent,
                                scheduleInfo.getLapse(),
                                scheduleInfo.getDelay(),
                                TimeUnit.MINUTES));
            } catch (ParseException e) {
                logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e));
                return;
            }
        }
    }
}
