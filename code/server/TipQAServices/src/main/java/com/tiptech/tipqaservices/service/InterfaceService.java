// LINT_TAG BE4EAF5BBF7C35E3FA101B7151906FC087291793E05F4E26BEC90B033BBE766C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.fasterxml.jackson.databind.ObjectMapper;
//import com.fasterxml.jackson.databind.PropertyNamingStrategy;
//import com.fasterxml.jackson.databind.cfg.MapperConfig;
//import com.fasterxml.jackson.databind.introspect.AnnotatedMethod;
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
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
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
    
    private static Connection getDbConnection(DbConnectionRequestDTO request) throws Exception {
        Connection conn = null;
        String dbConnUrl = request.getDbConnUrl(); 
        Boolean foundDriver = false;
        try {
            if (request.getDbConnUrl().toLowerCase().contains("oracle")) {
                Class.forName("oracle.jdbc.driver.OracleDriver");
                foundDriver = true;
            }
            else if (request.getDbConnUrl().toLowerCase().contains("sqlserver")) {
                Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
                foundDriver = true;
            }
            else {
                logger.error("Unsupported database. DB Connection Url : " + dbConnUrl);
            }
            if (foundDriver) {
                conn = DriverManager.getConnection(dbConnUrl, request.getSchemaName(), request.getSchemaPassword());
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
            connection = getDbConnection(request);
            if (connection.isValid(0)) {
                response.setMessage("Connection test passed!");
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
    
    public AgentInfoListResponseDTO getAgentsInfo(String agentServer, String businessUnit, String serviceType) throws SQLException, IOException {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentsInfo(agentServer, businessUnit, serviceType);
        response.setAgentInfoList(agentsInfo);
        
        return response;
    }
    
    public AgentLogListResponseDTO getAgentLog(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        AgentLogListResponseDTO response = new AgentLogListResponseDTO();
        
        List<AgentLogDTO> agentLogs = interfaceDAO.getAgentLog(businessUnit, serviceType, processType, agentType);
        response.setAgentLogList(agentLogs);
        
        return response;
    }
    
}
