// LINT_TAG 36E6A9F7E66D515151C81AD422302FFB8A1E56E61648B2277C230B5454A6940B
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
import java.util.HashMap;
import java.util.List;
import java.util.Map;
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

    private static Map<String, Boolean> mapForPurgeLogAgent = new HashMap<>();
    
    @Autowired
    private DateUtils dateUtils;

    private final InterfaceDAO interfaceDAO;
    
    @Autowired
    private AgentLogDAO agentLogDAO;
    
    private final long DAY_IN_MS = 60000L; // 1000 * 60 * 60 * 24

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
//            serverName = InetAddress.getLocalHost().getHostName();
            serverName = "710-SQL2016";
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
                String key = agent.getBusinessUnit() + agent.getMrpType() + agent.getInterfaceType() + agent.getAgentType();

                if (mapForPurgeLogAgent.get(key) == null) {
                    mapForPurgeLogAgent.putIfAbsent(key, true);
                    agentLogDAO.deleteAgentLogFromDate(agent.getBusinessUnit(), agent.getMrpType(),
                            agent.getInterfaceType(), agent.getAgentType(), removeBeforeDate);

                }

            } catch (Exception ex) {
                logger.error(String.format("%s: %s", agent, ex));
                logger.error(ex);
            }
        }

        //clear map011612020 Copy
        mapForPurgeLogAgent = new HashMap<>();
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
            case "TIPQA":
                InterfaceAgentOptions agentOptions = agent.getAgentOptions().interfaceAgentOptions;
                noOfDaysToPurgeLog = agentOptions != null ? agentOptions.noOfDaysToPurgeLog : null;
                break;
            default :
                break;
        }
        return noOfDaysToPurgeLog != null ? noOfDaysToPurgeLog : 90L;
    }
}
