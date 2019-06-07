// LINT_TAG A62C59A6302DA5AE0C8048665B51B09D5FCD42378FFFABF6CBF36BD612FBAFD5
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
import static com.tiptech.tipqadatamodel.util.HostConnectionUtils.sessionFactoryORA;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.util.AgentUtil;
import java.io.IOException;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "ProcessHostAgentSchedule")
public class ProcessHostAgentSchedule {
    
    private final static Logger logger = LogManager.getLogger(ProcessHostAgentSchedule.class);

    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;
    
    //@Autowired
    //BackgroundServiceIntfc backgroundServiceIntfc;
    
    public static Map<String, Future<Boolean>> futuresToStaging = new HashMap<>();

    /** @TODO uncomment the constructor code to activate scheduling */
    @Autowired
    //public ProcessHostAgentSchedule(InterfaceDAO interfaceDAO) {
    public ProcessHostAgentSchedule(InterfaceOracleToTipQaService interfaceOracleToTipQaService, InterfaceDAO interfaceDAO) {

        if (!Objects.isNull(sessionFactoryORA)) {
            /**@TODO get this information from interfaceDAO */
            AgentProcessRequestDTO localRequest = new AgentProcessRequestDTO("PRD", "ORACLE", "Commodity"); 

            AgentInfoDTO localAgentInfo = null;
            try {
                if (!Objects.isNull(localRequest)) {
                    localAgentInfo = interfaceDAO.getAgentInfo(localRequest.getBusinessUnit(), 
                        localRequest.getMrpType(), localRequest.getAgentType());
                }
            }
            catch (SQLException ex) {
                logger.error(ProcessHostAgentSchedule.class.getName() + ": " + ex);
            }
            catch (IOException ex) {
                logger.error(ProcessHostAgentSchedule.class.getName() + ": " + ex);
            }

            if (!Objects.isNull(localAgentInfo) && "Active".equals(localAgentInfo.getAgentStatus())) {
                ScheduledExecutorService scheduler = scheduledTaskExecutorService.getInstance();
                ProcessHostAgentThreadSchedule processAgent = new ProcessHostAgentThreadSchedule(interfaceOracleToTipQaService, localAgentInfo, localRequest);

                String agentKey = localRequest.getBusinessUnit() + localRequest.getMrpType() + localRequest.getAgentType();
                InterfaceAgentOptions agentOptions = localAgentInfo.getAgentOptions().interfaceAgentOptions;
                String sInterval = (StringHelper.isNullorEmpty(agentOptions.scheduleInterval) ? "1" : agentOptions.scheduleInterval);
                int scheduleInterval = Integer.parseInt(sInterval);
                String sType = (StringHelper.isNullorEmpty(agentOptions.scheduleType) ? "Minutes" : agentOptions.scheduleType);
                TimeUnit scheduleType = AgentUtil.convertScheduleType(sType);

                if (!Objects.isNull(scheduler) && !futuresToStaging.containsKey(agentKey)) {
                    futuresToStaging.putIfAbsent(agentKey, (Future<Boolean>) scheduler.scheduleWithFixedDelay(processAgent, 0, scheduleInterval, scheduleType));
                }
            }
        }
    }
            
    
}
