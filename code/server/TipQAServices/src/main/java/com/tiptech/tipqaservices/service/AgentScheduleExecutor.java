// LINT_TAG 9ADAE274E01E57280F633BCE27A4A1AED7AC0EB212F2ED4147E0C2C00FF974D7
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
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.util.AgentUtil;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.util.Strings;
import java.net.InetAddress;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import jakarta.annotation.PostConstruct;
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
    private InterfaceSAPToTipQaService interfaceSAPToTipQaService;

    @Autowired
    private InterfaceTipQaToDeltekService interfaceTipQaToDeltekService;

    @Autowired
    private InterfaceD365ToTipQaService interfaceD365ToTipQaService;

    @Autowired
    private InterfaceTipQaToD365Service interfaceTipQaToD365Service;

    @Autowired
    private InterfaceCronsService interfaceCronsService;
    
    @Autowired
    private InterfaceReportsService interfaceReportsService;
    
    @Autowired
    private InterfaceToTipQaService interfaceToTipqaService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceTipQaToSAPService interfaceTipQaToSAPService;

    private final InterfaceDAO interfaceDAO;

    private static ConcurrentHashMap<String, Future<?>> threadMap = new ConcurrentHashMap<>();
    private static volatile boolean alreadyInitialized = false;
    @Autowired
    public AgentScheduleExecutor(InterfaceDAO interfaceDAO) {
        this.interfaceDAO = interfaceDAO;
    }

    @PostConstruct
    public void init() {
        // initializeAgent() does a DNS lookup + DB write — blocking here delays startup.
        Thread t = new Thread(() -> {
            try {
                if (!alreadyInitialized) {
                    interfaceDAO.initializeAgent(InetAddress.getLocalHost().getHostName());
                    alreadyInitialized = true;
                }
            } catch (Exception e) {
                logger.error("AgentScheduleExecutor Initialization Exception: ", e);
            }
        }, "agent-init");
        t.setDaemon(true);
        t.start();
    }

    @Override
    @Scheduled(fixedDelay = 60000)
    public void run() {
        logger.log(Level.DEBUG, "AgentScheduleExecutor heartbeat");
        String serverName;
        List<AgentInfoDTO> agents = null;
        ScheduledExecutorService scheduler = ScheduledTaskExecutorService.getInstance();

        if (Objects.isNull(scheduler)) {
            logger.log(Level.DEBUG, "The Scheduler is NULL and hence returning.");
            return;
        }

        try {
            serverName = InetAddress.getLocalHost().getHostName();
            logger.log(Level.DEBUG, "The Host/Server name is :"+serverName);
            if (!StringHelper.isNullorEmpty(serverName)) {
                agents = interfaceDAO.getAgentsInfoByServer(
                        null,
                        serverName,
                        null
                );
            }

        } catch (Exception e) {
            logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e), e);
            return;
        }

        if (Objects.isNull(agents) || agents.isEmpty()) {
            logger.log(Level.DEBUG, "The number of agents to run is 0 or NULL");
            clearThreadMap();
            return;
        }
        AgentScheduleDTO scheduleInfo = null;
        HashSet<String> listOfAgentsToBeProcessed = new HashSet<>();
        for (AgentInfoDTO agent : agents) {    
            try {

                logger.log(Level.DEBUG, "The agent that is about to be scheduled is : "+agent);

                //----------TODO temporary change for BAE and will be removed soon after BAE retires thick client completely
                boolean isLegacyCron = false;
                String agentOptionString = agent.getAgentOptionsString();
                if("CRONS".equals(agent.getInterfaceType()) && agentOptionString != null && agentOptionString.contains("TSRMnthRsltOptions") && !agentOptionString.contains("NoOfDaysToPurgeLog")) {
                    isLegacyCron = true;
                }

                if(isLegacyCron) {
                    continue;
                }
                //------------------
                String scheduleType = AgentUtil.getScheduleType (agent);
                logger.log(Level.DEBUG, "The schedule Type for this agent is : "+scheduleType);
                String scheduleInterval = AgentUtil.getScheduleInterval (agent);
                logger.log(Level.DEBUG, "The schedule Interval for this agent is : "+scheduleInterval);
                AgentProcessRequestDTO c = new AgentProcessRequestDTO(
                        agent.getBusinessUnit(),
                        agent.getMrpType(),
                        agent.getAgentType(),
                        agent.getInterfaceType()
                );
                String k = c.getKey();
                listOfAgentsToBeProcessed.add(k);
                logger.log(Level.DEBUG, "The KEY for this agent is : "+k);
                boolean shouldSkipProcessing = (EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(agent.getAgentStatus()))
                        || (EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue().equals(agent.getAgentStatus()))
                        || (Strings.isBlank(scheduleType) || Strings.isBlank(scheduleInterval));

                if (shouldSkipProcessing) {
                    logger.log(Level.DEBUG, "It has been decided to skip processing this agent : "+agent);
                    if (threadMap.containsKey(k)) {
                        Future<?> future = threadMap.remove(k);
                        if (future != null) {
                            future.cancel(false);
                        }
                    }
                    continue;
                }

                if (!EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(agent.getAgentStatus())){
                    logger.log(Level.DEBUG, "The agent status is not active. Hence Skipping the scheduler and returning : "+agent);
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
                } else if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agent.getMrpType())
                        && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATODELTEK.getValue())) {
                    processAgent = new AgentETLScheduler(interfaceTipQaToDeltekService, agent, c);
                } else if(EnumTypes.MRP_TYPE.SAP.getValue().equals(agent.getMrpType())
                        && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue())) {
                    processAgent = new AgentETLScheduler(interfaceSAPToTipQaService, agent, c);
                } else if(EnumTypes.MRP_TYPE.SAP.getValue().equals(agent.getMrpType())
                        && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOSAP.getValue())) {
                    processAgent = new AgentETLScheduler(interfaceTipQaToSAPService, agent, c);
                } else if(EnumTypes.MRP_TYPE.CRONS.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceCronsService, agent, c);
                } else if (EnumTypes.MRP_TYPE.REPORTS.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceReportsService, agent, c);
                } else if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceToTipqaService, agent, c);
                } else if (EnumTypes.MRP_TYPE.D365.getValue().equals(agent.getMrpType()) && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.D365TOQA.getValue())){
                    processAgent = new AgentETLScheduler(interfaceD365ToTipQaService, agent, c);
                } else if (EnumTypes.MRP_TYPE.D365.getValue().equals(agent.getMrpType()) && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOD365.getValue())){
                    processAgent = new AgentETLScheduler(interfaceTipQaToD365Service, agent, c);
                } else {
                    continue;
                }
                logger.log(Level.DEBUG, "the process Agent for this agent schedule is  : "+processAgent);
                logger.log(Level.DEBUG, "the current DB date is : "+dateUtils.getCurrentUTCDate());

                scheduleInfo = AgentUtil.calculateSchedule(
                        agent.getNextStartTime().getTime(),
                        scheduleType,
                        scheduleInterval,
                        dateUtils.getCurrentUTCDate()
                );

                logger.log(Level.DEBUG, "The scheduleInfo is : "+scheduleInfo);
                if (threadMap.containsKey(k)) {
                    ScheduledFuture task = (ScheduledFuture) threadMap.get(k);
                    long maxDelayAllowedInSeconds = 60L * 5L;

                    if (task != null && Math.abs(scheduleInfo.getLapse() - task.getDelay(scheduleInfo.getUnit())) > maxDelayAllowedInSeconds) {
                        threadMap.remove(k);
                        task.cancel(false);
                    } else {
                        continue;
                    }
                }

                if (scheduleInfo.getLapse() <= 0L) {
                    scheduleInfo.setLapse(5L);
                }
                threadMap.putIfAbsent(k,
                        scheduler.scheduleWithFixedDelay(
                                processAgent,
                                scheduleInfo.getLapse(),
                                scheduleInfo.getDelay(),
                                scheduleInfo.getUnit()));
            
                } catch (Exception e) {
                    logger.error("Exception Occured in AgentScheduleExecutor: Schedule Info --> "+scheduleInfo +", Agent Info --> "+agent, e);
                } 
        }
        if(threadMap != null && !threadMap.isEmpty()) {
            for (String agentsOfScheduleScope : threadMap.keySet()) {
                if (!listOfAgentsToBeProcessed.contains(agentsOfScheduleScope)) {
                    Future<?> future = threadMap.remove(agentsOfScheduleScope);
                    if (future != null) {
                        future.cancel(false);
                    }
                }
            }
        }
    }

    private void clearThreadMap() {
        if(threadMap == null || threadMap.isEmpty()) {
            return;
        }
        for (String agentInThreadMap : threadMap.keySet()) {
            Future<?> future = threadMap.remove(agentInThreadMap);
            if (future != null) {
                future.cancel(false);
            }
        }
        return;
    }
}
