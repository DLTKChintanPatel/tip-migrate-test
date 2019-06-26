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
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.InetAddress;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import static java.lang.Integer.parseInt;
import static java.lang.Long.parseLong;

/**
 * @author mob
 * @author touhid
 */
@Service(value = "AgentScheduleExecutor")
public class AgentScheduleExecutor implements Runnable {

    private final static Logger logger = LogManager.getLogger(AgentScheduleExecutor.class);

    private final InterfaceOracleToTipQaService interfaceOracleToTipQaService;
    private final InterfaceDAO interfaceDAO;
//    private List<AgentInfoDTO> agents = null;

    // TODO reconsider static hash map usage for concurrent write
    private Map<String, Future<?>> threadMap = new HashMap<>();
//    private Map<String, InterfaceAgentOptions> agentsMap = new HashMap<>();

    private ScheduledExecutorService executorService = null;

    @Autowired
    public AgentScheduleExecutor(
            InterfaceOracleToTipQaService interfaceOracleToTipQaService,
            InterfaceDAO interfaceDAO,
            ScheduledTaskExecutorService scheduledTaskExecutorService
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
            logger.error(AgentScheduleExecutor.class.getName() + ": " + e);
            // TODO check if exception is needed
            return;
        }

        // pre
        if (Objects.isNull(agents) || agents.isEmpty()) {
            // TODO check if exception is needed
            return;
        }

//        agents = agents.stream()
//                .filter(a -> !Objects.isNull(a) && "Active".equals(a.getAgentStatus()))
//                .collect(Collectors.toList());

//        this.agents = agents;
//        this.executorService = Executors.newScheduledThreadPool(agents.size());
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
//            if (!this.agentsMap.containsKey(k)) {
            agentOptions = agent.getAgentOptions().interfaceAgentOptions;
//                this.agentsMap.put(k, agentOptions);
//            } else {
//                agentOptions = this.agentsMap.get(k);
//            }

            AgentETLScheduler processAgent = new AgentETLScheduler(interfaceOracleToTipQaService, agent, c);

            // TODO move to seperate utility function
            // time calculator
            // returns long delay, long initial delay, TimeUnit timeUnit
            long currentTime = new Date().getTime();
            long nextScheduledTime = agent.getNextStartTime().getTime();
            // schedule is updated if lapse > 0
            long l;
            long lapse = 0L;
            long delay = 0L;

            // calculate agent schedule
            switch (agentOptions.scheduleType) {
                case "Minutes":
                    l = currentTime + parseInt(agentOptions.scheduleInterval) * 60000; // 1 * 60 * 1000
                    lapse = Math.abs(nextScheduledTime - l);
                    // in minutes
                    delay = parseLong(agentOptions.scheduleInterval);
                    break;
                case "Daily":
                    // 04:35:51PM
                    // TODO throw
                    try {
                        Date parsedDate = new SimpleDateFormat("hh:mm:ss a")
                                .parse(agentOptions.scheduleInterval);
                        l = parsedDate.getTime();
                        lapse = Math.abs(nextScheduledTime - l);
                        // in minutes
                        delay = 1440L;
                    } catch (ParseException e) {
                        e.printStackTrace();
                    }
                    break;
                case "Weekly":
                    // TODO throw
                    // 2:04:36:09PM
                    try {
                        Date parsedDate = new SimpleDateFormat("u:hh:mm:ss a")
                                .parse(agentOptions.scheduleInterval);
                        l = parsedDate.getTime();
                        lapse = Math.abs(nextScheduledTime - l);
                        // in minutes
                        delay = 10080L;
                    } catch (ParseException e) {
                        e.printStackTrace();
                    }
                    break;
                default:
                    break;
            }

            if (lapse <= 0L) {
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
                            lapse,
                            delay,
                            TimeUnit.MINUTES));
        }
    }
}
