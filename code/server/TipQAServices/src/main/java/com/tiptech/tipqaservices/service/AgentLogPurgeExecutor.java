// LINT_TAG 413C35452C88B4FF53D5F38306B75ED85F22EC69A609799D2A1C5CCC2A0DED40
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentLogDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
import com.tiptech.tipqadatamodel.domain.TDpmResultsOptions;
import com.tiptech.tipqadatamodel.domain.TPODetailOptions;
import com.tiptech.tipqadatamodel.domain.TRIRoutingsOptions;
import com.tiptech.tipqadatamodel.domain.TSRMonthlyResultOptions;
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
    
    private final long DAY_IN_MS = 86400000L; // 1000 * 60 * 60 * 24

    @Autowired
    public AgentLogPurgeExecutor(
            InterfaceDAO interfaceDAO
    ) {
        this.interfaceDAO = interfaceDAO;
    }

    @Override
    @Scheduled(fixedDelay = DAY_IN_MS)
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
            Long noOfDaysToPurgeLog = getNoOfDaysToPurgeLog(agent);
            
            try {
                Date currentDate =  dateUtils.getCurrentDBDate();
                Date removeBeforeDate = new Date(currentDate.getTime() - noOfDaysToPurgeLog * DAY_IN_MS);
                agentLogDAO.deleteAgentLogFromDate(agent.getBusinessUnit(), agent.getMrpType(), 
                        agent.getInterfaceType(), agent.getAgentType(), removeBeforeDate);
            } catch (Exception ex) {
                logger.error(String.format("%s: %s", AgentLogPurgeExecutor.class.getName(), ex));
                logger.error(ex);
            }
        }
    }   
    
    public static Long getNoOfDaysToPurgeLog (AgentInfoDTO agent){
        Long noOfDaysToPurgeLog = null;
        String serviceType = agent.getMrpType();
        String agentType = agent.getAgentType();
        switch (serviceType){
            case "CRONS" :
                switch(agentType){
                    case "RIROUTINGS":
                        TRIRoutingsOptions riRoutingsOptions = agent.getAgentOptions().riRoutingsOptions;
                        noOfDaysToPurgeLog = riRoutingsOptions != null ? riRoutingsOptions.noOfDaysToPurgeLog : null;
                        break;
                    case "PODETAIL":
                        TPODetailOptions poDetailOptions = agent.getAgentOptions().poDetailOptions;
                        noOfDaysToPurgeLog = poDetailOptions != null ? poDetailOptions.noOfDaysToPurgeLog : null;
                        break; 
                    case "DPM":
                        TDpmResultsOptions dpmResultOptions = agent.getAgentOptions().dpmResultOptions;
                        noOfDaysToPurgeLog = dpmResultOptions != null ? dpmResultOptions.noOfDaysToPurgeLog : null;
                        break;
                    case "SRMNTHRSLT":
                        TSRMonthlyResultOptions srMonthlyResultOptions = agent.getAgentOptions().srMonthlyResultOptions;
                        noOfDaysToPurgeLog = srMonthlyResultOptions != null ? srMonthlyResultOptions.noOfDaysToPurgeLog : null;
                        break;
                    case "ESCALATION":
//                        TEscalationOptions tEscalationOptions = agent.getAgentOptions().tEscalationOptions;
//                        noOfDaysToPurgeLog =  tEscalationOptions.noOfDaysToPurgeLog;
                        break; 
                    default:
                        break;
                }
                break;
            case "REPORTS":
                switch(agentType){
                    case "RIWARNING" :
//                        TRIWarningOptions riWarningOptions = agent.getAgentOptions().tRIWarningOptions;
//                        noOfDaysToPurgeLog = riWarningOptions.noOfDaysToPurgeLog;
                        break;
                    default:
                        break;
                }
            case "ORACLE":            
            case "DELTEK":
                InterfaceAgentOptions agentOptions = agent.getAgentOptions().interfaceAgentOptions;
                noOfDaysToPurgeLog = agentOptions != null ? agentOptions.noOfDaysToPurgeLog : null;
                break;
            default :
                break;
        }
        return noOfDaysToPurgeLog != null ? noOfDaysToPurgeLog : 90L;
    }
}
