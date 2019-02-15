// LINT_TAG 34A8447CA4994A818B06A28D2D4D77B14FDD264572E02BA1F1C114D759811FA6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentServersResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DbConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MrpTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsResponseDTO;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.annotations.common.util.StringHelper;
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
            if (StringHelper.toLowerCase(request.getDbConnUrl()).contains("oracle")) {
                Class.forName("oracle.jdbc.driver.OracleDriver");
                foundDriver = true;
            }
            else if (StringHelper.toLowerCase(request.getDbConnUrl()).contains("sqlserver")) {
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
            }
        }
        catch (Exception e) {
            response.setMessage(e.getMessage());
            if (!Objects.isNull(connection)) {
                connection.close();
            }
        }
        return response;
    }    
    
    public AgentInfoListResponseDTO getAgentsInfo(String agentServer, String businessUnit, String mrpType) {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentsInfo(agentServer, businessUnit, mrpType);
        response.setAgentInfoList(agentsInfo);
        
        return response;
    }
    
}
