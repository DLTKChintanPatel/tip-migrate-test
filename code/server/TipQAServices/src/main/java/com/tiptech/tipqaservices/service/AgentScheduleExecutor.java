// LINT_TAG EA383D6E28F72C07062509655745BAC2791FC6F3A4C7FA655A099A55F6A911AA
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
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
    private InterfaceTipQaToDeltekService interfaceTipQaToDeltekService;

    @Autowired
    private InterfaceCronsService interfaceCronsService;
    
    @Autowired
    private InterfaceReportsService interfaceReportsService;
    
    @Autowired
    private InterfaceToTipQaService interfaceToTipqaService;

    @Autowired
    private DateUtils dateUtils;

    private final InterfaceDAO interfaceDAO;

    private static Map<String, Future<?>> threadMap = new HashMap<>();
    private static boolean alreadyInitialized = false;
    @Autowired
    public AgentScheduleExecutor(
            InterfaceDAO interfaceDAO
    ) {
        this.interfaceDAO = interfaceDAO;
        try{
            if(!alreadyInitialized) {
                interfaceDAO.initializeAgentStatus(InetAddress.getLocalHost().getHostName());
                alreadyInitialized = true;
            }
        } catch (Exception e) {
            logger.error("AgentScheduleExecutor Initialization Exception: " , e);
        }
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
            logger.error(String.format("%s: %s", AgentScheduleExecutor.class.getName(), e), e);
            return;
        }

        if (Objects.isNull(agents) || agents.isEmpty()) {
            return;
        }
        
        AgentScheduleDTO scheduleInfo = null;
        List<InterfaceProfileToBuDTO> webInterfaceProfiles = interfaceDAO.getInterfaceProfilesForList(EnumTypes.MRP_TYPE.getAllMRPTypes());
        if (webInterfaceProfiles == null || webInterfaceProfiles.isEmpty()) {
            return;
        }
        boolean isValidWebAgent = false;
        for (AgentInfoDTO agent : agents) {    
            try {
                /** 
                 * Logic to see if this is a Web Agent vs a thick client agent.
                 * GD is using both web and thick client software now for different business units - hence this check would solve
                 * and ensure Web does not update the thick client software schedule.
                 */
                isValidWebAgent = false;
                for(InterfaceProfileToBuDTO webInterfaceProfile: webInterfaceProfiles) {
                    if(agent.getBusinessUnit() != null && agent.getMrpType() != null && agent.getMrpVersion() != null &&
                            agent.getBusinessUnit().equalsIgnoreCase(webInterfaceProfile.getBusinessUnit()) &&
                            agent.getMrpType().equalsIgnoreCase(webInterfaceProfile.getMrpType()) &&
                            agent.getMrpVersion().equalsIgnoreCase(webInterfaceProfile.getMrpVersion())
                            ) {
                        isValidWebAgent = true;
                        break;
                    }

                    if (!isValidWebAgent
                            && agent.getBusinessUnit().equalsIgnoreCase(webInterfaceProfile.getBusinessUnit())
                            && ("CRONS".equals(agent.getInterfaceType()) || "REPORTS".equals(agent.getInterfaceType()))) {
                        /**
                         * Case where this is a web BU. Then we need to let the
                         * Web CRONS and Reports take over
                         */
                        isValidWebAgent = true;
                        break;
                    }
                }
                if(!isValidWebAgent) {
                    continue;
                }
                String scheduleType = AgentUtil.getScheduleType (agent);
                String scheduleInterval = AgentUtil.getScheduleInterval (agent);
                AgentProcessRequestDTO c = new AgentProcessRequestDTO(
                        agent.getBusinessUnit(),
                        agent.getMrpType(),
                        agent.getAgentType(),
                        agent.getInterfaceType()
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
                } else if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agent.getMrpType())
                        && agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATODELTEK.getValue())) {
                    processAgent = new AgentETLScheduler(interfaceTipQaToDeltekService, agent, c);
                } else if(EnumTypes.MRP_TYPE.CRONS.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceCronsService, agent, c);
                } else if (EnumTypes.MRP_TYPE.REPORTS.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceReportsService, agent, c);
                } else if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agent.getMrpType())) {
                    processAgent = new AgentETLScheduler(interfaceToTipqaService, agent, c);
                } else {
                    continue;
                }

                scheduleInfo = AgentUtil.calculateSchedule(
                        agent.getNextStartTime().getTime(),
                        scheduleType,
                        scheduleInterval,
                        dateUtils.getCurrentDBDate()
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

    }
}
