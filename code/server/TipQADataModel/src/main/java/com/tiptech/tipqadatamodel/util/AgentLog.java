// LINT_TAG 59FE3FB03110F2BED1ED0DE7D98E44F355896401FB646D7F84CD384AA585817A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.AgentLogDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.BACKGROUND_AGENT_LOG_OPTION;
import java.io.IOException;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.Callable;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

/**
 *
 * @author mob
 */
@Component(value = "AgentLog")
@Scope("singleton")
public class AgentLog {
    
    final static Logger logger = LogManager.getLogger(AgentLog.class);
    
    @Autowired
    private AgentLogDAO agentLogDAO;
    
    @Autowired
    private DateUtils dateUtils;

    public AgentLogListResponseDTO getAgentLog(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        AgentLogListResponseDTO response = new AgentLogListResponseDTO();
        
        List<AgentLogDTO> agentLogs = agentLogDAO.getAgentLog(businessUnit, serviceType, processType, agentType);
        response.setAgentLogList(agentLogs);
        
        return response;
    }
    
    public long pushAgentLog(AgentLogDTO agentLogDTO, boolean insertOnlyDetail) throws SQLException, IOException {
        //return interfaceDAO.pushAgentLog(agentLogDTO, insertOnlyDetail);
        
        return new Callable() {
            long response = 0L; 
            public long callable() {
                try {
                    response = agentLogDAO.pushAgentLog(agentLogDTO, insertOnlyDetail);
                }
                catch (Exception e) {
                    logger.error("Exception Occured in pushAgentLog: " + e.getMessage(), e);
                    e.printStackTrace();
                }
                return response;
            }

            @Override
            public Object call() throws Exception {
                throw new Exception("Exception Occured in pushAgentLog");
            }
        }.callable();
        
    }

    public long pushAgentLog(List<AgentLogDTO> agentLogDTOs, boolean insertOnlyDetail) throws SQLException, IOException {
        return new Callable() {
            long response = 0L;
            public long callable() {
                try {
                    response = agentLogDAO.pushAgentLog(agentLogDTOs, insertOnlyDetail);
                }
                catch (Exception e) {
                    logger.error("Exception Occured in pushAgentLog: " + e.getMessage(), e);
                    e.printStackTrace();
                }
                return response;
            }

            @Override
            public Object call() throws Exception {
                throw new Exception("Exception Occured in pushAgentLog");
            }
        }.callable();

    }
    
    public long pushAgentLog(String serviceType, String processType, String businessUnit, String agentType, int logLevel, String logTrace) throws SQLException, IOException {
        AgentLogDTO agentLogDTO = new AgentLogDTO();
        agentLogDTO.setServiceType(serviceType);
        agentLogDTO.setProcessType(processType);
        agentLogDTO.setBusinessUnit(businessUnit);
        agentLogDTO.setAgentType(agentType);
        agentLogDTO.setLogLevel(logLevel);
        agentLogDTO.setLogTrace(logTrace);
        return pushAgentLog(agentLogDTO, false);
    }
    
    public long pushAgentLogHeader(AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws SQLException, IOException {
            
        long response = 0L;
        
        //Enum logOption = Enum.valueOf(BACKGROUND_AGENT_LOG_OPTION.class, agentInfo.getAgentOptions().interfaceAgentOptions.errorLoggingName);

        BACKGROUND_AGENT_LOG_OPTION logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().interfaceAgentOptions.errorLoggingName);
        
        //Ignore the incoming log trace if higher than asked by agent
        //Push the header log only if incoming log level is less than or equal to Agent Option's log setting 
        if (logOption != null && ((logLevel.getValue() >= 0) && (logOption.getIntValue() >= 0)) && (logLevel.getValue() <= logOption.getIntValue())) {
            
            AgentLogDTO agentLogDTO = new AgentLogDTO(agentInfo.getMrpType(), 
                    agentInfo.getInterfaceType(), agentInfo.getAgentType(), 
                    agentInfo.getBusinessUnit(), logLevel.getValue(), logTrace);

            if (!Objects.isNull(agentLogDTO)) {
                response = pushAgentLog(agentLogDTO, false);
            }
        }
        
        return response;
    }
    
    public long pushAgentLogDetail(long logId, AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws SQLException, IOException {
            
        long response = 0L;
        
        //Push the detail log only if header exists
        if (logId > 0L) {
            AgentLogDTO agentLogDTO = new AgentLogDTO(logId, logLevel.getValue(), logTrace); 
            if (!Objects.isNull(agentLogDTO)) {
                agentLogDTO.setLogId(logId);
                response = pushAgentLog(agentLogDTO, true);
            }    
        }
        
        return response;
    }

    public Boolean addAgentLogDetails(long logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, List<AgentLogDTO> logs){
        Boolean response = true;
        try {
            logs.add(new AgentLogDTO(logId, logLevel.getValue(), logTrace, dateUtils.getCurrentDBDate()));
        } catch (SQLException ex) {
            response = false;
        }
        return response;
    }
    
}
