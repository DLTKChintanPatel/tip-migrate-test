// LINT_TAG 70FDE517D45A38E886F58502D6D3EC38D314E016A166D648C92CEA6211B9CABC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
//import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
//import com.tiptech.tipqadatamodel.domain.AgentConfig;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentServersResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DbConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MrpTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewResponseDTO;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.Callable;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "InterfaceService")
@Scope("singleton")
public class InterfaceService {
    
    final static Logger logger = LogManager.getLogger(InterfaceService.class);
    
    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;

    public InterfaceProfileToBuDTO getInterfaceProfile(String profileName, String businessUnit) {
        return interfaceDAO.getInterfaceProfile(profileName, businessUnit);
    }
    
    public InterfaceProfileListResponseDTO getInterfaceProfiles(String businessUnit) {
        InterfaceProfileListResponseDTO response = new InterfaceProfileListResponseDTO();
        
        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfiles(businessUnit);
        response.setInterfaceProfileToBuDTO(interfaceProfiles);
        
        return response;
    }
    
    public Boolean saveInterfaceProfile(InterfaceProfileRequestDTO request) throws SQLException {

        String revisedBy = userInfo.getLoginId();
        Boolean response = interfaceDAO.saveInterfaceProfile(request, revisedBy);
        
        return response;
    }
    
    public MrpTypesResponseDTO getMrpTypes() {
        MrpTypesResponseDTO response = new MrpTypesResponseDTO();
        response.setMrpTypes(interfaceDAO.getMrpTypes());
        return response;
    }
    
    public MrpVersionsResponseDTO getMrpVersions(String mrpType) {
        MrpVersionsResponseDTO response = new MrpVersionsResponseDTO();
        response.setMrpVersions(interfaceDAO.getMrpVersions(mrpType));
        return response;
    }
    
    public AgentServersResponseDTO getAgentServers() {
        AgentServersResponseDTO response = new AgentServersResponseDTO();
        response.setAgentServers(interfaceDAO.getAgentServers());
        return response;
    }
    
    public List<GInterfaceProfileBu> getInterfaceProfileBu(String businessUnit) {

        return interfaceDAO.getInterfaceProfileBu(businessUnit);
    }
    
    public static Connection getDbConnection(String dbConnUrl, String schemaName, String schemaPassword) throws Exception {
        Connection conn = null;
        Boolean foundDriver = false;
        try {
            if (dbConnUrl.toLowerCase().contains("oracle")) {
                Class.forName("oracle.jdbc.driver.OracleDriver");
                foundDriver = true;
            }
            else if (dbConnUrl.toLowerCase().contains("sqlserver")) {
                Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
                foundDriver = true;
            }
            else {
                logger.error("Unsupported database. DB Connection Url : " + dbConnUrl);
            }
            if (foundDriver) {
                conn = DriverManager.getConnection(dbConnUrl, schemaName, schemaPassword);
            }
        }
        catch (ClassNotFoundException | SQLException e) {
            System.err.println("Unable to connect to database: " + e);
            Exception exception = new Exception(e);
            throw exception;
        }
        
        return conn;
    }
    
    public BaseDTO testDbConnection(DbConnectionRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        Connection connection = null;
        try {
            connection = getDbConnection(request.getDbConnUrl(), request.getSchemaName(), request.getSchemaPassword());
            if (connection.isValid(0)) {
                response.setMessage("Connection Success!");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        catch (Exception e) {
            response.setMessage(e.getMessage());
        }
        if (!Objects.isNull(connection)) {
            connection.close();
        }
        return response;
    }    
    
    public AgentInfoListResponseDTO getAgentsInfo(String businessUnit, String serviceType) throws SQLException, IOException {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentsInfo(businessUnit, serviceType);
        response.setAgentInfoList(agentsInfo);
        
        return response;
    }
    
    public UpdateAgentStatusViewResponseDTO saveAgentsInfo(UpdateAgentStatusViewRequestDTO request) throws SQLException, IOException {
        AgentInfoDTO agentStatus = interfaceDAO.getAgentsInfoByStatusPk(request.getAgentStatusPk());
        if(agentStatus == null) {
            return new UpdateAgentStatusViewResponseDTO();
        }
        if(request.isUpdateSchedule() == true && request.getAgentOptions() != null && !request.getAgentOptions().isEmpty() && agentStatus.getAgentOptionsPk() != 0) {
            interfaceDAO.updateAgentOptions(
                    agentStatus.getAgentOptionsPk(),
                    request.getAgentOptions(),
                    dateUtils.getCurrentDBDate(),
                    userInfo.getLoginId()
            );
        }
        if(request.isUpdateOptions()== true && request.getInterfaceOptions()!= null && !request.getInterfaceOptions().isEmpty() && agentStatus.getInterfaceOptionsPk()!= 0) {
            interfaceDAO.updateAgentOptions(
                    agentStatus.getInterfaceOptionsPk(),
                    request.getInterfaceOptions(),
                    dateUtils.getCurrentDBDate(),
                    userInfo.getLoginId()
            );
        }
        UpdateAgentStatusViewResponseDTO response = new UpdateAgentStatusViewResponseDTO();
        response.setAgentInfo(interfaceDAO.getAgentsInfoByStatusPk(request.getAgentStatusPk()));
        return response;
    }
    
    public AgentLogListResponseDTO getAgentLog(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        AgentLogListResponseDTO response = new AgentLogListResponseDTO();
        
        List<AgentLogDTO> agentLogs = interfaceDAO.getAgentLog(businessUnit, serviceType, processType, agentType);
        response.setAgentLogList(agentLogs);
        
        return response;
    }
    
    public long pushAgentLog(AgentLogDTO agentLogDTO, boolean insertOnlyDetail) throws SQLException, IOException {
        //return interfaceDAO.pushAgentLog(agentLogDTO, insertOnlyDetail);
        
        return new Callable() {
            long response = 0L; 
            public long callable() {
                try {
                    response = interfaceDAO.pushAgentLog(agentLogDTO, insertOnlyDetail);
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
    
    public long pushAgentLogHeader(AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws SQLException, IOException {
            
        long response = 0L;
        AgentLogDTO agentLogDTO = new AgentLogDTO(agentInfo.getMrpType(), 
                agentInfo.getInterfaceType(), agentInfo.getAgentType(), 
                agentInfo.getBusinessUnit(), logLevel.getValue(), logTrace);
        
        if (!Objects.isNull(agentLogDTO)) {
            response = pushAgentLog(agentLogDTO, false);
        }
        
        return response;
    }
    
    public long pushAgentLogDetail(long logId, AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws SQLException, IOException {
            
        long response = 0L;
        
        if (logId > 0L) {
            AgentLogDTO agentLogDTO = new AgentLogDTO(logId, logLevel.getValue(), logTrace); 
            if (!Objects.isNull(agentLogDTO)) {
                agentLogDTO.setLogId(logId);
                response = pushAgentLog(agentLogDTO, true);
            }    
        }
        
        return response;
    }
    
}