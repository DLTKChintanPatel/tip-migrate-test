// LINT_TAG AE8066C463BDEE24E2B727B65B72DFF7238F71635AFC7196CA4A2B4FF5741A6D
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
@Service(value = "ProcessTipQaAgentSchedule")
public class ProcessTipQaAgentSchedule {
    
    private final static Logger logger = LogManager.getLogger(ProcessTipQaAgentSchedule.class);

    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;

    public static Map<String, Future<Boolean>> futuresToTipQa = new HashMap<>();


    /** @TODO uncomment the constructor code to activate scheduling */
    @Autowired
    public ProcessTipQaAgentSchedule(InterfaceToTipQaService interfaceToTipQaService, InterfaceDAO interfaceDAO) {

        /**@TODO get this information from interfaceDAO 
         * get a list of all the agents and run a thread for each...
         */
        AgentProcessRequestDTO localRequest = new AgentProcessRequestDTO("PRD", "ORACLE", "Commodity"); 
        
        AgentInfoDTO localAgentInfo = null;
        try {
            if (!Objects.isNull(localRequest)) {
                localAgentInfo = interfaceDAO.getAgentInfo(localRequest.getBusinessUnit(), 
                    localRequest.getMrpType(), localRequest.getAgentType());
            }
        }
        catch (SQLException ex) {
            logger.error(ProcessTipQaAgentSchedule.class.getName() + ": " + ex);
        }
        catch (IOException ex) {
            logger.error(ProcessTipQaAgentSchedule.class.getName() + ": " + ex);
        }

        if (!Objects.isNull(localAgentInfo) && "Active".equals(localAgentInfo.getAgentStatus())) {
            ScheduledExecutorService scheduler = scheduledTaskExecutorService.getInstance();
            ProcessTipQaAgentThreadSchedule processAgent = new ProcessTipQaAgentThreadSchedule(interfaceToTipQaService, localAgentInfo, localRequest);

            String agentKey = localRequest.getBusinessUnit() + localRequest.getMrpType() + localRequest.getAgentType();
            InterfaceAgentOptions agentOptions = localAgentInfo.getAgentOptions().interfaceAgentOptions;
            String sInterval = (StringHelper.isNullorEmpty(agentOptions.scheduleInterval) ? "1" : agentOptions.scheduleInterval);
            int scheduleInterval = Integer.parseInt(sInterval);
            String sType = (StringHelper.isNullorEmpty(agentOptions.scheduleType) ? "Minutes" : agentOptions.scheduleType);
            TimeUnit scheduleType = AgentUtil.convertScheduleType(sType);

            //int scheduleInterval = 5;
            //TimeUnit scheduleType = TimeUnit.MILLISECONDS;
            if (!Objects.isNull(scheduler) && !futuresToTipQa.containsKey(agentKey)) {
                futuresToTipQa.putIfAbsent(agentKey, (Future<Boolean>) scheduler.scheduleWithFixedDelay(processAgent, 0, scheduleInterval, scheduleType));
            }
        }
    }

}
