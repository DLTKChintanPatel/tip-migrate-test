// LINT_TAG ECA014E25AE986244942A00BBFB379ACA73CBDCADE3E7116A49CBB71EDA46725
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

//import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
//import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
//import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
//import com.tiptech.tipqadatamodel.dto.AgentScheduleDTO;
//import com.tiptech.tipqadatamodel.util.EnumTypes;
//import com.tiptech.tipqadatamodel.util.StringHelper;
//import com.tiptech.tipqaservices.util.AgentUtil;
//import org.apache.logging.log4j.util.Strings;
//import java.io.IOException;
//import java.net.InetAddress;
//import java.sql.SQLException;
//import java.util.List;
//import java.util.Objects;
//import java.util.concurrent.ScheduledExecutorService;
//import java.util.concurrent.TimeUnit;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.Future;

/**
 * @author mob
 * @author touhid
 */
@Service(value = "TipQaAgentScheduleExecutor")
public class TipQaAgentScheduleExecutor implements Runnable {
    private final static Logger logger = LogManager.getLogger(AgentScheduleExecutor.class);

    private final InterfaceToTipQaService interfaceToTipQaService;
    private final InterfaceDAO interfaceDAO;

    private Map<String, Future<?>> threadMap = new HashMap<>();

    @Autowired
    public TipQaAgentScheduleExecutor(
            InterfaceToTipQaService interfaceToTipQaService,
            InterfaceDAO interfaceDAO
    ) {
        this.interfaceToTipQaService = interfaceToTipQaService;
        this.interfaceDAO = interfaceDAO;
    }

    @Override
    // TODO uncomment after review
    // @Scheduled(fixedDelay = 60000)
    public void run() {
//        String serverName;
//        List<AgentInfoDTO> agents = null;
//        ScheduledExecutorService scheduler = ScheduledTaskExecutorService.getInstance();
//
//        if (Objects.isNull(scheduler)) {
//            return;
//        }
//
//        try {
//            serverName = InetAddress.getLocalHost().getHostName();
//
//            if (!StringHelper.isNullorEmpty(serverName)) {
//                agents = interfaceDAO.getAgentsInfoByServer(
//                        EnumTypes.MRP_TYPE.ORACLE,
//                        serverName,
//                        null
//                );
//            }
//
//        } catch (IOException | SQLException e) {
//            logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e));
//            return;
//        }
//
//        if (Objects.isNull(agents) || agents.isEmpty()) {
//            return;
//        }
//
//        for (AgentInfoDTO agent : agents) {
//            InterfaceAgentOptions agentOptions;
//            agentOptions = agent.getAgentOptions().interfaceAgentOptions;
//
//            if (!EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(agent.getAgentStatus())){
//                continue;
//            }
//
//            AgentProcessRequestDTO c = new AgentProcessRequestDTO(
//                    agent.getBusinessUnit(),
//                    agent.getMrpType(),
//                    agent.getAgentType()
//            );
//
//            String k = c.getKey();
//
//            ProcessTipQaAgentThreadSchedule processAgent = new ProcessTipQaAgentThreadSchedule(
//                    interfaceToTipQaService, agent, c);
//
//            if (Strings.isBlank(agentOptions.scheduleType) || Strings.isBlank(agentOptions.scheduleInterval)) {
//                if (!threadMap.containsKey(k)) {
//                    continue;
//                }
//                threadMap.get(k).cancel(true);
//                threadMap.remove(k);
//            }
//
//            try {
//                AgentScheduleDTO scheduleInfo = AgentUtil.calculateSchedule(
//                        agent.getNextStartTime().getTime(),
//                        agentOptions.scheduleType,
//                        agentOptions.scheduleInterval
//                );
//
//                if (scheduleInfo.getLapse() <= 0L) {
//                    continue;
//                }
//
//                if (threadMap.containsKey(k)) {
//                    threadMap.get(k).cancel(true);
//                    threadMap.remove(k);
//                }
//
//                threadMap.putIfAbsent(k,
//                        scheduler.scheduleWithFixedDelay(
//                                processAgent,
//                                scheduleInfo.getLapse(),
//                                scheduleInfo.getDelay(),
//                                TimeUnit.MINUTES));
//            } catch (Exception e) {
//                logger.error(e);
//                return;
//            }
//        }
    }
}
