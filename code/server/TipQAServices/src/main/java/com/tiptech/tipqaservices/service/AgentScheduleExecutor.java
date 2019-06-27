// LINT_TAG F88BEBFBC76C64D0174DD37270D3CBC7EA55259E87A335DEB4F1F7209EE12956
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
    // private List<AgentInfoDTO> agents = null;

    // TODO reconsider static hash map usage for concurrent write
    private Map<String, Future<?>> threadMap = new HashMap<>();
    // private Map<String, InterfaceAgentOptions> agentsMap = new HashMap<>();

    //private ScheduledExecutorService executorService = null;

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

        // pre
        try {
            // initialize serverName throws UnknownHostException : IOException
            serverName = InetAddress.getLocalHost().getHostName();

            if (!StringHelper.isNullorEmpty(serverName)) {
                // initialize localAgentsInfo throws SQLException, IOException
                agents = interfaceDAO.getAgentsInfoByServer(
                        EnumTypes.MRP_TYPE.ORACLE,
                        serverName
                );
            }

        } catch (IOException | SQLException e) {
            logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e));
            // TODO check if exception is needed
            return;
        }

        // pre
        if (Objects.isNull(agents) || agents.isEmpty()) {
            // TODO check if exception is needed
            return;
        }

        /*
        agents = agents.stream()
                .filter(a -> !Objects.isNull(a) && "Active".equals(a.getAgentStatus()))
                .collect(Collectors.toList());

        this.agents = agents;
        this.executorService = Executors.newScheduledThreadPool(agents.size());
        */
        for (AgentInfoDTO agent : agents) {
            // dto
            AgentProcessRequestDTO c = new AgentProcessRequestDTO(
                    agent.getBusinessUnit(),
                    agent.getMrpType(),
                    agent.getAgentType()
            );

            // agent key
            String k = c.getKey();

            // populate agent
            InterfaceAgentOptions agentOptions;
            // if (!this.agentsMap.containsKey(k)) {
            agentOptions = agent.getAgentOptions().interfaceAgentOptions;
            /*
                this.agentsMap.put(k, agentOptions);
            } else {
                agentOptions = this.agentsMap.get(k);
            }
            */

            AgentETLScheduler processAgent = new AgentETLScheduler(interfaceOracleToTipQaService, agent, c);

            // TODO move to separate utility function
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
                    // terminate running schedule and stop running process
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
                logger.error(e);
                return;
            }
        }
    }
}
