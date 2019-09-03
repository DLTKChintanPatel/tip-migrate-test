// LINT_TAG 432ABEF045CB18DE620E436A14CF92408849F132A1FA6DF8730C3DD659552B91
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentLogDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.net.InetAddress;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.ScheduledExecutorService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service(value = "AgentLogPurgeExecutor")
public class AgentLogPurgeExecutor implements Runnable {
    private final static Logger logger = LogManager.getLogger(AgentLogPurgeExecutor.class);
    
    @Autowired
    private DateUtils dateUtils;

    private final InterfaceDAO interfaceDAO;
    
    @Autowired
    private AgentLogDAO agentLogDAO;
    
    private final long DAY_IN_MS = 1000 * 60 * 60 * 24L;

    @Autowired
    public AgentLogPurgeExecutor(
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
            logger.error(String.format("%s: %s", AgentLogPurgeExecutor.class.getName(), e));
            return;
        }

        if (Objects.isNull(agents) || agents.isEmpty()) {
            return;
        }
        
        for (AgentInfoDTO agent : agents) {
            InterfaceAgentOptions agentOptions = agent.getAgentOptions().interfaceAgentOptions;
            
            try {
                Date currentDate =  dateUtils.getCurrentDBDate();
                long daysToPurge = Objects.isNull(agentOptions.noOfDaysToPurgeLog) ? 90 : agentOptions.noOfDaysToPurgeLog;
                Date removeBeforeDate = new Date(currentDate.getTime() - daysToPurge * DAY_IN_MS);
                agentLogDAO.deleteAgentLogFromDate(agent.getBusinessUnit(), agent.getMrpType(), 
                        agent.getInterfaceType(), agent.getAgentType(), removeBeforeDate);
            } catch (Exception ex) {
                logger.error(String.format("%s: %s", AgentLogPurgeExecutor.class.getName(), ex));
            }
        }
    }
}
