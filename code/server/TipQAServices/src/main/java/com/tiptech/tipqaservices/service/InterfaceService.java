// LINT_TAG 21485F16340F9DAEDE41D117DC9C03D11D762E16915BC0676B9967081A26D41F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.GBusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.StgBomDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgGtCalRecordDAO;
import com.tiptech.tipqadatamodel.dao.StgGtCalResultDAO;
import com.tiptech.tipqadatamodel.dao.StgGtCalStdUsedDAO;
import com.tiptech.tipqadatamodel.dao.StgNonconformDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelBumDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelBumJobDAO;
import com.tiptech.tipqadatamodel.dao.StgPoDistributionsDAO;
import com.tiptech.tipqadatamodel.dao.StgPoLineDAO;
import com.tiptech.tipqadatamodel.dao.StgReceiverDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialNumDAO;
import com.tiptech.tipqadatamodel.dao.StgVendorDAO;
import com.tiptech.tipqadatamodel.dao.StgWoCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgWoPickListDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderRouteHeaderDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.ActiveDirectoryAndDatabaseFieldMap;
import com.tiptech.tipqadatamodel.domain.ActiveDirectoryConfigurationObj;
import com.tiptech.tipqadatamodel.domain.AgentOptions;
import com.tiptech.tipqadatamodel.domain.ExternalClockData;
import com.tiptech.tipqadatamodel.domain.GAgentOptions;
import com.tiptech.tipqadatamodel.domain.GAgentOverwriteSettings;
import com.tiptech.tipqadatamodel.domain.GAgentServers;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.GHostSerialAssignments;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.InterfaceOptions;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAltItem;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgDepartment;
import com.tiptech.tipqadatamodel.domain.StgGageMaster;
import com.tiptech.tipqadatamodel.domain.StgGtCalRecord;
import com.tiptech.tipqadatamodel.domain.StgGtCalResult;
import com.tiptech.tipqadatamodel.domain.StgGtCalStdUsed;
import com.tiptech.tipqadatamodel.domain.StgGtTstStation;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgNcDetail;
import com.tiptech.tipqadatamodel.domain.StgNcHeader;
import com.tiptech.tipqadatamodel.domain.StgNcSerial;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.domain.StgReceiverStock;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgSnConfig;
import com.tiptech.tipqadatamodel.domain.StgSpecificCriteria;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoCustomer;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.dto.AgentAdministrationDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentMaintenanceGridDataQueryDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.AgentServersResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentTEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentTRIRoutingsOptions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.D365RestConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.DbConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeltekRestConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.EmailMsgResponseDTO;
import com.tiptech.tipqadatamodel.dto.FilterOptionsDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MrpTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsResponseDTO;
import com.tiptech.tipqadatamodel.dto.RefreshSendAndCompleteResponseAndBUDTO;
import com.tiptech.tipqadatamodel.dto.RestConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SoapConnectionRequestDTO;
import com.tiptech.tipqadatamodel.util.AESUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.SqlSecurityUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import com.tiptech.tipqaservices.dto.ActiveDirectoryStgTableMapReqDTO;
import com.tiptech.tipqaservices.dto.ActiveDirectoryStgTableMapRespDTO;
import com.tiptech.tipqaservices.dto.AgentEnableDisableRequestDTO;
import com.tiptech.tipqaservices.dto.AgentEnableDisableResponseDTO;
import com.tiptech.tipqaservices.dto.AgentsAdministrationRequestDTO;
import com.tiptech.tipqaservices.dto.AgentsAdministrationResponseDTO;
import com.tiptech.tipqaservices.dto.AgentsAdministrationSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AgnetMaintenanceGridDynamicColumnDTO;
import com.tiptech.tipqaservices.dto.ChangeAgentStatusRequestDTO;
import com.tiptech.tipqaservices.dto.CpwwsgenericmoduleServiceClientBaseResponseDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridColumnsRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridColumnsresponseDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridGenericDataDTO;
import com.tiptech.tipqaservices.dto.GetAgentOverwriteSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentOverwriteSettingsResponseDTO;
import com.tiptech.tipqaservices.dto.HostOrganizationMappingDTO;
import com.tiptech.tipqaservices.dto.ResendErroredEmailRequest;
import com.tiptech.tipqaservices.dto.SaveAgentGridMaintenanceDataRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateBusinessUnitRequestDTO;
import com.tiptech.tipqaservices.dto.SendEmailInfoDTO;
import com.tiptech.tipqaservices.dto.SmtpConnectionTestRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateHostOrganizationRequestDTO;
import com.tiptech.tipqaservices.interfaces.DeltekRestInterface;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import com.tiptech.tipqaservices.service.utils.DeltekRestServiceFactory;
import com.tiptech.tipqaservices.util.AgentUtil;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.ldap.core.AttributesMapper;
import org.springframework.ldap.core.LdapTemplate;
import org.springframework.ldap.core.support.LdapContextSource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClientException;

import javax.naming.NamingEnumeration;
import javax.naming.NamingException;
import javax.naming.directory.Attribute;
import javax.naming.directory.Attributes;
import java.io.IOException;
import java.lang.reflect.Field;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;
import static org.springframework.ldap.query.LdapQueryBuilder.query;

/**
 *
 * @author mob
 */
@Service(value = "InterfaceService")
@Scope("singleton")
public class InterfaceService {
    
    final static Logger logger = LogManager.getLogger(InterfaceService.class);

    final static DeltekRestServiceFactory deltekRestServiceFactory = new DeltekRestServiceFactory();
    
    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentStatusDAO agentStatusDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GBusinessUnitDAO gBusinessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private EmailMsgWebDAO emailMsgWebDAO;

    @Autowired
    private StgNonconformDAO stgNonconformDAO;

    @Autowired
    private StgGtCalRecordDAO stgGtCalRecordDAO;

    @Autowired
    private InterfaceTipQaToDeltekService interfaceTipQaToDeltekService;

    @Autowired
    private UserService userService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private ThreadExecutorService executorService;

    @Autowired
    NotificationService notificationService;

    @Autowired
    NotificationTemplateService notificationTemplateService;

    @Autowired
    OAuthTokenService oAuthTokenService;

    @Autowired
    StgBomDAO stgBomDAO;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;

    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;

    @Autowired
    private StgWoCustomerDAO stgWoCustomerDAO;

    @Autowired
    private StgSerialAssignDAO stgSerialAssignDAO;

    @Autowired
    private StgPoDistributionsDAO stgPoDistributionsDAO;

    @Autowired
    private StgSerialNumDAO stgSerialNumDAO;

    @Autowired
    private StgReceiverDAO stgReceiverDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private StgPoLineDAO stgPoLineDAO;


    @Autowired
    private StgVendorDAO stgVendorDAO;
    @Autowired
    private StgPersonnelBumDAO stgPersonnelBumDAO;

    @Autowired
    private StgPersonnelBumJobDAO stgPersonnelBumJobDAO;

    @Autowired
    private StgGtCalResultDAO stgGtCalResultDAO;
    private StgGtCalStdUsedDAO stgGtCalStdUsedDAO;

    @Autowired
    private FeatureFlagService featureFlagService;


    public InterfaceProfileToBuDTO getInterfaceProfile(String profileName, String businessUnit) throws SQLException {
        return interfaceDAO.getInterfaceProfile(profileName, businessUnit);
    }
    
    public InterfaceProfileListResponseDTO getInterfaceProfiles(Session session, String businessUnit) throws SQLException {
        InterfaceProfileListResponseDTO response = new InterfaceProfileListResponseDTO();
        
        List<InterfaceProfileToBuDTO> interfaceProfiles = session != null ?
                interfaceDAO.getInterfaceProfiles(session, businessUnit)
                : interfaceDAO.getInterfaceProfiles(businessUnit);

        response.setInterfaceProfileToBuDTO(interfaceProfiles);
        
        return response;
    }

    @Transactional
    public Boolean saveInterfaceProfile(InterfaceProfileRequestDTO request) throws Exception, SQLException, UnknownHostException, NamingException {

        String revisedBy = userInfo.getLoginId();
        if(request.isIsCreating() && interfaceDAO.getInterfaceProfile(request.getProfileName()) != null){
            throw new Exception("DUPLICATE_PROFILE_NAME");
        }
        Boolean response = interfaceDAO.saveInterfaceProfile(request, revisedBy);

        if(response && request.isIsCreating()){
            Session session = sessionFactory.getCurrentSession();
            GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit(), session);
            businessUnitService.handleAgentsDefaultData(businessUnit, session, request.getMrpType());
        }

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
    
    public static Connection getDbConnection(String dbType, String dbConnUrl, String schemaName, String schemaPassword) throws Exception {
        // Validate and sanitize the connection URL to prevent Connection String Injection
        SqlValidationResult validationResult = SqlSecurityUtil.validateConnectionUrl(dbConnUrl);
        if (!validationResult.isValid()) {
            logger.error("Invalid database connection URL: {}", validationResult.getMessage());
            throw new SecurityException("Connection URL validation failed: " + validationResult.getMessage());
        }
        
        // Use the sanitized URL
        String sanitizedDbConnUrl = validationResult.getSanitizedQuery();
        
        Connection conn = null;
        Boolean foundDriver = false;
        try {
            if (sanitizedDbConnUrl.toLowerCase().contains("oracle")) {
                Class.forName("oracle.jdbc.driver.OracleDriver");
                foundDriver = true;
            } else if (sanitizedDbConnUrl.toLowerCase().contains("sqlserver")) {
                Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
                foundDriver = true;
            } else if (sanitizedDbConnUrl.toLowerCase().contains("ddhybrid")) {
                Class.forName("com.ddtek.jdbc.ddhybrid.DDHybridDriver");
                foundDriver = false;
                sanitizedDbConnUrl = HostConnectionUtils.addUserNamePasswordToConnectionUrl(sanitizedDbConnUrl,
                        schemaName, schemaPassword);
                conn = DriverManager.getConnection(sanitizedDbConnUrl);
            } else {
                logger.error("Unsupported database. DB Connection Url : " + sanitizedDbConnUrl);
            }
            if (foundDriver) {
                if(dbType.equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
                    // Note: encrypt=false is now handled in the sanitization method
                    if (!sanitizedDbConnUrl.toLowerCase().contains("encrypt=")) {
                        sanitizedDbConnUrl = sanitizedDbConnUrl + ";encrypt=false;";
                    }
                }
                conn = DriverManager.getConnection(sanitizedDbConnUrl, schemaName, schemaPassword);
            }
        }
        catch (SQLException e) {
            System.err.println("Unable to connect to database: " + e);
            Exception exception = new Exception(e);
            throw exception;
        }
        catch (ClassNotFoundException e){
            throw e;
        }
        
        return conn;
    }
    
    public BaseDTO testDbConnection(DbConnectionRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        Connection connection = null;
        try {
            connection = getDbConnection(request.getDbType(), request.getDbConnUrl(), request.getSchemaName(), request.getSchemaPassword());
            if (connection.isValid(0)) {
                response.setMessage("Connection Success!");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        catch (ClassNotFoundException e){
            response.setMessage(PropertyUtil.getString("PLEASE_COPY_THE_DRIVER_JAR_FILE_IN_CLASSPATH_AND_RESTART_SERVER"));
        }
        catch (Exception e) {
            response.setMessage(e.toString());
        }
        if (!isNull(connection)) {
            connection.close();
        }
        return response;
    }

    public BaseDTO testRestConnection(RestConnectionRequestDTO request) {
        BaseDTO response = new BaseDTO();
        InterfaceRestService restService = new InterfaceRestService();
        restService.addBasicAuthentication(request.getUsername(), request.getPassword());
        restService.setHttpServer(request.getWebServiceUrl());
        HttpStatus statusCode = null;
        String errorMesage = null;
        try {
            ResponseEntity<String> restResponse = restService.get(request.getTestUrl());
            statusCode = (HttpStatus) restResponse.getStatusCode();
        } catch (HttpStatusCodeException ex) {
            statusCode = (HttpStatus)ex.getStatusCode();
        } catch (Exception e) {
            errorMesage = e.getMessage();
        }
        if(statusCode == HttpStatus.OK) {
            response.setMessage("Connection Success!");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } else {
            if (statusCode != null) {
                response.setMessage(statusCode.value()  +": " + statusCode.getReasonPhrase());
            } else if (errorMesage != null) {
                response.setMessage("Connection Failed: " + errorMesage);
            }
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public BaseDTO testRestConnection(DeltekRestConnectionRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        DeltekRestInterface restService = deltekRestServiceFactory.getDeltekRestService(request.getErpProperties());
        HttpStatus statusCode = null;
        boolean authenticationSuccess = false;
        try {
            authenticationSuccess = restService.addAuthentication(request.getUsername(), request.getPassword(), request.getErpProperties());
        } catch (HttpStatusCodeException ex) {
            response.setMessage(ex.getMessage());
        } catch (IOException ex) {
            response.setMessage(ex.getMessage());
        } catch (RestClientException ex) {
            response.setMessage(ex.getMessage());
        }

        if(authenticationSuccess) {
            restService.setHttpServer(request.getWebServiceUrl());
            JsonNode responseJson = null;
            try {
                ObjectMapper objectMapper = new ObjectMapper();
                ObjectNode emptyJsonRequest = objectMapper.createObjectNode();
                ResponseEntity<String> restResponse = restService.post("/", emptyJsonRequest.toString());
                statusCode = (HttpStatus) restResponse.getStatusCode();
                responseJson = objectMapper.readTree(restResponse.getBody());
            } catch (HttpStatusCodeException ex) {
                statusCode = (HttpStatus) ex.getStatusCode();
            } catch (JsonParseException ex) {
                //If we come here than it means authentication is successful but request is not valid and it is ok
            } catch (IOException ex) {
                response.setMessage(ex.getMessage());
            }
            if(statusCode == HttpStatus.OK && (responseJson == null || responseJson.get("authenticated") != null && "true".equals(responseJson.get("authenticated").asText()))) {
                response.setMessage("Connection Success!");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            } else if(responseJson.get("authenticated") != null && "false".equals(responseJson.get("authenticated").asText())) {
                response.setMessage(responseJson.toString());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            } else {
                response.setMessage(statusCode.value()  +": " + statusCode.getReasonPhrase());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }

        return response;
    }

    public BaseDTO testD365RestConnection(D365RestConnectionRequestDTO request) {
        BaseDTO response = new BaseDTO();
        D365RestService restService = new D365RestService();
        boolean authenticationSuccess = false;
        try {
            authenticationSuccess = restService.addAuthentication(request.getErpProperties(), request.getWebServiceUrl());
        } catch (HttpStatusCodeException ex) {
            response.setMessage(ex.getMessage());
        } catch (IOException ex) {
            response.setMessage(ex.getMessage());
        } catch (RestClientException ex) {
            response.setMessage(ex.getMessage());
        }

        if(authenticationSuccess) {
            response.setMessage("Connection Success!");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } else if (restService.getError() != null){
            response.setMessage(restService.getError());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return response;
    }

    public AgentInfoListResponseDTO getAgentInfo(long pk) throws SQLException, IOException {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        List<AgentInfoDTO> agentInfoDTOList= interfaceDAO.getAgentsInfoByStatusPk(Collections.singletonList(pk));
        AgentInfoDTO agentStatus = agentInfoDTOList.isEmpty() ? null : agentInfoDTOList.get(0);
        
        List<AgentInfoDTO> agentsInfo = new ArrayList();
        agentsInfo.add(agentStatus);
        response.setAgentInfoList(agentsInfo);
        
        return response;
    }
    
    public AgentInfoListResponseDTO getAgentsInfo(String businessUnit, String serviceType) throws SQLException, IOException {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentsInfo(businessUnit, serviceType);
        response.setAgentInfoList(agentsInfo);
        
        return response;
    }
            
    public AgentInfoListResponseDTO getAgentDetail(String businessUnit, String agentType, String interfaceType, String serviceType) throws SQLException, IOException {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentDetail(businessUnit, agentType, interfaceType, serviceType);
        for(AgentInfoDTO agentInfoIterator  : agentsInfo){
            AgentOptions agentOptions = agentInfoIterator.getAgentOptions();
            if("CRONS".equals(agentInfoIterator.getMrpType()) && "EMAIL".equals(agentInfoIterator.getAgentType())) {
                agentOptions.tEmailOptions.smtpPwd =  agentOptions.tEmailOptions.decryptPassword(agentOptions.tEmailOptions.smtpPwd);
                if (agentOptions.tEmailOptions.oauthClientSecret != null && !agentOptions.tEmailOptions.oauthClientSecret.isEmpty()) {
                    // New records store AES-encrypted (all ASCII). Legacy records stored bit-shift-encrypted
                    // (contains non-ASCII chars that can be corrupted by DB charset encoding). Detect and migrate.
                    if (agentOptions.tEmailOptions.oauthClientSecret.chars().anyMatch(c -> c > 127)) {
                        // Legacy bit-shift format — decrypt to plain then AES-encrypt for transport
                        AESUtil aesUtil = new AESUtil();
                        String plainSecret = agentOptions.tEmailOptions.decryptPassword(agentOptions.tEmailOptions.oauthClientSecret);
                        agentOptions.tEmailOptions.oauthClientSecret = aesUtil.encrypt("passphrase", plainSecret);
                    }
                    // else: already AES-encrypted — pass through directly to the frontend
                }
                ObjectMapper mapper = new ObjectMapper();
                AgentTEmailOptions res = mapper.readValue((String)agentInfoIterator.getAgentOptionsString(), AgentTEmailOptions.class);
                res.tEmailOptions.smtpPwd = "";
                String jsonString = mapper.writeValueAsString(res);
                agentInfoIterator.setAgentOptionsString(jsonString);
            }
        }
        response.setAgentInfoList(agentsInfo);
        return response;
    }
    
    public EmailMsgResponseDTO getEmailMsg(String businessUnit) throws SQLException, IOException {
        EmailMsgResponseDTO response = new EmailMsgResponseDTO();
        List<GEmailMsgWeb> gEmailMsgs = emailMsgWebDAO.getEmailMsgWebs(null, businessUnit);
        response.setgEmailMsg(gEmailMsgs);
        return response;
    }
    
    public BaseDTO changeAgentStatus(ChangeAgentStatusRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        GAgentStatus status = request.getAgentStatusPk() > 0 ? agentStatusDAO.getStatusByPK(request.getAgentStatusPk()) : null;
        boolean isChangeStatus = true;
        
        boolean missingScheduleInformation = (Strings.isBlank(request.getScheduleType()) || Strings.isBlank(request.getScheduleInterval()));
        boolean agentIsRunning = ((status != null) && EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus()));
        boolean userTriesToActivate = ((request.getStatus() != null) && EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(request.getStatus()));

        if (userTriesToActivate && missingScheduleInformation) {
            response.setMessage("MISSING_SCHEDULE_INFORMATION");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else {
            if (agentIsRunning && EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(request.getStatus())) {
                response.setMessage("STOPPED_RUNNING_AGENT");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }

            Date nextStartTime = null;
            if (EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(request.getStatus())) {
                nextStartTime = com.tiptech.tipqadatamodel.util.AgentUtil.calculateNextRunTime(null, request.getScheduleType(), request.getScheduleInterval(), dateUtils.getCurrentBuTimeZoneDate(request.getBusinessUnit()));
            }
            
            if(isChangeStatus){
                interfaceDAO.updateAgentStatusForAgent(request.getAgentStatusPk(), request.getStatus(), nextStartTime, businessUnitDAO.getBuTimeZone(request.getBusinessUnit()));
            }          
        }

        return response;
    }
    
    public AgentInfoListResponseDTO updateHostOrganizationForAgents(UpdateHostOrganizationRequestDTO request) throws SQLException, IOException {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        for(HostOrganizationMappingDTO agent: request.getAgentList()) {
            interfaceDAO.updateAgentOptions(
                    agent.getInterfaceOptionsPk(),
                    agent.getInterfaceOptionsString(),
                    dateUtils.getCurrentUTCDate(),
                    userInfo.getLoginId()
            );
        }
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentsInfo(request.getBusinessUnit(), request.getServiceType());
        response.setAgentInfoList(agentsInfo);
        
        return response;
    }
    
    public UpdateAgentStatusViewResponseDTO saveAgentsInfo(UpdateAgentStatusViewRequestDTO request) throws SQLException, IOException, Exception {
        List<AgentInfoDTO> agentInfoDTOList = interfaceDAO.getAgentsInfoByStatusPk(Collections.singletonList(request.getAgentStatusPk()));
        AgentInfoDTO agentStatus = agentInfoDTOList.isEmpty() ? null : agentInfoDTOList.get(0);
        if(request.isUpdateVendorOptions() == true) {
            GBusinessUnit bu = gBusinessUnitDAO.getBusinessUnitObjectFromBUString(request.getCurrentBusinessUnit());

            if(request.getOraPurchaseSupplierOnly() == null) {
                request.setOraPurchaseSupplierOnly("F");
            }
            if(request.getOraDeleteSupplier() == null) {
                request.setOraDeleteSupplier("F");
            }
            if(request.getOraVendorSupplierOnly() == null) {
                request.setOraVendorSupplierOnly("F");
            }
            
            bu.setOraPurchaseSupplierOnly(request.getOraPurchaseSupplierOnly());
            bu.setOraDeleteSupplier(request.getOraDeleteSupplier());
            bu.setOraVendorSupplierOnly(request.getOraVendorSupplierOnly());
            SaveOrUpdateBusinessUnitRequestDTO saveBuRequestDto = new SaveOrUpdateBusinessUnitRequestDTO();
            bu.setIsCommentRevised("F");
            saveBuRequestDto.setBusinessUnitObj(bu);
            saveBuRequestDto.setIsUpdating(true);
            saveBuRequestDto.setIsDeleting(false);
            saveBuRequestDto.setIsCreating(false);
            businessUnitService.saveOrUpdateBusinessUnit(saveBuRequestDto);
            
            UpdateAgentStatusViewResponseDTO response = new UpdateAgentStatusViewResponseDTO();
            response.setCurrentBusinsessUnit(gBusinessUnitDAO.getBusinessUnitObjectFromBUString(request.getCurrentBusinessUnit()));
            return response;
        }
        if(agentStatus == null) {
            return new UpdateAgentStatusViewResponseDTO();
        }
        if(request.isUpdateSchedule() == true && request.getAgentOptions() != null && !request.getAgentOptions().isEmpty() && agentStatus.getAgentOptionsPk() != 0) {
            if("CRONS".equals(agentStatus.getMrpType()) && "EMAIL".equals(agentStatus.getAgentType())) {
                ObjectMapper mapper = new ObjectMapper();
                AgentTEmailOptions res = mapper.readValue((String)request.getAgentOptions(),  AgentTEmailOptions.class);
                res.tEmailOptions.smtpPwd = res.tEmailOptions.encryptPassword(res.tEmailOptions.smtpPwd);
                AgentOptions existingOptions = agentStatus.getAgentOptions();
                TEmailOptions existingEmail = (existingOptions != null) ? existingOptions.tEmailOptions : null;

                // Bug 2647011: when OAuth fields change on save, validate against Azure AD
                // before persisting so invalid creds can't be saved by clicking Save without
                // first clicking Test Connection. Uses the same cache-bypassing token fetch
                // as Test Connection so behavior is consistent.
                if ("OAUTH".equals(res.tEmailOptions.authMethod)
                        && oauthFieldsChanged(res.tEmailOptions, existingEmail)) {
                    String validationError = validateOAuthCredentials(res.tEmailOptions, existingEmail);
                    if (validationError != null) {
                        UpdateAgentStatusViewResponseDTO failResponse = new UpdateAgentStatusViewResponseDTO();
                        failResponse.setMessage(validationError);
                        return failResponse;
                    }
                }

                if (res.tEmailOptions.oauthClientSecret == null || res.tEmailOptions.oauthClientSecret.isEmpty()) {
                    // Secret not sent — preserve existing value from DB
                    if (existingEmail != null && existingEmail.oauthClientSecret != null) {
                        res.tEmailOptions.oauthClientSecret = existingEmail.oauthClientSecret;
                    }
                }
                // If non-empty: the frontend sent the AES-encrypted secret — store it directly in DB.
                // AES output is all-ASCII (hex + base64), so it is immune to DB charset encoding issues
                // that corrupted the old bit-shift format (which produced non-ASCII characters).
                String jsonString = mapper.writeValueAsString(res);
                request.setAgentOptions(jsonString);
            }
            
            if("CRONS".equals(agentStatus.getMrpType()) && "RIROUTINGS".equals(agentStatus.getAgentType())) {
                ObjectMapper mapper = new ObjectMapper();
                AgentTRIRoutingsOptions res = mapper.readValue((String)request.getAgentOptions(), AgentTRIRoutingsOptions.class);
                res.tRIRoutingsOptions.password = res.tRIRoutingsOptions.encryptPassword(res.tRIRoutingsOptions.password);
                String jsonString = mapper.writeValueAsString(res);
                request.setAgentOptions(jsonString);
            }
            interfaceDAO.updateAgentOptions(
                    agentStatus.getAgentOptionsPk(),
                    request.getAgentOptions(),
                    dateUtils.getCurrentUTCDate(),
                    userInfo.getLoginId()
            );
            AgentInfoDTO agentInfoDTO = fillUpAgentInfoDTOForScheduleInfo(agentStatus.getAgentType(),
                    agentStatus.getInterfaceType(), request.getAgentOptions());
            String scheduleType = AgentUtil.getScheduleType(agentInfoDTO);
            String scheduleInterval = AgentUtil.getScheduleInterval(agentInfoDTO);
            interfaceDAO.changeNextStartTimeForActivatedAgent(agentStatus.getAgentOptionsPk(), scheduleType, scheduleInterval,request.getBusinessUnit());
        }
        if(request.isUpdateOptions()== true && request.getInterfaceOptions()!= null && !request.getInterfaceOptions().isEmpty() && agentStatus.getInterfaceOptionsPk()!= 0) {
            interfaceDAO.updateAgentOptions(
                    agentStatus.getInterfaceOptionsPk(),
                    request.getInterfaceOptions(),
                    dateUtils.getCurrentUTCDate(),
                    userInfo.getLoginId()
            );
            //If Transaction Type (2) "Send Receiving DELIVER Transactions for Subinventory Locations" is selected, the force Business Unit parameter "Only Send Receiving..." to be checked
            InterfaceOptions interfaceOptions = agentStatus.jsonToTypeOptions(InterfaceOptions.class, request.getInterfaceOptions());
            if ( EnumTypes.MRP_TYPE.ORACLE.getValue().equals(agentStatus.getMrpType())
                    && EnumTypes.BACKGROUND_AGENT.RCEIVER_OUT.getValue().equals(agentStatus.getAgentType())
                    && (interfaceOptions.qaToOracleOptions.transactionOption == 2)) {
                interfaceDAO.updateBUCompletedTransParam(request.getBusinessUnit());
            }
        }
        UpdateAgentStatusViewResponseDTO response = new UpdateAgentStatusViewResponseDTO();
        List<AgentInfoDTO> agentInfoList = interfaceDAO.getAgentsInfoByStatusPk(Collections.singletonList(request.getAgentStatusPk()));
        response.setAgentInfo(agentInfoList.isEmpty() ? null : agentInfoList.get(0));
        
        if("CRONS".equals(response.getAgentInfo().getMrpType()) && "EMAIL".equals(response.getAgentInfo().getAgentType())) {
            AgentOptions agentOptions = response.getAgentInfo().getAgentOptions();
            agentOptions.tEmailOptions.smtpPwd = agentOptions.tEmailOptions.decryptPassword(agentOptions.tEmailOptions.smtpPwd);
            if (agentOptions.tEmailOptions.oauthClientSecret != null && !agentOptions.tEmailOptions.oauthClientSecret.isEmpty()) {
                // New records store AES-encrypted (all ASCII). Legacy records stored bit-shift-encrypted
                // (contains non-ASCII chars that can be corrupted by DB charset encoding). Detect and migrate.
                if (agentOptions.tEmailOptions.oauthClientSecret.chars().anyMatch(c -> c > 127)) {
                    // Legacy bit-shift format — decrypt to plain then AES-encrypt for transport
                    AESUtil aesUtil = new AESUtil();
                    String plainSecret = agentOptions.tEmailOptions.decryptPassword(agentOptions.tEmailOptions.oauthClientSecret);
                    agentOptions.tEmailOptions.oauthClientSecret = aesUtil.encrypt("passphrase", plainSecret);
                }
                // else: already AES-encrypted — pass through directly to the frontend
            }
            ObjectMapper mapper = new ObjectMapper();
            AgentTEmailOptions res = mapper.readValue((String)response.getAgentInfo().getAgentOptionsString(), AgentTEmailOptions.class);
            res.tEmailOptions.smtpPwd = "";
            String jsonString = mapper.writeValueAsString(res);
            response.getAgentInfo().setAgentOptionsString(jsonString);
        }
        return response;
    }

    private AgentInfoDTO fillUpAgentInfoDTOForScheduleInfo(String agentType, String interfaceType, String agentOptionsString) throws IOException, SQLException {
        AgentInfoDTO agentInfoDTO = new AgentInfoDTO();
        agentInfoDTO.setInterfaceType(interfaceType);
        agentInfoDTO.setAgentType(agentType);
        agentInfoDTO.setAgentOptions(agentInfoDTO.jsonToTypeOptions(AgentOptions.class, agentOptionsString));
        return  agentInfoDTO;
    }

    /**
     * Returns true if any OAuth credential field (clientId, tenantId, or the
     * plain-text client secret) differs from the existing DB value. When existing
     * is null (e.g. first-time OAuth save), any non-empty incoming value counts as
     * a change. An empty incoming secret means "preserve existing" and does NOT
     * count as a secret change.
     */
    private boolean oauthFieldsChanged(TEmailOptions incoming, TEmailOptions existing) {
        String existingClientId = (existing != null) ? existing.oauthClientId : null;
        String existingTenantId = (existing != null) ? existing.oauthTenantId : null;
        if (!java.util.Objects.equals(incoming.oauthClientId, existingClientId)) {
            return true;
        }
        if (!java.util.Objects.equals(incoming.oauthTenantId, existingTenantId)) {
            return true;
        }
        if (incoming.oauthClientSecret != null && !incoming.oauthClientSecret.isEmpty()) {
            // Frontend sends a non-empty AES-encrypted secret only when present in the form.
            // Compare plain text against existing (which may be AES or legacy bit-shift encrypted).
            String incomingPlain = new AESUtil().decrypt("passphrase", incoming.oauthClientSecret);
            String existingPlain = null;
            if (existing != null && existing.oauthClientSecret != null && !existing.oauthClientSecret.isEmpty()) {
                if (existing.oauthClientSecret.chars().anyMatch(c -> c > 127)) {
                    existingPlain = existing.decryptPassword(existing.oauthClientSecret);
                } else {
                    existingPlain = new AESUtil().decrypt("passphrase", existing.oauthClientSecret);
                }
            }
            if (!java.util.Objects.equals(incomingPlain, existingPlain)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Validates OAuth credentials by acquiring a fresh token from Azure AD.
     * Returns null on success or a user-facing error message on failure.
     *
     * Uses fetchTokenForTest() so the call bypasses the shared token cache —
     * identical behavior to Test Connection, ensuring a wrong secret can't be
     * masked by a valid token sitting in the cache.
     */
    private String validateOAuthCredentials(TEmailOptions incoming, TEmailOptions existing) {
        TEmailOptions validateOptions = new TEmailOptions();
        validateOptions.oauthClientId = incoming.oauthClientId;
        validateOptions.oauthTenantId = incoming.oauthTenantId;
        validateOptions.smtpUserName  = incoming.smtpUserName;
        if (incoming.oauthClientSecret != null && !incoming.oauthClientSecret.isEmpty()) {
            validateOptions.oauthClientSecret = incoming.oauthClientSecret;
        } else if (existing != null) {
            validateOptions.oauthClientSecret = existing.oauthClientSecret;
        }
        if (validateOptions.oauthClientSecret == null || validateOptions.oauthClientSecret.isEmpty()) {
            return "OAUTH_REQUIRED_FIELDS_MISSING";
        }
        try {
            oAuthTokenService.fetchTokenForTest(validateOptions);
            return null;
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return e.getMessage();
        } catch (Exception e) {
            return e.getMessage();
        }
    }

    public GetAgentOverwriteSettingsResponseDTO getAgentOverwriteSettings(GetAgentOverwriteSettingsRequestDTO req) {
        GetAgentOverwriteSettingsResponseDTO response = new GetAgentOverwriteSettingsResponseDTO();
        response.setOverwriteSettings(this.getAgentOverwriteSettings(req.getInterfaceType(), req.getAgentType(), req.getBusinessUnit(), req.getMrpType()));
        return response;
    }

    public List<GAgentOverwriteSettings> getAgentOverwriteSettings(String interfaceType, String agentType, String businessUnit, String mrpType) {
        List<GAgentOverwriteSettings> response = interfaceDAO.getAgentOverwriteSettings(interfaceType,
               agentType, businessUnit);
        // We need to get overwrite default settings and check to make sure no new items need to be added.
        if(response == null || response.isEmpty()) {
            response = new ArrayList<>();
        }

        List<GAgentOverwriteSettings> defaultSettings = getFormattedOverwriteSettings(getStagingDomainClassForAgent(agentType),
                interfaceType, agentType, businessUnit, mrpType,  getStagingKeyFieldForAgent(agentType));
        for(GAgentOverwriteSettings overwrite : defaultSettings) {
            if(!response.stream().anyMatch(item -> item.getOverwriteField().equals(overwrite.getOverwriteField()))) {
                response.add(overwrite);
            }
        }

        List<Pair<Class, String>> childDomains = getChildAgentClasses(agentType);
        for(Pair<Class, String> child : childDomains) {
            List<GAgentOverwriteSettings> defaultChildSettings = getFormattedOverwriteSettings(child.getLeft(), interfaceType, agentType, businessUnit, mrpType, child.getRight());
            for(GAgentOverwriteSettings overwrite : defaultChildSettings) {
                if(!response.stream().anyMatch(item -> item.getOverwriteField().equals(overwrite.getOverwriteField()))) {
                    response.add(overwrite);
                }
            }
        }
        return response;
    }

    
    public GetAgentOverwriteSettingsResponseDTO saveAgentOverwriteSettings(GetAgentOverwriteSettingsResponseDTO req) {
        GetAgentOverwriteSettingsResponseDTO response = new GetAgentOverwriteSettingsResponseDTO();
        interfaceDAO.saveOrUpdateObjectList(req.getOverwriteSettings());
        response.setOverwriteSettings(this.getAgentOverwriteSettings(req.getInterfaceType(), req.getAgentType(), req.getBusinessUnit(), req.getMrpType()));
        return response;
    }
    
    public BaseDTO testSMTPConnection(SmtpConnectionTestRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();

        /*
         * Detect OAuth vs Basic Auth by whether oauthClientId is populated.
         * The UI sends oauthClientId only when "Open Authorization" is selected.
         *
         * Spring Framework lesson: notificationService here is @Autowired — it is
         * a Spring-managed bean, so its own @Autowired fields (oAuthTokenService)
         * are fully injected and usable. This is why testOAuthSmtpConnection()
         * is an instance method on NotificationService and NOT static.
         */
        boolean isOAuth = request.getOauthClientId() != null
                && !request.getOauthClientId().isEmpty();

        if (isOAuth) {
            // Guard: an empty secret must not silently fall through to the Basic SMTP test.
            if (request.getOauthClientSecret() == null || request.getOauthClientSecret().isEmpty()) {
                response.setMessage("OAUTH_REQUIRED_FIELDS_MISSING");
                return response;
            }
            // Frontend sends the secret AES-encrypted — decrypt to plain text before passing on.
            AESUtil aesUtil = new AESUtil();
            request.setOauthClientSecret(aesUtil.decrypt("passphrase", request.getOauthClientSecret()));
            response.setMessage(notificationService.testOAuthSmtpConnection(request));
        } else {
            response.setMessage(NotificationService.testSmtpConnection(
                    request.getSmtpServer(),
                    Long.toString(request.getSmtpPort()),
                    request.getSmtpUsername(),
                    request.getSmtpPassword(),
                    request.isSmtpUserAuth(),
                    request.isSmtpUseTls()
            ));
        }
        return response;
    }

    public EmailMsgResponseDTO resendErroredEmail(ResendErroredEmailRequest request) throws Exception {
        EmailMsgResponseDTO response = new EmailMsgResponseDTO();
        List<GEmailMsgWeb> emailMsgList = emailMsgWebDAO.getEmailMsgWebs(request.getMsgId(), request.getBusinessUnit());
        GEmailMsgWeb emailMsg = null;
        if(emailMsgList != null && !emailMsgList.isEmpty()) {
            emailMsg = emailMsgList.get(0);
        }
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentDetail(request.getBusinessUnit(), "EMAIL", "CRONS", "CRONS");
        AgentInfoDTO agentInfo = null;
        if(agentsInfo != null && !agentsInfo.isEmpty()) {
            agentInfo = agentsInfo.get(0);
        }
        Date today = dateUtils.getCurrentUTCDate();
        if(emailMsg != null && agentInfo != null) {
            String commonMessage = "";
            if(emailMsg.getMessageText() != null) {
                commonMessage += emailMsg.getMessageText();
            }
            if(emailMsg.getMessageText2() != null) {
                commonMessage += emailMsg.getMessageText2();
            }
            String[] msgList = commonMessage.split("\n");
            commonMessage = msgList[0];
            
            String ccList = emailMsg.getCcEmailAddr();
            if (ccList == null) {
                ccList = "";
            } else {
                ccList = ccList.trim();
            }
            if (StringUtils.isNotEmpty(emailMsg.getCcEmailAddr2())) {
                ccList = ccList + (ccList.endsWith(";") ? "" : ";" ) + emailMsg.getCcEmailAddr2().trim();
                ccList = ccList.replaceAll(";", ",");
            }
        
            String successMessage = "Successfully Sent" + commonMessage.replace("Error Processing", "");
            String errorMsgHeader = commonMessage;
            TEmailOptions emailConfig = agentInfo.getAgentOptions().tEmailOptions;
            SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(emailMsg, emailConfig, errorMsgHeader, successMessage, today, true, false, false, true);
            EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService, notificationTemplateService, emailMsgWebDAO, oAuthTokenService);
            ExecutorService executor = executorService.getInstance();
            Future<Boolean> emailSendingFuture = executor.submit(emailSendingService);
            emailSendingFuture.get();
            List<GEmailMsgWeb> updatedMsgs = new ArrayList<>();
            updatedMsgs.add(emailInfoDTO.getEmailMsgWeb());
            response.setgEmailMsg(emailMsgList);
        }
        return response;
    }
    
    public GetAgentMaintenanceGridColumnsresponseDTO getAgentMaintenanceGridColumns(GetAgentMaintenanceGridColumnsRequestDTO req){
        GetAgentMaintenanceGridColumnsresponseDTO response = new GetAgentMaintenanceGridColumnsresponseDTO();
        if(req.getAgentType() != null) {
            List<List<AgnetMaintenanceGridDynamicColumnDTO>> columns = getAgentClasses(req);
            response.setColumns(columns);
        }
        return response;
    }
    
    public List<List<AgnetMaintenanceGridDynamicColumnDTO>> getAgentClasses(GetAgentMaintenanceGridColumnsRequestDTO req) {
        List<List<AgnetMaintenanceGridDynamicColumnDTO>> classes = new ArrayList();
        List<AgnetMaintenanceGridDynamicColumnDTO> columnsSet1;
        List<AgnetMaintenanceGridDynamicColumnDTO> columnsSet2;
        List<AgnetMaintenanceGridDynamicColumnDTO> columnsSet3;
        List<AgnetMaintenanceGridDynamicColumnDTO> columnsSet4;
        List<AgnetMaintenanceGridDynamicColumnDTO> columnsSet5;
        List<AgnetMaintenanceGridDynamicColumnDTO> columnsSet6;
        List<AgnetMaintenanceGridDynamicColumnDTO> columnsSet7;
        String agentType = req.getAgentType();
        String hostMrpType = req.getHostMrpType();
        String boundType = req.getBoundType();
        switch(agentType) {
            case "ASL":
                columnsSet1 = getAgentMaintenanceGridColumns(StgAsl.class,"asl");
                classes.add(columnsSet1);
                if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType)) {
                    columnsSet2 = getAgentMaintenanceGridColumns(StgAslStatus.class, "aslStatus");
                    classes.add(columnsSet2);
                }
                break;
            case "BOM":
                columnsSet1 = getAgentMaintenanceGridColumns(StgBomUpper.class,"bomUpperLevel");
                columnsSet2 = getAgentMaintenanceGridColumns(StgBomLower.class,"bomLowerLevel");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "Commodity":
                columnsSet1 = getAgentMaintenanceGridColumns(StgCommCode.class,"commCode");
                classes.add(columnsSet1);
                break;
            case "Contract":
            case "Project":
                columnsSet1 = getAgentMaintenanceGridColumns(StgProject.class,"project");
                classes.add(columnsSet1);
                break;
            case "Customer":
                columnsSet1 = getAgentMaintenanceGridColumns(StgCustomer.class,"customer");
                columnsSet2 = getAgentMaintenanceGridColumns(StgCustomerSites.class,"customerSites");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                if(!EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType)) {
                    columnsSet3 = getAgentMaintenanceGridColumns(StgCustomerSiteContacts.class, "customerSiteContacts");
                    classes.add(columnsSet3);
                }
                break;
            case "Department":
                columnsSet1 = getAgentMaintenanceGridColumns(StgDepartment.class, "department");
                classes.add(columnsSet1);
                break;
            case "ItemMaster":
                columnsSet1 = getAgentMaintenanceGridColumns(StgItemMaster.class,"itemMaster");
                classes.add(columnsSet1);
                if(!EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType)) {
                    columnsSet2 = getAgentMaintenanceGridColumns(StgAltItem.class, "altItem");
                    classes.add(columnsSet2);
                }
                break;
            case "Inventory":
                columnsSet1 = getAgentMaintenanceGridColumns(STGInventoryTransaction.class,"inventory");
                classes.add(columnsSet1);
                break;
            case "Personnel":
                columnsSet1 = getAgentMaintenanceGridColumns(StgPersonnel.class, "personnel");
                columnsSet2 = getAgentMaintenanceGridColumns(StgPersonnelBum.class, "personnelBum");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                if(EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType) || EnumTypes.MRP_TYPE.SAP.getValue().equals(hostMrpType)) {
                    columnsSet3 = getAgentMaintenanceGridColumns(StgPersonnelBumJob.class, "personnelBumJob");
                    classes.add(columnsSet3);
                }
                break;
            case "POLine":
                columnsSet1 = getAgentMaintenanceGridColumns(StgPoLineItem.class,"poLineItem");
                classes.add(columnsSet1);
                if(!EnumTypes.MRP_TYPE.SAP.getValue().equals(hostMrpType)) {
                    columnsSet2 = getAgentMaintenanceGridColumns(StgPoLineItemClause.class,"poLineItemClause");
                    classes.add(columnsSet2);
                }
                break;
            case "Receiver":
                columnsSet1 = getAgentMaintenanceGridColumns(StgReceiver.class,"receiver");
                columnsSet2 = getAgentMaintenanceGridColumns(StgSerialNum.class,"serialNum");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                if(EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType) || EnumTypes.MRP_TYPE.SAP.getValue().equals(hostMrpType)) {
                    columnsSet3 = getAgentMaintenanceGridColumns(StgReceiverDates.class, "receiverDates");
                    classes.add(columnsSet3);
                }
                break;
            case "RepairOrder":
                columnsSet1 = getAgentMaintenanceGridColumns(StgRepairOrder.class,"repairOrder");
                classes.add(columnsSet1);
                break;
            case "Routing":
                columnsSet1 = getAgentMaintenanceGridColumns(StgRouting.class,"routing");
                columnsSet2 = getAgentMaintenanceGridColumns(StgOperation.class,"operaion");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "SNAssign":
                columnsSet1 = getAgentMaintenanceGridColumns(StgSerialAssign.class, "stgSnTransStamp");
                classes.add(columnsSet1);
                break;
            case "Vendor":
                columnsSet1 = getAgentMaintenanceGridColumns(StgVendor.class,"vendor");
                columnsSet2 = getAgentMaintenanceGridColumns(StgVendorSites.class,"vendorSites");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "WorkOrder":
                columnsSet1 = getAgentMaintenanceGridColumns(StgWorkOrder.class,"workOrder");
                columnsSet2 = getAgentMaintenanceGridColumns(StgWorkOrderRouteHeader.class, "workOrderRouteHeader");
                columnsSet3 = getAgentMaintenanceGridColumns(StgWorkOrderOperationSteps.class,"workOrderOperationSteps");
                columnsSet4 = getAgentMaintenanceGridColumns(StgOperation.class,"operaion");
                columnsSet5 = getAgentMaintenanceGridColumns(StgWoPickList.class,"workOrderPickList");
                columnsSet6 = getAgentMaintenanceGridColumns(StgBomUpper.class,"woBomUpperLevel");
                columnsSet7 = getAgentMaintenanceGridColumns(StgBomLower.class,"bomLowerLevel");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                classes.add(columnsSet3);
                classes.add(columnsSet4);
                classes.add(columnsSet5);
                classes.add(columnsSet6);
                classes.add(columnsSet7);
                break;
            case "WorkCenter":
                columnsSet1 = getAgentMaintenanceGridColumns(StgWorkCenter.class, "workCenter");
                classes.add(columnsSet1);
                break;
            case "ReceiverStock":
                columnsSet1 = getAgentMaintenanceGridColumns(StgReceiverStock.class, "receiverStock");
                classes.add(columnsSet1);
                break;
            case "SpecificCriteria":
                columnsSet1 = getAgentMaintenanceGridColumns(StgSpecificCriteria.class, "specificCriteria");
                classes.add(columnsSet1);
                break;
            case "GtCalibration":
                columnsSet1 = getAgentMaintenanceGridColumns(StgGtCalRecord.class, "gtCalibration");
                classes.add(columnsSet1);
                columnsSet2 = getAgentMaintenanceGridColumns(StgGtCalResult.class, "gtCalibrationResult");
                classes.add(columnsSet2);
                columnsSet3 = getAgentMaintenanceGridColumns(StgGtCalStdUsed.class, "gtCalibrationStdUsed");
                classes.add(columnsSet3);
                break;
            case "SNConfig":
                columnsSet1 = getAgentMaintenanceGridColumns(StgSnConfig.class, "stgSnConfig");
                classes.add(columnsSet1);
                break;
            case "Gage":
                columnsSet1 = getAgentMaintenanceGridColumns(StgGageMaster.class, "stgGageMaster");
                classes.add(columnsSet1);
                columnsSet2 = getAgentMaintenanceGridColumns(StgGtTstStation.class, "stgGtTstStation");
                classes.add(columnsSet2);
                break;
            //OutBound Agents
            case "ASLOut":
                columnsSet1 = getAgentMaintenanceGridColumns(GHostVendorPartStatus.class,"vendorPartStatus");
                classes.add(columnsSet1);
                break;
            case "ReceiverOut":
                if("DELTEK".equalsIgnoreCase(hostMrpType)){
                    columnsSet1 = getAgentMaintenanceGridColumns(GHostTrans.class,"gHostTransDeltek");
                }else{
                columnsSet1 = getAgentMaintenanceGridColumns(GHostTrans.class,"gHostTrans");
                }
                columnsSet2 = getAgentMaintenanceGridColumns(GHostTransDisp.class,"gHostTransDisp");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "MaterialTransactions":
                columnsSet1 = getAgentMaintenanceGridColumns(GHostTrans.class,"gHostTransMaterialTransactions");
                columnsSet2 = getAgentMaintenanceGridColumns(GHostTransDisp.class,"gHostTransDispMaterialTransactions");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "Operation":
                if("out".equals(boundType)) {
                    columnsSet1 = getAgentMaintenanceGridColumns(GHostTrans.class,"gHostTransOperation");
                } else {
                    columnsSet1 = getAgentMaintenanceGridColumns(StgOperation.class,"operaion");
                }
                classes.add(columnsSet1);
                break;
            case "NC":
                columnsSet1 = getAgentMaintenanceGridColumns(StgNcHeader.class, "ncHeader");
                columnsSet2 = getAgentMaintenanceGridColumns(StgNcDetail.class,"ncDetail");
                columnsSet3 = getAgentMaintenanceGridColumns(StgNcSerial.class,"ncSerial");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                classes.add(columnsSet3);
                break;
            case "VendorApproval":
                columnsSet1 = getAgentMaintenanceGridColumns(GHostVendorStatus.class,"gHostVendorStatus");
                classes.add(columnsSet1);
                break;
            case "Manufacturing":
                columnsSet1 = getAgentMaintenanceGridColumns(GHostTrans.class,"gHostTransManufacturing");
                classes.add(columnsSet1);
                break;
            case "SNAssignOut":
                columnsSet1 = getAgentMaintenanceGridColumns(GHostSerialAssignments.class,"gHostSerialAssignments");
                classes.add(columnsSet1);
                break;
            case "POClause":
                columnsSet1 = getAgentMaintenanceGridColumns(StgClauseCode.class,"poClause");
                classes.add(columnsSet1);
                break;
            //Cron Scheduler
            case "LaborDataSync":
                columnsSet1 = getAgentMaintenanceGridColumns(ExternalClockData.class,"externalClockData");
                classes.add(columnsSet1);
                break;
            default:
                break;
        }
        return classes;
    }
    
    
    public List<String> getIgnoredColumnsForAgentMaintenance(String tableType) {
        List<String> ignoredColumns;
        switch(tableType) {
            case "asl":
               ignoredColumns = new ArrayList() {
                    {
                        add("rStatus");
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                    }
               };
               break;
            case "aslStatus":
                ignoredColumns = new ArrayList() {
                    {
                        add("rStatus");
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                    }
                };
                break;
            case "bomUpperLevel":
                ignoredColumns = new ArrayList() {
                    {
                        add("workOrder");
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                    }
                };
                break;
            case "bomLowerLevel":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                    }
                };
                break;
            case "commCode":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                    }
                };
                break;
            case "project":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                    }
                };
                break;
            case "customer":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "department":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "customerSites":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "customerSiteContacts":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "itemMaster":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "personnel":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                        add("stgPersonnelPk");
                    }
                };
                break;
            case "personnelBum":
                ignoredColumns = new ArrayList();
                break;
            case "personnelBumJob":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                        add("hostOrganization");
                    }
                };
                break;
            case "poLineItem":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "poLineItemClause":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "receiver":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                        add("custom1");
                        add("custom2");
                        add("custom3");
                    }
                };
                break;
            case "serialNum":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "receiverDates":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostLastModifiedDate");
                        add("transType");
                    }
                };
                break;
            case "repairOrder":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "operaion":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                        add("lastUpdateDate");
                    }
                };
                break;
            case "routing":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                        add("routingSequenceId");
                    }
                };
                break;
            case "stgSnTransStamp":
                ignoredColumns = new ArrayList() {
                    {
                        add("hostMrpType");
                        add("hostLastImportDate");
                        add("businessUnit");
                    }
                };
                break;
            case "vendor":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "vendorSites":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "workCenter":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "workOrder":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "workOrderOperationSteps":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                    }
                };
                break;
            case "workOrderPickList":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "woBomUpperLevel":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostLastImportDate");
                        add("hostLastModifiedDate");
                        add("hostMrpType");
                    }
                };
                break;
            case "vendorPartStatus":
                ignoredColumns = new ArrayList() {
                    {
                        add("GHostVendorPartStatusPk");
                    }
                };
                break;
            case "vendorCommodityStatus":
                ignoredColumns = new ArrayList() {
                    {
                        add("GHostVendorCommStatusPk");
                    }
                };
                break;
            case "gHostTrans":
                ignoredColumns = new ArrayList(){
                    {
                        add("GHostTransPk");
                        add("costpointQcInspectId");
                    }
                };
                break;
            case "gHostTransDeltek":
                ignoredColumns = new ArrayList(){
                    {
                        add("GHostTransPk");
                    }
                };
                break;
            case "gHostTransDisp":
                ignoredColumns = new ArrayList(){
                    {
                        add("gHostTransPk");
                        add("GHostTransDispPk");
                    }
                };
                break;
            case "snTransactions":
                ignoredColumns = new ArrayList() {
                    {
                        add("stgSnTransactionsId");
                        add("hostMrpType");
                    }
                };
                break;
            case "lotTransactions":
                ignoredColumns = new ArrayList() {
                    {
                        add("stgLotTransactionsId");
                        add("hostMrpType");
                    }
                };
                break;
            case "gHostTransOperation":
                ignoredColumns = new ArrayList() {
                    {
                        add("GHostTransPk");
                        add("hostOrderNumber");
                        add("qtyMrb");
                        add("location");
                        add("transId");
                        add("inspId");
                        add("inspBy");
                        add("ncsn");
                        add("partRevision");
                        add("hostOrganization");
                        add("hostPoKey");
                        add("lineNumber");
                        add("useInvtAbbrv");
                        add("personnelId");
                        add("locationAccept");
                        add("locationMrb");
                        add("locationReject");
                        add("reasonCdReject");
                        add("qtyDestroyed");
                        add("ardNumber");
                        add("hostInspId");
                        add("origLotQty");
                        add("autoReceivedMethod");
                        add("ncSummary");
                        add("partNumber");
                        add("ncnumber");
                        add("hostQtyAccepted");
                        add("hostQtyRejected");
                        add("hostQtyScrap");
                        add("hostQtyMrb");
                        add("hostQtyDestroyed");
                        add("costpointQcInspectId");
                        add("ncReferenceDoc");
                        add("receiptLine");
                        add("operationStatus");
                        add("opControlInspection");
                        add("opControlManufacturing");
                        add("opControlOsp");
                        add("paymentDisp");
                        add("locationScrap");
                        add("locationDit");
                        add("holdStatus");
                        add("dateModified");
                        add("mfgCageCode");
                        add("inspOrigin");
                        add("locationAcceptBin");
                        add("locationRejectBin");
                        add("locationMrbBin");
                        add("locationScrapBin");
                        add("locationDitBin");
                        add("taskId");
                        add("projectId");
                        add("locatorId");

                    }  
                };
                break;
            case "gHostTransMaterialTransactions":
                ignoredColumns = new ArrayList(){
                    {
                        add("GHostTransPk");
                        add("qtyRejected");
                        add("qtyScrap");
                        add("qtyMrb");
                        add("location");
                        add("inspId");
                        add("ncsn");
                        add("hostOrganization");
                        add("hostPoKey");
                        add("lineNumber");
                        add("useInvtAbbrv");
                        add("locationMrb");
                        add("locationReject");
                        add("reasonCdReject");
                        add("reasonCdScrap");
                        add("qtyDestroyed");
                        add("ardNumber");
                        add("hostInspId");
                        add("origLotQty");
                        add("operationCode");
                        add("autoReceivedMethod");
                        add("ncSummary");
                        add("ncnumber");
                        add("hostQtyAccepted");
                        add("hostQtyRejected");
                        add("hostQtyScrap");
                        add("hostQtyMrb");
                        add("hostQtyDestroyed");
                        add("costpointQcInspectId");
                        add("stepOrderSub");
                        add("ncReferenceDoc");
                        add("receiptLine");
                        add("operationStatus");
                        add("opControlInspection");
                        add("opControlManufacturing");
                        add("opControlOsp");
                        add("paymentDisp");
                        add("locationScrap");
                        add("locationDit");
                        add("holdStatus");
                        add("dateModified");
                        add("mfgCageCode");
                        add("inspOrigin");
                        add("locationAcceptBin");
                        add("locationRejectBin");
                        add("locationMrbBin");
                        add("locationScrapBin");
                        add("locationDitBin");
                    }
                };
                break;
            case "gHostTransDispMaterialTransactions":
                ignoredColumns = new ArrayList(){
                    {
                        add("gHostTransPk");
                        add("GHostTransDispPk");
                        add("dateCode");
                        add("disposition");
                        add("hostInspId");
                        add("hostSerialLotSubKey");
                        add("hostTransQty");
                        add("ncnumber");
                        add("ardNumber");
                        add("systemLot");
                        add("paymentDisp");
                        add("ncsn");
                        add("dateModified");
                        add("heatCode");
                        add("inspId");
                        add("traceCode");
                    }
                };
                break;
            case "ncHeader":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "ncDetail":
                ignoredColumns = new ArrayList() {
                    {
                        add("rStatus");
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                    }
                };
                break;
            case "ncSerial":
                ignoredColumns = new ArrayList() {
                    {
                        add("rStatus");
                        add("businessUnit");
                        add("hostImportedAt");
                        add("hostModifiedAt");
                        add("hostMrpType");
                    }
                };
                break;
            case "specificCriteria":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "stgSnConfig":
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                    }
                };
                break;
            case "gHostTransManufacturing":
                ignoredColumns = new ArrayList() {
                    {
                        add("GHostTransPk");
                        add("hostOrderNumber");
                        add("qtyMrb");
                        add("location");
                        add("inspId");
                        add("inspBy");
                        add("ncsn");
                        add("partRevision");
                        add("hostPoKey");
                        add("lineNumber");
                        add("useInvtAbbrv");
                        add("locationAccept");
                        add("locationMrb");
                        add("locationReject");
                        add("reasonCdReject");
                        add("reasonCdScrap");
                        add("qtyDestroyed");
                        add("ardNumber");
                        add("hostInspId");
                        add("origLotQty");
                        add("autoReceivedMethod");
                        add("ncSummary");
                        add("ncnumber");
                        add("hostQtyRejected");
                        add("hostQtyScrap");
                        add("hostQtyMrb");
                        add("hostQtyDestroyed");
                        add("costpointQcInspectId");
                        add("ncReferenceDoc");
                        add("receiptLine");
                        add("opControlInspection");
                        add("opControlManufacturing");
                        add("opControlOsp");
                        add("paymentDisp");
                        add("locationScrap");
                        add("locationDit");
                        add("holdStatus");
                        add("mfgCageCode");
                        add("inspOrigin");
                        add("locationAcceptBin");
                        add("locationRejectBin");
                        add("locationMrbBin");
                        add("locationScrapBin");
                        add("locationDitBin");
                        add("taskId");
                        add("projectId");
                        add("locatorId");
                    }
                };
                break;
            case "gHostSerialAssignments":
                ignoredColumns = new ArrayList() {
                    {
                        add("GHostSerialAssignmentsPk");
                    }
                };
                break;
            case "gHostVendorStatus":
                ignoredColumns = new ArrayList() {
                    {
                        add("GHostVendorStatusPk");
                        add("gHostVendorStatusPk");
                    }
                };
                break;
            case "gtCalibration":
                ignoredColumns = new ArrayList() {
                    {
                        add("fileAttachment");
                        add("fileAttachmentBlob");
                    }
                };
                break;
            case "poClause":
                ignoredColumns = new ArrayList() {
                    {
                        add("fileAttachment");
                        add("fileAttachmentBlob");
                        add("clauseTextClob");
                    }
                };
                break;
            case "altItem":
                ignoredColumns = new ArrayList(){
                    {
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostLastModifiedDate");
                        add("hostLastImportDate");
                        add("hostOrganization");
                    }
                };
                break;
            case "inventory":
                ignoredColumns = new ArrayList() {
                    {
                        add("stgInvTransactionId");
                        add("hostMrpType");
                    }
                };
                break;
            case "externalClockData":
                ignoredColumns = new ArrayList() {
                    {
                        add("externalClockDataPk");
                        add("isLocked");
                        add("errorMsg");
                    }
                };
                break;
            default:
                ignoredColumns = new ArrayList();
                break;
        }
        ignoredColumns.add("savedClassProperties");
        ignoredColumns.add("logger");
        return ignoredColumns;
    }
    
    public List<String> getNonEditableColumnForAgentMaintenance(String tableType) {
        List<String> nonEditableColumns = new ArrayList<>(80);
        nonEditableColumns.add("VNumber");
        nonEditableColumns.add("agentStat");
        nonEditableColumns.add("bomLowerId");
        nonEditableColumns.add("bomUpperId");
        nonEditableColumns.add("businessUnit");
        nonEditableColumns.add("clauseCodeId");
        nonEditableColumns.add("commCodeId");
        nonEditableColumns.add("customerId");
        nonEditableColumns.add("customerSiteContactsId");
        nonEditableColumns.add("customerSitesId");
        nonEditableColumns.add("dateModified");
        nonEditableColumns.add("departmentId");
        nonEditableColumns.add("detailId");
        nonEditableColumns.add("detailSnId");
        nonEditableColumns.add("errorCode");
        nonEditableColumns.add("errorMsg");
        nonEditableColumns.add("errorMsg");
        nonEditableColumns.add("fileAttachment");
        nonEditableColumns.add("fileAttachmentBlob");
        nonEditableColumns.add("fromHost");
        nonEditableColumns.add("headerId");
        nonEditableColumns.add("hostInspId");
        nonEditableColumns.add("hostLastImportDate");
        nonEditableColumns.add("hostLastModifiedDate");
        nonEditableColumns.add("hostMrpType");
        nonEditableColumns.add("hostTransDate");
        nonEditableColumns.add("id");
        nonEditableColumns.add("stgSerialAssignPk");
        nonEditableColumns.add("itemMasterId");
        nonEditableColumns.add("locatorId");
        nonEditableColumns.add("moduleCode");
        nonEditableColumns.add("operationId");
        nonEditableColumns.add("personnelBumId");
        nonEditableColumns.add("personnelBumJobId");
        if(tableType != "gHostTransDeltek" && tableType != "gHostTransMaterialTransactions") {
            nonEditableColumns.add("personnelId");
        }
        nonEditableColumns.add("picklistSeqNo");
        nonEditableColumns.add("poLineItemClauseId");
        nonEditableColumns.add("poLineItemId");
        nonEditableColumns.add("projectId");
        nonEditableColumns.add("qaOrderNumber");
        nonEditableColumns.add("rStatus");
        nonEditableColumns.add("receiverId");
        nonEditableColumns.add("repairOrderId");
        nonEditableColumns.add("routeCodeId");
        nonEditableColumns.add("serialNumId");
        nonEditableColumns.add("stgGageMasterPk");
        nonEditableColumns.add("stgGtCalRecordPk");
        nonEditableColumns.add("stgGtCalResultPk");
        nonEditableColumns.add("stgGtCalStdUsedPk");
        nonEditableColumns.add("stgPersonnelId");
        nonEditableColumns.add("stgReceiverDatesId");
        nonEditableColumns.add("stgReceiverStockId");
        nonEditableColumns.add("stgSnConfigId");
        nonEditableColumns.add("stgSpecificCriteriaId");
        nonEditableColumns.add("taskId");
        nonEditableColumns.add("transId");
        nonEditableColumns.add("transType");
        nonEditableColumns.add("transactionType");
        nonEditableColumns.add("transtat");
        nonEditableColumns.add("vendorId");
        nonEditableColumns.add("vendorSitesId");
        nonEditableColumns.add("whoModified");
        nonEditableColumns.add("woPickListId");
        nonEditableColumns.add("workCenterId");
        nonEditableColumns.add("workOrderId");
        nonEditableColumns.add("workOrderOperationStepsId");
        nonEditableColumns.add("agentStat");
        nonEditableColumns.add("errorCode");
        nonEditableColumns.add("errorMsg");
        nonEditableColumns.add("stgAltItemId");
        nonEditableColumns.add("transactionType");

        return nonEditableColumns;
    }
    
    public <T> List<AgnetMaintenanceGridDynamicColumnDTO> getAgentMaintenanceGridColumns(Class<T> domain, String tableType) {
        List<AgnetMaintenanceGridDynamicColumnDTO> columns =  new ArrayList();
        Field[] fieldsSet1 = (domain).getDeclaredFields();
        Class className = (domain).getSuperclass();
        List<Field> finalFieldsSet = new ArrayList<Field>(Arrays.asList(fieldsSet1));
        
        while(!className.getCanonicalName().contains("DomainBase")) {
            Field[] fieldsSet2 = className.getDeclaredFields();
            finalFieldsSet.addAll(Arrays.asList(fieldsSet2));
            className = className.getSuperclass();
        }
        List<String> removableWorkOrderFields = getIgnoredColumnsForAgentMaintenance(tableType);
        List <String> nonEditableWorkOrderFields = getNonEditableColumnForAgentMaintenance(tableType);
        for(Field field : finalFieldsSet) {
            if ("errorMsgClob".equals(field.getName())) {
                continue;
            }
            if(field != null && field.getName() != null && field.getName().endsWith("Clob")) {
                continue;
            }
            
            AgnetMaintenanceGridDynamicColumnDTO column = new AgnetMaintenanceGridDynamicColumnDTO();
            //todo remove
            logger.debug("add(\"" + field.getName() + "\");");
            if(!removableWorkOrderFields.contains(field.getName())) {
                column.setColumnName(field.getName());
                String dataType = field.getType().getSimpleName();
                if(("String").equalsIgnoreCase(dataType)){
                    column.setDataType("string");
                } else if(("long").equalsIgnoreCase(dataType)
                        || ("int").equals(dataType)
                        || ("double").equals(dataType)
                        || ("BigDecimal").equals(dataType)) {
                    column.setDataType("number");
                } else if(("Date").equalsIgnoreCase(dataType)) {
                    // TCS-2030 - setting Date datatype to datetime for gHostTransMaterialTransactions only for now.
                    //if (tableType.equals("gHostTransMaterialTransactions")) {
                    if (("gHostTransMaterialTransactions").equals(tableType)
                            || "externalClockData".equals(tableType)) {
                        column.setDataType("datetime");
                    } else {
                        column.setDataType("date");
                    }
                } else if(("Timestamp").equalsIgnoreCase(dataType)){
                    column.setDataType("datetime");
                }
                if (!"externalClockData".equals(tableType)) {
                    column.setIsEditable(!nonEditableWorkOrderFields.contains(field.getName()));
                }
                columns.add(column);
            }
        }
        return columns;
    }
    
    public GetAgentMaintenanceGridDataResponseDTO getAgentMaintenanceGridData(GetAgentMaintenanceGridDataRequestDTO request) {
        GetAgentMaintenanceGridDataResponseDTO response = new GetAgentMaintenanceGridDataResponseDTO();
        if(request.getAgentType() != null && request.getBoundType() != null) {
            String agentType = request.getAgentType();
            String hostMrpType = request.getHostMrpType();
            GetAgentMaintenanceGridGenericDataDTO gridResults = new GetAgentMaintenanceGridGenericDataDTO();
            boolean shouldShowAllRecords = interfaceDAO.isShowAllToggleEnabled(request.getFilteredStatuses());
            switch(agentType) {
                case "ASL":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "asl".equals(request.getParentTable())) {
                        List<StgAsl> stgAslData;
                        AgentMaintenanceGridDataQueryDTO<StgAsl> aslGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgAsl.class, request, true);
                        stgAslData = interfaceDAO.getStgGridDataByBuAndHostMrpType(aslGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(aslGridDataQueryDTO));
                        }
                        gridResults.setStgAslData(stgAslData);
                    } else if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType) &&
                            !StringHelper.isNullorEmpty(request.getParentTable()) && "aslStatus".equals(request.getParentTable())) {
                        List<StgAslStatus> stgAslStatusData;
                        AgentMaintenanceGridDataQueryDTO<StgAslStatus> aslStatusGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgAslStatus.class, request, true);
                        stgAslStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(aslStatusGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(aslStatusGridDataQueryDTO));
                        }
                        gridResults.setStgAslStatusData(stgAslStatusData);
                    }
                    break;
                case "BOM":
                    List<StgBomUpper> stgBomUpperData;
                    AgentMaintenanceGridDataQueryDTO<StgBomUpper> bomUpperGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgBomUpper.class, request, true);
                    FilterOptionsDTO bomUpperFilter = new FilterOptionsDTO("workOrder", "=", "string");
                    List<String> filterValues = new ArrayList<>();
                    filterValues.add("N/A");
                    filterValues.add(null);
                    bomUpperFilter.setStringValues(filterValues);
                    if (isNull(bomUpperGridDataQueryDTO.getFilterOptions())) {
                        List<FilterOptionsDTO> bomUpperFilterOptions = new ArrayList<>();
                        bomUpperFilterOptions.add(bomUpperFilter);
                        bomUpperGridDataQueryDTO.setFilterOptions(bomUpperFilterOptions);
                    } else {
                        bomUpperGridDataQueryDTO.getFilterOptions().add(bomUpperFilter);
                    }
                    stgBomUpperData = interfaceDAO.getStgGridDataByBuAndHostMrpType(bomUpperGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(bomUpperGridDataQueryDTO));
                    }
                    gridResults.setStgBomUpperData(stgBomUpperData);
                    if(shouldShowAllRecords || !stgBomUpperData.isEmpty()) {
                        List <FilterOptionsDTO> bomChildTableFilterOptions = new ArrayList<>();
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("bomUpperId", "=", "number");
                        List<Long> filterChildValues = stgBomUpperData.stream().map(StgBomUpper::getBomUpperId).collect(Collectors.toList());
                        childFilter.setNumberValues(filterChildValues);
                        AgentMaintenanceGridDataQueryDTO<StgBomLower> bomLowerGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgBomLower.class, request, false);
                        bomLowerGridDataQueryDTO.setHostMrpType(null);
                        bomChildTableFilterOptions.add(childFilter);
                        bomLowerGridDataQueryDTO.setFilterOptions(bomChildTableFilterOptions);
                        List<StgBomLower> stgBomLowerData = shouldShowAllRecords
                                ? interfaceDAO.getStgBomLowerWithOrphanData(bomLowerGridDataQueryDTO)
                                : interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(bomLowerGridDataQueryDTO);
                        gridResults.setStgBomLowerData(stgBomLowerData);
                    } else {
                        gridResults.setStgBomLowerData(new ArrayList<>());
                    }
                    break;
                case "Department":
                    List<StgDepartment> departmentsData;
                    AgentMaintenanceGridDataQueryDTO<StgDepartment> departmentGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgDepartment.class, request, true);
                    departmentsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(departmentGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(departmentGridDataQueryDTO));
                    }
                    gridResults.setStgDepartmentsData(departmentsData);
                    break;
                case "Commodity":
                    List<StgCommCode> stgCommCodeData;
                    AgentMaintenanceGridDataQueryDTO<StgCommCode> commCodeGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgCommCode.class, request, true);
                    stgCommCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(commCodeGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(commCodeGridDataQueryDTO));
                    }
                    gridResults.setStgCommCodeData(stgCommCodeData);
                    break;
                case "Contract":
                case "Project":
                    List<StgProject> stgProjectData;
                    AgentMaintenanceGridDataQueryDTO<StgProject> contractGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgProject.class, request, true);
                    stgProjectData = interfaceDAO.getStgGridDataByBuAndHostMrpType(contractGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(contractGridDataQueryDTO));
                    }
                    gridResults.setStgProjectData(stgProjectData);
                    break;
                case "Customer":
                    List<StgCustomer> stgCustomerData;
                    AgentMaintenanceGridDataQueryDTO<StgCustomer> customerGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgCustomer.class, request, true);
                    stgCustomerData = interfaceDAO.getStgGridDataByBuAndHostMrpType(customerGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(customerGridDataQueryDTO));
                    }
                    gridResults.setStgCustomerData(stgCustomerData);
                    if(shouldShowAllRecords || !stgCustomerData.isEmpty()) {
                        List <FilterOptionsDTO> customerChildTableFilterOptions = new ArrayList<>();
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("customerNumber", "=", "string");
                        List<String> filterChildValues = stgCustomerData.stream().map(StgCustomer::getCustomerNumber).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        AgentMaintenanceGridDataQueryDTO<StgCustomerSites> customerSitesGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgCustomerSites.class, request, false);
                        customerSitesGridDataQueryDTO.setHostMrpType(null);
                        customerChildTableFilterOptions.add(childFilter);
                        customerSitesGridDataQueryDTO.setFilterOptions(customerChildTableFilterOptions);
                        List<StgCustomerSites> stgCustomerSitesData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(customerSitesGridDataQueryDTO);
                        gridResults.setStgCustomerSitesData(stgCustomerSitesData);
                        if (!EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType)) {
                            AgentMaintenanceGridDataQueryDTO<StgCustomerSiteContacts> customerSitesContactsGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgCustomerSiteContacts.class, request, false);
                            customerSitesContactsGridDataQueryDTO.setHostMrpType(null);
                            customerSitesContactsGridDataQueryDTO.setFilterOptions(customerChildTableFilterOptions);
                            List<StgCustomerSiteContacts> stgCustomerSiteContactsData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(customerSitesContactsGridDataQueryDTO);
                            gridResults.setStgCustomerSiteContactsData(stgCustomerSiteContactsData);
                        }
                    }  else {
                        gridResults.setStgCustomerSitesData(new ArrayList<>());
                        gridResults.setStgCustomerSiteContactsData(new ArrayList<>());
                    }
                    break;
                case "ItemMaster":
                    if(!StringHelper.isNullorEmpty(request.getParentTable()) && "itemMaster".equals(request.getParentTable()) ) {
                        List<StgItemMaster> stgItemMasterData;
                        AgentMaintenanceGridDataQueryDTO<StgItemMaster> itemMasterGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgItemMaster.class, request, true);
                        stgItemMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(itemMasterGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(itemMasterGridDataQueryDTO));
                        }
                        gridResults.setStgItemMasterData(stgItemMasterData);
                    } else if( !StringHelper.isNullorEmpty(request.getParentTable()) && "altItem".equals(request.getParentTable()) && !EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType)){
                        List<StgAltItem> stgAltItemData;
                        AgentMaintenanceGridDataQueryDTO<StgAltItem> altItemGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgAltItem.class, request, false);
                        stgAltItemData = interfaceDAO.getStgGridDataByBuAndHostMrpType(altItemGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(altItemGridDataQueryDTO));
                        }
                        gridResults.setStgAltItemData(stgAltItemData);
                    }
                    break;
                case "Inventory":
                    List<STGInventoryTransaction> stgInvTransactionData;
                    AgentMaintenanceGridDataQueryDTO<STGInventoryTransaction> invTransactionGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(STGInventoryTransaction.class, request, true);
                    stgInvTransactionData = interfaceDAO.getStgGridDataByBuAndHostMrpType(invTransactionGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(invTransactionGridDataQueryDTO));
                    }
                    gridResults.setStgInvTransactionData(stgInvTransactionData);
                    break;
                case "Personnel":
                    List<StgPersonnel> stgPersonnelData;
                    AgentMaintenanceGridDataQueryDTO<StgPersonnel> personnelGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgPersonnel.class, request, true);
                    stgPersonnelData = interfaceDAO.getStgGridDataByBuAndHostMrpType(personnelGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(personnelGridDataQueryDTO));
                    }
                    gridResults.setStgPersonnelData(stgPersonnelData);
                    if(shouldShowAllRecords || !stgPersonnelData.isEmpty()) {
                        List <FilterOptionsDTO> personnelChildTableFilterOptions = new ArrayList<>();
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("personnelId", "=", "string");
                        List<String> filterChildValues = stgPersonnelData.stream().filter( stgPersonnel -> stgPersonnel.getPersonnelId() != null).
                                map(StgPersonnel::getPersonnelId).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        AgentMaintenanceGridDataQueryDTO<StgPersonnelBum> personnelBumGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgPersonnelBum.class, request, false);
                        personnelBumGridDataQueryDTO.setHostMrpType(null);
                        personnelChildTableFilterOptions.add(childFilter);
                        personnelBumGridDataQueryDTO.setFilterOptions(personnelChildTableFilterOptions);
                        List<StgPersonnelBum> stgPersonnelBumData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(personnelBumGridDataQueryDTO);
                        gridResults.setStgPersonnelBumData(stgPersonnelBumData);
                        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType) || EnumTypes.MRP_TYPE.SAP.getValue().equals(hostMrpType)) {
                            AgentMaintenanceGridDataQueryDTO<StgPersonnelBumJob> personnelBumJobGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgPersonnelBumJob.class, request, false);
                            personnelBumJobGridDataQueryDTO.setHostMrpType(null);
                            personnelBumJobGridDataQueryDTO.setFilterOptions(personnelChildTableFilterOptions);
                            List<StgPersonnelBumJob> stgPersonnelBumJobData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(personnelBumJobGridDataQueryDTO);
                            gridResults.setStgPersonnelBumJobData(stgPersonnelBumJobData);
                        }
                    }  else {
                        gridResults.setStgPersonnelBumData(new ArrayList<>());
                        gridResults.setStgPersonnelBumJobData(new ArrayList<>());
                    }
                    break;
                case "POLine":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "poLineItem".equals(request.getParentTable())) {
                        List<StgPoLineItem> stgPoLineItemData;
                        AgentMaintenanceGridDataQueryDTO<StgPoLineItem> poLineGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgPoLineItem.class, request, true);
                        stgPoLineItemData = interfaceDAO.getStgGridDataByBuAndHostMrpType(poLineGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(poLineGridDataQueryDTO));
                        }
                        gridResults.setStgPoLineItemData(stgPoLineItemData);
                    } else if(!EnumTypes.MRP_TYPE.SAP.getValue().equals(hostMrpType) &&
                            !StringHelper.isNullorEmpty(request.getParentTable()) && "poLineItemClause".equals(request.getParentTable())) {
                        List<StgPoLineItemClause> stgPoLineItemClauseData;
                        AgentMaintenanceGridDataQueryDTO<StgPoLineItemClause> poLineItemGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgPoLineItemClause.class, request, true);
                        stgPoLineItemClauseData = interfaceDAO.getStgGridDataByBuAndHostMrpType(poLineItemGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(poLineItemGridDataQueryDTO));
                        }
                        gridResults.setStgPoLineItemClauseData(stgPoLineItemClauseData);
                    }
                    break;
                case "Receiver":
                    List<StgReceiver> stgReceiverData;
                    AgentMaintenanceGridDataQueryDTO<StgReceiver> receiverGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgReceiver.class, request, true);
                    stgReceiverData = interfaceDAO.getStgGridDataByBuAndHostMrpType(receiverGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(receiverGridDataQueryDTO));
                    }
                    gridResults.setStgReceiverData(stgReceiverData);
                    if(shouldShowAllRecords || !stgReceiverData.isEmpty()) {
                        List<FilterOptionsDTO> receiverChildTablesFilterOptions = new ArrayList<>();
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("receiverNum", "=", "string");
                        List<String> filterChildValues = stgReceiverData.stream().map(StgReceiver::getReceiverNum).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        AgentMaintenanceGridDataQueryDTO<StgSerialNum> serialNumGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgSerialNum.class, request, false);
                        serialNumGridDataQueryDTO.setHostMrpType(null);
                        receiverChildTablesFilterOptions.add(childFilter);
                        serialNumGridDataQueryDTO.setFilterOptions(receiverChildTablesFilterOptions);
                        List<StgSerialNum> stgSerialNumData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(serialNumGridDataQueryDTO);
                        gridResults.setStgSerialNumData(stgSerialNumData);
                        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType) || EnumTypes.MRP_TYPE.SAP.getValue().equals(hostMrpType)) {
                            AgentMaintenanceGridDataQueryDTO<StgReceiverDates> receiverDatesGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgReceiverDates.class, request, false);
                            receiverDatesGridDataQueryDTO.setHostMrpType(null);
                            receiverDatesGridDataQueryDTO.setFilterOptions(receiverChildTablesFilterOptions);
                            List<StgReceiverDates> stgReceiverDatesData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(receiverDatesGridDataQueryDTO);
                            gridResults.setStgReceiverDatesData(stgReceiverDatesData);
                        }
                    }  else {
                        gridResults.setStgSerialNumData(new ArrayList<>());
                        gridResults.setStgReceiverDatesData(new ArrayList<>());
                    }
                    break;
                case "RepairOrder":
                    List<StgRepairOrder> stgRepairOrderData;
                    AgentMaintenanceGridDataQueryDTO<StgRepairOrder> repairOrderGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgRepairOrder.class, request, true);
                    stgRepairOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(repairOrderGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(repairOrderGridDataQueryDTO));
                    }
                    gridResults.setStgRepairOrderData(stgRepairOrderData);
                    break;
                case "Routing":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "operation".equals(request.getParentTable())) {
                        List<StgOperation> stgOperationData;
                        AgentMaintenanceGridDataQueryDTO<StgOperation> operationGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgOperation.class, request, true);
                        stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(operationGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(operationGridDataQueryDTO));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "routing".equals(request.getParentTable())) {
                        List<StgRouting> stgRouteCodeData;
                        AgentMaintenanceGridDataQueryDTO<StgRouting> routingGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgRouting.class, request, true);
                        stgRouteCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(routingGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(routingGridDataQueryDTO));
                        }
                        gridResults.setStgRouteCodeData(stgRouteCodeData);
                    }
                    break;
                case "SNAssign":
                    List<StgSerialAssign> snTransStampData;
                    AgentMaintenanceGridDataQueryDTO<StgSerialAssign> snAssignGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgSerialAssign.class, request, true);
                    snTransStampData = interfaceDAO.getStgGridDataByBuAndHostMrpType(snAssignGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(snAssignGridDataQueryDTO));
                    }
                    gridResults.setStgSnTransStampData(snTransStampData);
                    break;
                case "Vendor":
                    List<StgVendor> stgVendorData;
                    AgentMaintenanceGridDataQueryDTO<StgVendor> vendorGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgVendor.class, request, true);
                    stgVendorData = interfaceDAO.getStgGridDataByBuAndHostMrpType(vendorGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(vendorGridDataQueryDTO));
                    }
                    gridResults.setStgVendorData(stgVendorData);
                    if(shouldShowAllRecords || !stgVendorData.isEmpty()) {
                        List<FilterOptionsDTO> vendorChildTablesFilterOptions = new ArrayList<>();
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("vNumber", "=", "string");
                        List<String> filterChildValues = stgVendorData.stream().map(StgVendor::getVNumber).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        AgentMaintenanceGridDataQueryDTO<StgVendorSites> vendorSitesGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgVendorSites.class, request, false);
                        vendorSitesGridDataQueryDTO.setHostMrpType(null);
                        vendorChildTablesFilterOptions.add(childFilter);
                        vendorSitesGridDataQueryDTO.setFilterOptions(vendorChildTablesFilterOptions);
                        List<StgVendorSites> stgVendorSitesData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(vendorSitesGridDataQueryDTO);
                        gridResults.setStgVendorSitesData(stgVendorSitesData);
                    }  else {
                        gridResults.setStgVendorSitesData(new ArrayList<>());
                    }
                    break;
                case "WorkCenter":
                    List<StgWorkCenter> stgWorkCenterdata;
                    AgentMaintenanceGridDataQueryDTO<StgWorkCenter> workCenterGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgWorkCenter.class, request, true);
                    stgWorkCenterdata = interfaceDAO.getStgGridDataByBuAndHostMrpType(workCenterGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(workCenterGridDataQueryDTO));
                    }
                    gridResults.setStgWorkCenterData(stgWorkCenterdata);
                    break;
                case "WorkOrder":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "workOrder".equals(request.getParentTable())) {
                        List<StgWorkOrder> stgWorkOrderData;
                        AgentMaintenanceGridDataQueryDTO<StgWorkOrder> workOrderGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgWorkOrder.class, request, true);
                        stgWorkOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(workOrderGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(workOrderGridDataQueryDTO));
                        }
                        gridResults.setStgWorkOrderData(stgWorkOrderData);
                        if (shouldShowAllRecords || !stgWorkOrderData.isEmpty()) {
                            List<FilterOptionsDTO> workOrderChildTablesFilterOptions = new ArrayList<>();
                            FilterOptionsDTO childFilter = new FilterOptionsDTO("workOrder", "=", "string");
                            List<String> filterChildValues = stgWorkOrderData.stream().map(StgWorkOrder::getWorkOrder).collect(Collectors.toList());
                            childFilter.setStringValues(filterChildValues);
                            AgentMaintenanceGridDataQueryDTO<StgWorkOrderRouteHeader> workOrderRouterHeaderGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgWorkOrderRouteHeader.class, request, false);
                            workOrderChildTablesFilterOptions.add(childFilter);
                            workOrderRouterHeaderGridDataQueryDTO.setFilterOptions(workOrderChildTablesFilterOptions);
                            List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaderData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(workOrderRouterHeaderGridDataQueryDTO);
                            gridResults.setStgWorkOrderRouteHeaderData(stgWorkOrderRouteHeaderData);
                            AgentMaintenanceGridDataQueryDTO<StgWoPickList> workOrderPickListGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgWoPickList.class, request, false);
                            workOrderPickListGridDataQueryDTO.setFilterOptions(workOrderChildTablesFilterOptions);
                            List<StgWoPickList> stgWoPickListData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(workOrderPickListGridDataQueryDTO);
                            gridResults.setStgWoPickListData(stgWoPickListData);
                            AgentMaintenanceGridDataQueryDTO<StgBomUpper> workOrderBomUpperGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgBomUpper.class, request, false);
                            workOrderBomUpperGridDataQueryDTO.setFilterOptions(workOrderChildTablesFilterOptions);
                            List<StgBomUpper> stgWoBomUpperData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(workOrderBomUpperGridDataQueryDTO);
                            gridResults.setStgBomUpperData(stgWoBomUpperData);
                            if (shouldShowAllRecords || !stgWorkOrderRouteHeaderData.isEmpty()) {
                                List<FilterOptionsDTO> routerHeaderChildTableFilterOptions = new ArrayList<>();
                                FilterOptionsDTO childFilterForOperationStep = new FilterOptionsDTO("workOrderRouteHeaderId", "=", "number");
                                List<Long> filterChildValuesOperationStep = stgWorkOrderRouteHeaderData.stream().map(StgWorkOrderRouteHeader::getWorkOrderRouteHeaderId).collect(Collectors.toList());
                                childFilterForOperationStep.setNumberValues(filterChildValuesOperationStep);
                                AgentMaintenanceGridDataQueryDTO<StgWorkOrderOperationSteps> workOrderOperationStepsGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgWorkOrderOperationSteps.class, request, false);
                                routerHeaderChildTableFilterOptions.add(childFilterForOperationStep);
                                workOrderOperationStepsGridDataQueryDTO.setFilterOptions(routerHeaderChildTableFilterOptions);
                                workOrderOperationStepsGridDataQueryDTO.setHostMrpType(null);
                                List<StgWorkOrderOperationSteps> stgWorkOrderOperationStepData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(workOrderOperationStepsGridDataQueryDTO);
                                gridResults.setStgWorkOrderOperationSteps(stgWorkOrderOperationStepData);
                            } else {
                                gridResults.setStgWorkOrderOperationSteps(new ArrayList<>());
                            }
                            if (shouldShowAllRecords || !stgWoBomUpperData.isEmpty()) {
                                List<FilterOptionsDTO> bomChildTableFilterOptions = new ArrayList<>();
                                FilterOptionsDTO childFilterForBomLower = new FilterOptionsDTO("bomUpperId", "=", "number");
                                List<Long> filterChildValuesBom = stgWoBomUpperData.stream().map(StgBomUpper::getBomUpperId).collect(Collectors.toList());
                                childFilterForBomLower.setNumberValues(filterChildValuesBom);
                                AgentMaintenanceGridDataQueryDTO<StgBomLower> workOrderBomLowerGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgBomLower.class, request, false);
                                bomChildTableFilterOptions.add(childFilterForBomLower);
                                workOrderBomLowerGridDataQueryDTO.setFilterOptions(bomChildTableFilterOptions);
                                workOrderBomLowerGridDataQueryDTO.setHostMrpType(null);
                                List<StgBomLower> stgWorBomLowerData = shouldShowAllRecords
                                        ? interfaceDAO.getStgBomLowerWithOrphanData(workOrderBomLowerGridDataQueryDTO)
                                        : interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(workOrderBomLowerGridDataQueryDTO);
                                gridResults.setStgBomLowerData(stgWorBomLowerData);
                            } else {
                                gridResults.setStgBomLowerData(new ArrayList<>());
                            }
                        } else {
                            gridResults.setStgWorkOrderRouteHeaderData(new ArrayList<>());
                            gridResults.setStgWorkOrderOperationSteps(new ArrayList<>());
                            gridResults.setStgWoPickListData(new ArrayList<>());
                            gridResults.setStgBomUpperData(new ArrayList<>());
                            gridResults.setStgBomLowerData(new ArrayList<>());
                        }
                    }
                    else if (!StringHelper.isNullorEmpty(request.getParentTable()) && "operation".equals(request.getParentTable())) {
                        List<StgOperation> stgOperationData;
                        AgentMaintenanceGridDataQueryDTO<StgOperation> operationGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgOperation.class, request, true);
                        stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(operationGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(operationGridDataQueryDTO));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    }
                    break;
                case "ASLOut":
                    List<GHostVendorPartStatus> gHostVendorPartStatusData;
                    AgentMaintenanceGridDataQueryDTO<GHostVendorPartStatus> aslOutGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostVendorPartStatus.class, request, true);
                    gHostVendorPartStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(aslOutGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(aslOutGridDataQueryDTO));
                    }
                    gridResults.setgHostVendorPartStatusData(gHostVendorPartStatusData);
                    break;
                case "ReceiverOut":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTrans".equals(request.getParentTable())) {
                        List<GHostTrans> gHostTransData;
                        AgentMaintenanceGridDataQueryDTO<GHostTrans> receiverOutHostTransGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostTrans.class, request, true);
                        receiverOutHostTransGridDataQueryDTO.setModuleCode("RI");
                        receiverOutHostTransGridDataQueryDTO.setHostMrpType(null);
                        gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(receiverOutHostTransGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(receiverOutHostTransGridDataQueryDTO));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                        if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType)) {
                            if(shouldShowAllRecords || !gHostTransData.isEmpty()) {
                                List<FilterOptionsDTO> receiverOutChildTableFilterOptions = new ArrayList<>();
                                FilterOptionsDTO childFilter = new FilterOptionsDTO("qaOrderNumber", "=", "string");
                                List<String> filterChildValues = gHostTransData.stream().map(GHostTrans::getQaOrderNumber).collect(Collectors.toList());
                                childFilter.setStringValues(filterChildValues);
                                AgentMaintenanceGridDataQueryDTO<GHostTransDisp> receiverOutHostTransDispGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostTransDisp.class, request, false);
                                receiverOutChildTableFilterOptions.add(childFilter);
                                receiverOutHostTransDispGridDataQueryDTO.setFilterOptions(receiverOutChildTableFilterOptions);
                                receiverOutHostTransDispGridDataQueryDTO.setModuleCode("RI");
                                receiverOutHostTransDispGridDataQueryDTO.setHostMrpType(null);
                                List<GHostTransDisp> gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpTypeForSubAgents(receiverOutHostTransDispGridDataQueryDTO);
                                gridResults.setgHostTransDispData(gHostTransDispData);
                            }  else {
                                gridResults.setgHostTransDispData(new ArrayList<>());
                            }
                        }
                    } else if(!EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType) && !StringHelper.isNullorEmpty(request.getParentTable())
                            && "gHostTransDisp".equals(request.getParentTable())) {
                        List<GHostTransDisp> gHostTransDispData;
                        AgentMaintenanceGridDataQueryDTO<GHostTransDisp> receiverOutHostTransDispGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostTransDisp.class, request, true);
                        receiverOutHostTransDispGridDataQueryDTO.setModuleCode("RI");
                        receiverOutHostTransDispGridDataQueryDTO.setHostMrpType(null);
                        gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(receiverOutHostTransDispGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(receiverOutHostTransDispGridDataQueryDTO));
                        }
                        gridResults.setgHostTransDispData(gHostTransDispData);
                    }
                    break;
                case "VendorApproval":
                    List<GHostVendorStatus> gHostVendorStatusData;
                    AgentMaintenanceGridDataQueryDTO<GHostVendorStatus> vendorApprovalGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostVendorStatus.class, request, true);
                    vendorApprovalGridDataQueryDTO.setHostMrpType(null);
                    gHostVendorStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(vendorApprovalGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(vendorApprovalGridDataQueryDTO));
                    }
                    gridResults.setgHostVendorStatusData(gHostVendorStatusData);
                    break;
                case "Operation":
                    if ("out".equals(request.getBoundType())) {
                        List<GHostTrans> gHostTransData;
                        String moduleCode = "";
                        if(EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType)) {
                            moduleCode = "IP;SN;SFE";
                        } else if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType)) {
                            moduleCode = "SFE";
                        }
                        AgentMaintenanceGridDataQueryDTO<GHostTrans> operationHostTransDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostTrans.class, request, true);
                        operationHostTransDataQueryDTO.setModuleCode(moduleCode);
                        operationHostTransDataQueryDTO.setHostMrpType(null);
			            gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(operationHostTransDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(operationHostTransDataQueryDTO));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                    } else {
                        List<StgOperation> stgOperationData;
                        AgentMaintenanceGridDataQueryDTO<StgOperation> operationGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgOperation.class, request, true);
                        stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(operationGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(operationGridDataQueryDTO));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    }
                    break;
                case "MaterialTransactions":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTrans".equals(request.getParentTable())) {
                        List<GHostTrans> gHostTransData;
                        AgentMaintenanceGridDataQueryDTO<GHostTrans> materialTransactionHostTransGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostTrans.class, request, true);
                        materialTransactionHostTransGridDataQueryDTO.setModuleCode("TCM");
                        materialTransactionHostTransGridDataQueryDTO.setHostMrpType(null);
                        gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(materialTransactionHostTransGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(materialTransactionHostTransGridDataQueryDTO));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTransDisp".equals(request.getParentTable())) {
                        List<GHostTransDisp> gHostTransDispData;
                        AgentMaintenanceGridDataQueryDTO<GHostTransDisp> materialTransactionHostTransDispGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostTransDisp.class, request, true);
                        materialTransactionHostTransDispGridDataQueryDTO.setModuleCode("TCM");
                        materialTransactionHostTransDispGridDataQueryDTO.setHostMrpType(null);
                        gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(materialTransactionHostTransDispGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(materialTransactionHostTransDispGridDataQueryDTO));
                        }
                        gridResults.setgHostTransDispData(gHostTransDispData);
                    }
                    break;
                case "ReceiverStock":
                    List<StgReceiverStock> stgReceiverStockData;
                    AgentMaintenanceGridDataQueryDTO<StgReceiverStock> receiverStockGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgReceiverStock.class, request, true);
                    stgReceiverStockData = interfaceDAO.getStgGridDataByBuAndHostMrpType(receiverStockGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(receiverStockGridDataQueryDTO));
                    }
                    gridResults.setStgReceiverStockData(stgReceiverStockData);
                    break;
                case "SpecificCriteria":
                    List<StgSpecificCriteria> stgSpecificCriteriaData;
                    AgentMaintenanceGridDataQueryDTO<StgSpecificCriteria> specificCriteriaGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgSpecificCriteria.class, request, true);
                    stgSpecificCriteriaData = interfaceDAO.getStgGridDataByBuAndHostMrpType(specificCriteriaGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(specificCriteriaGridDataQueryDTO));
                    }
                    gridResults.setStgSpecificCriteriaData(stgSpecificCriteriaData);
                    break;
                case "GtCalibration":
                    List<StgGtCalRecord> stgGtCalRecordData;
                    AgentMaintenanceGridDataQueryDTO<StgGtCalRecord> stgGtCalRecordGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgGtCalRecord.class, request, true);
                    stgGtCalRecordData = interfaceDAO.getStgGridDataByBuAndHostMrpType(stgGtCalRecordGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(stgGtCalRecordGridDataQueryDTO));
                    }
                    List<Long> calRecordIds = stgGtCalRecordData.stream().map(StgGtCalRecord::getStgGtCalRecordId).collect(Collectors.toList());
                    List<StgGtCalResult> stgGtCalResultData = calRecordIds.size() > 0 ? stgGtCalRecordDAO.getCalResultChildrenData(calRecordIds, shouldShowAllRecords) : new ArrayList<>();
                    List<StgGtCalStdUsed> stgGtCalStdUsedData = calRecordIds.size() > 0 ? stgGtCalRecordDAO.getCalStdUsedChildrenData(calRecordIds, shouldShowAllRecords) : new ArrayList<>();
                    gridResults.setStgGtCalRecordData(stgGtCalRecordData);
                    gridResults.setStgGtCalResultData(stgGtCalResultData);
                    gridResults.setStgGtCalStdUsedData(stgGtCalStdUsedData);
                    break;
                case "SNConfig":
                     List<StgSnConfig> stgSnConfigData;
                    AgentMaintenanceGridDataQueryDTO<StgSnConfig> snConfigGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgSnConfig.class, request, true);
                     stgSnConfigData = interfaceDAO.getStgGridDataByBuAndHostMrpType(snConfigGridDataQueryDTO);
                     if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                         response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(snConfigGridDataQueryDTO));
                     }
                     gridResults.setStgSnConfigData(stgSnConfigData);
                     break;
                case "NC":
                    List<StgNcHeader> stgNcHeaderData;
                    AgentMaintenanceGridDataQueryDTO<StgNcHeader> ncHeaderGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgNcHeader.class, request, true);
                    stgNcHeaderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(ncHeaderGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(ncHeaderGridDataQueryDTO));
                    }
                    List<Long> headerIds = stgNcHeaderData.stream().map(StgNcHeader::getHeaderId).collect(Collectors.toList());
                    List<StgNcDetail> stgNcDetailData = headerIds.size() > 0 ? stgNonconformDAO.getStgDetails(headerIds, shouldShowAllRecords) : new ArrayList<>();
                    List<StgNcSerial> stgNcSerialData = headerIds.size() > 0 ? stgNonconformDAO.getStgSerials(headerIds, shouldShowAllRecords) : new ArrayList<>();
                    gridResults.setStgNcHeaderData(stgNcHeaderData);
                    gridResults.setStgNcDetailData(stgNcDetailData);
                    gridResults.setStgNcSerialData(stgNcSerialData);
                    break;
                case "Gage":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gage".equals(request.getParentTable())) {
                        List<StgGageMaster> stgGageMasterData;
                        AgentMaintenanceGridDataQueryDTO<StgGageMaster> gageMasterGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgGageMaster.class, request, true);
                        stgGageMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(gageMasterGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(gageMasterGridDataQueryDTO));
                        }
                        gridResults.setStgGageMasterData(stgGageMasterData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "gtTstStation".equals(request.getParentTable())) {
                        List<StgGtTstStation> stgGtTstStationData;
                        AgentMaintenanceGridDataQueryDTO<StgGtTstStation> gtTstStationGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgGtTstStation.class, request, true);
                        stgGtTstStationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(gtTstStationGridDataQueryDTO);
                        if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(gtTstStationGridDataQueryDTO));
                        }
                        gridResults.setStgGtTstStationData(stgGtTstStationData);
                    }
                    break;
                case "Manufacturing":
                    List<GHostTrans> gHostTransData;
                    AgentMaintenanceGridDataQueryDTO<GHostTrans> manufacturingGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostTrans.class, request, true);
                    manufacturingGridDataQueryDTO.setModuleCode("SFE");
                    manufacturingGridDataQueryDTO.setHostMrpType(null);
                    gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(manufacturingGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(manufacturingGridDataQueryDTO));
                    }
                    gridResults.setgHostTransData(gHostTransData);
                    break;
                case "SNAssignOut":
                    List<GHostSerialAssignments> gHostSerialAssignments;
                    AgentMaintenanceGridDataQueryDTO<GHostSerialAssignments> snAssignOutGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(GHostSerialAssignments.class, request, true);
                    snAssignOutGridDataQueryDTO.setHostMrpType(null);
                    gHostSerialAssignments = interfaceDAO.getStgGridDataByBuAndHostMrpType(snAssignOutGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(snAssignOutGridDataQueryDTO));
                    }
                    gridResults.setgHostSerialAssignments(gHostSerialAssignments);
                    break;
                case "POClause":
                    List<StgClauseCode> stgClauseCodeData;
                    AgentMaintenanceGridDataQueryDTO<StgClauseCode> stgClauseCodeDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(StgClauseCode.class, request, true);
                    stgClauseCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(stgClauseCodeDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(stgClauseCodeDataQueryDTO));
                    }
                    gridResults.setStgClauseCodeData(stgClauseCodeData);
                    break;
                //Cron Scheduler
                case "LaborDataSync":
                    List<ExternalClockData> externalClockDataList;
                    AgentMaintenanceGridDataQueryDTO<ExternalClockData> externalClockDataGridDataQueryDTO = prepareAgentMaintenanceGridDataQueryDTO(ExternalClockData.class, request, true);
                    externalClockDataList = interfaceDAO.getStgGridDataByBuAndHostMrpType(externalClockDataGridDataQueryDTO);
                    if (!isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(externalClockDataGridDataQueryDTO));
                    }
                    gridResults.setExternalClockDataList(externalClockDataList);
                    break;
                default:
                    break;
            }
            response.setGridData(gridResults);
        }
        return response;
    }
    
    
    public boolean saveOrUpdateAgentGridMaintenanceData(SaveAgentGridMaintenanceDataRequestDTO req){
        if(req.getAgentType() != null) {
            List<Object> objects = new ArrayList();
            objects = populateObjectAccordingtoAgentType(req);
            return interfaceDAO.saveOrUpdateObjectList(objects);
        }
        return false;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO testSoapMethod(SoapConnectionRequestDTO request) throws Exception {
        CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = null;
        try {

            List<AgentInfoDTO> angentInfoList = interfaceDAO.getAgentsInfo(request.getBusinessUnit(), request.getMrpType());

            AgentInfoDTO agentInfo = angentInfoList.stream()
                    .filter(item -> { return request.getAgentType().equals(item.getAgentType()); })
                    .collect(Collectors.toList()).get(0);

            soapResponse = interfaceTipQaToDeltekService.testSoapMethod(request.getCompanyId(),
                    request.getSystemName(), request.getWsTokenUserName(), request.getWsTokenPassword(), request.getWsTokenType(), request.getVendorId(), request.getSoapMethodXml(), agentInfo);

            if (soapResponse.getSuccess()) {
                soapResponse.setMessage("CONNECTION_SUCCESS_TO_SOAP");
                soapResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }else {
                soapResponse.setMessage("UNABLE_TO_CONNECT_TO_SOAP");
                soapResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        catch (Exception e) {
            soapResponse.setMessage(e.getMessage());
            soapResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return soapResponse;
    }

    public RefreshSendAndCompleteResponseAndBUDTO refreshSendCompleteInspectionEnabledAndBU(BaseRequestDTO request) throws Exception {
        RefreshSendAndCompleteResponseAndBUDTO responseObj = new RefreshSendAndCompleteResponseAndBUDTO();
        responseObj.setSendCompleteInspectionEnabled(interfaceDAO.getSendCompleteInspectionEnabled(request.getBusinessUnit()));
        responseObj.setBusinessUnitObj(userService.getBUObj(request.getBusinessUnit()));
        return responseObj;
    }


    public Class getStagingDomainClassForAgent(String agent) {
        switch(agent){
            case "ASL":
                return SrPartNumberStatus.class;
            case "BOM":
                return SnBomUpper.class;
            case "Commodity":
                return GCommCode.class;
            case "Customer":
                return GCustomer.class;
            case "Project":

            case "Contract":
                return GProject.class;
            case "ItemMaster":
                return GItemMaster.class;
            case "POLine":
                return RiPoLineItem.class;
            case "Vendor":
                return GVendor.class;
            case "WorkOrder":
                return GWorkOrders.class;
            case "Receiver":
                return RiRecord.class;
            case "RepairOrder":
                return GRepairOrders.class;
            case "Routing":
                return GRouteCode.class;
            case "Department":
                return GDepartments.class;
            case "Personnel":
                return TmPersonnel.class;
            case "NC":
                return Nonconform.class;
            case "SpecificCriteria":
                // Overwrite setting columns are needed to be populated from IpCriteria and RiCriteria tables.
                // But current implementation doesn't take columns from 2 tables, so we are taking
                // columns from StgSpecificCriteria table. Because Stg table contains columns from both base table
                return StgSpecificCriteria.class;
            case "GtCalibration":
                return GtCalRecord.class;
            case "SNConfig":
                return SnUpperLevel.class;
            case "Gage":
                return StgGageMaster.class;
            default:
                return null;
        }
    }

    public String getStagingKeyFieldForAgent(String agent) {
        switch(agent){
            case "ASL":
                return "SUPPLIER_NUMBER";
            case "BOM":
                return "ULSN";
            case "Commodity":
                return "COMM_REF_NUM";
            case "Customer":
                return "CUSTOMER_NUMBER";
            case "Contract":
                return "PROJECT";
            case "ItemMaster":
                return "PART_NUMBER";
            case "POLine":
                return "PO_NUMBER";
            case "Vendor":
                return "V_NUMBER";
            case "WorkOrder":
                return "WORK_ORDER";
            case "Receiver":
                return "RECEIVER_NUM";
            case "RepairOrder":
                return "REPAIR_NUMBER";
            case "Routing":
                return "ROUTE_CODE";
            case "Department":
                return "DEPT_NUMBER";
            case "Personnel":
                return "PERSONNEL_ID";
            case "NC":
                return "NCNUMBER";
            case "SpecificCriteria":
                return "CRIT_SN";
            case "GtCalibration":
                return "TOOL_NUM";
            case "SNConfig":
                return "ULSN";
            case "Gage":
                return "TOOL_NUM";
            default:
                return null;
        }
    }

    public Boolean ignoreColumnForOverwriteSettings(String columnName, String agentType) {
        Boolean response = false;
        if(columnName == null) {
            response = true;
        } else {
            List<String> ignoredColumns = new ArrayList<>();
            ignoredColumns.add("BUSINESS_UNIT");
            ignoredColumns.add("R_STATUS");
            ignoredColumns.add("TRANS_TYPE");
            ignoredColumns.add("HOST_LAST_MODIFIED_DATE");
            ignoredColumns.add("HOST_LAST_IMPORT_DATE");
            ignoredColumns.add("HOST_MRP_TYPE");
            ignoredColumns.add("HOST_ORGANIZATION");
            ignoredColumns.add("FROM_HOST");
            ignoredColumns.add("WHO_MODIFIED");
            ignoredColumns.add("MODIFIED_BY");
            ignoredColumns.add("DATE_MODIFIED");
            ignoredColumns.add("MODIFIED_DATE");
            ignoredColumns.add("DATE_REVISED");
            ignoredColumns.add("REVISED_BY");
            switch(agentType){
                case "BOM":
                    ignoredColumns.add("ATTACHMENT_GRP");
                    ignoredColumns.add("BUSINESS_UNIT");
                    ignoredColumns.add("CUSTOMER_REPORTABLE");
                    ignoredColumns.add("DATE_CODE");
                    ignoredColumns.add("ECP_NUMBER");
                    ignoredColumns.add("HEAT_CODE");
                    ignoredColumns.add("HOST_ITEMID");
                    ignoredColumns.add("ITEM_TYPE");
                    ignoredColumns.add("LIFE_CYCLE_DURATION");
                    ignoredColumns.add("LINE_REPLACEABLE_UNIT");
                    ignoredColumns.add("LL_COMPONENT_BOM_CONFIG_ID");
                    ignoredColumns.add("LL_COMPONENT_LN_NUMBER");
                    ignoredColumns.add("LL_COMPONENT_RELEASE");
                    ignoredColumns.add("LL_COMPONENT_TYPE");
                    ignoredColumns.add("LL_CUST_CODE");
                    ignoredColumns.add("LL_CUST_MTSN");
                    ignoredColumns.add("LL_MAKE_BUY");
                    ignoredColumns.add("LL_ORDER");
                    ignoredColumns.add("LL_PART_PLANNER");
                    ignoredColumns.add("LL_ULSN");
                    ignoredColumns.add("LLSN");
                    ignoredColumns.add("LOT_CODE");
                    ignoredColumns.add("PHANTOM_NEXT_ASSEMBLY");
                    ignoredColumns.add("RECEIVER_NUMBER");
                    ignoredColumns.add("SN_BOM_LOWER_PK");
                    ignoredColumns.add("SOFTWARE_REQUIRED");
                    ignoredColumns.add("SOFTWARE_TYPE");
                    ignoredColumns.add("STEP_ORDER_SUB");
                    ignoredColumns.add("STORED_UID");
                    ignoredColumns.add("TIME_CONTROLLED_ITEM");
                    ignoredColumns.add("TRACE_BY_DATE_CODE");
                    ignoredColumns.add("TRACE_BY_HEAT_CODE");
                    ignoredColumns.add("TRACE_BY_LOT_CODE");
                    ignoredColumns.add("TRACE_BY_RECEIVER_NUMBER");
                    ignoredColumns.add("TRACE_BY_SERIAL_NUMBER");
                    ignoredColumns.add("TRACE_BY_SHELF_LIFE");
                    ignoredColumns.add("TRACE_BY_TRACE_CODE");
                    ignoredColumns.add("TRACE_BY_UID");
                    ignoredColumns.add("TRACE_BY_WORK_ORDER");
                    ignoredColumns.add("TRACE_CODE");
                    ignoredColumns.add("UL_REV");
                    ignoredColumns.add("WORK_ORDER");
                case "Department":
                    ignoredColumns.add("DEPT_NUMBER");
                    break;
                case "NC":
                    ignoredColumns.add("ASSOC_RECEIVER_ADDED");
                    ignoredColumns.add("ASSOC_WORK_ORDER_ADDED");
                    ignoredColumns.add("CHECKED_IN_BY");
                    ignoredColumns.add("CHECKED_OUT_BY");
                    ignoredColumns.add("CHECKED_STATUS");
                    ignoredColumns.add("CUSTOMER_NCNUMBER");
                    ignoredColumns.add("DATE_CHECKED_IN");
                    ignoredColumns.add("DATE_CHECKED_OUT");
                    ignoredColumns.add("DATE_RELEASED");
                    ignoredColumns.add("DM_DOC_REV");
                    ignoredColumns.add("DUE_DATE");
                    ignoredColumns.add("ESCSN");
                    ignoredColumns.add("FRACAS_IDENTIFIER");
                    ignoredColumns.add("GT_COMM_REF_NUM");
                    ignoredColumns.add("HEAT_CODE");
                    ignoredColumns.add("HOLD_OPERATION_CODE");
                    ignoredColumns.add("HOLD_STEP_ORDER");
                    ignoredColumns.add("HOLD_STEP_ORDER_SUB");
                    ignoredColumns.add("LAST_ESC_LOGINID");
                    ignoredColumns.add("NC_DATE_APPR");
                    ignoredColumns.add("NC_DATE_CCA");
                    ignoredColumns.add("NC_DATE_DIS");
                    ignoredColumns.add("NC_DATE_PRE");
                    ignoredColumns.add("NC_DEPT_RESP");
                    ignoredColumns.add("NC_DOCUMENT_PRIORITY");
                    ignoredColumns.add("NC_FAIL_CHAIN");
                    ignoredColumns.add("NC_FAIL_CHAIN_LVL");
                    ignoredColumns.add("NC_MODEL_NUMBER");
                    ignoredColumns.add("NCNUMBER");
                    ignoredColumns.add("NCSN");
                    ignoredColumns.add("NEXT_ESC_DATE");
                    ignoredColumns.add("ORIGINATING_WORK_ORDER");
                    ignoredColumns.add("PART_EXTENDED_COST");
                    ignoredColumns.add("PATTERN_FORMAT");
                    ignoredColumns.add("PRODUCT_GROUP");
                    ignoredColumns.add("PRODUCT_SUBGROUP");
                    ignoredColumns.add("RELEASE_NUM");
                    ignoredColumns.add("RELEASED_BY");
                    ignoredColumns.add("REVISION");
                    ignoredColumns.add("REWORK_OPERATION_CODE");
                    ignoredColumns.add("REWORK_STEP_ORDER");
                    ignoredColumns.add("REWORK_STEP_ORDER_SUB");
                    ignoredColumns.add("SALES_ORDER_LINE_NUMBER");
                    ignoredColumns.add("SALES_ORDER_NUMBER");
                    ignoredColumns.add("SPLIT_FROM_NC");
                    ignoredColumns.add("STEP_ORDER");
                    ignoredColumns.add("STEP_ORDER_SUB");
                    ignoredColumns.add("TYPE_SR_CLASS");
                    ignoredColumns.add("TRACE_CODE");
                    ignoredColumns.add("SPLIT_FROM_NC");
                    break;
                // We need to ignore these fields for Specific Criteria because
                // we are using STG table for overwrite settings
                case "SpecificCriteria":
                    ignoredColumns.add("APPLIES_TO_IP");
                    ignoredColumns.add("APPLIES_TO_RI");
                    ignoredColumns.add("ERROR_CODE");
                    ignoredColumns.add("ERROR_MSG");
                    ignoredColumns.add("REQUIRE_REVISION");
                    ignoredColumns.add("STG_SPECIFIC_CRITERIA_ID");
                    break;
                case "GtCalibration":
                    ignoredColumns.add("GTSN");
                    ignoredColumns.add("TOOL_NUM");
                    ignoredColumns.add("CALIBRATION_COST");
                    ignoredColumns.add("GT_CAL_RECORD_PK");
                    ignoredColumns.add("COMM_REF_NUM");
                    break;
                case "Gage":
                    ignoredColumns.add("STG_GAGE_MASTER_PK");
                    ignoredColumns.add("COMM_REF_NUM");
                    break;
                default:
                    break;
            }
            response = ignoredColumns.contains(columnName);
            response = response || columnName.endsWith("_GRP");
            response = response || columnName.endsWith("_MTSN");
        }
        return response;
    }

    public Map<String, Long> getOverWriteSettings(Class className, String mrpType) {
        Map<String, Long> overWriteSettingsForColumn = new HashMap<>();
        List<String> columns = utilDAO.getColumnsForEntity(className);
        List<String> missingColumnsInERP = new ArrayList<>() ;
        //For Commodity, Customer, Department, All fields are populates


        if(className == SrPartNumberStatus.class) {
            missingColumnsInERP = getMissingColumnsInERPForAsl(mrpType);
        } else if(className == SnBomUpper.class) {
            missingColumnsInERP = getMissingColumnsInERPForBOMUpper(mrpType);
        } else if(className == SnBomLower.class) {
            missingColumnsInERP =  getMissingColumnsInERPForBOMLower(mrpType);
        } else if(className == GProject.class) {
            missingColumnsInERP = getMissingColumnsInERPForProject(mrpType);
        } else if(className == GItemMaster.class) {
            missingColumnsInERP = getMissingColumnsInERPForItemMaster(mrpType);
        } else if(className == TmPersonnel.class) {
            missingColumnsInERP = getMissingColumnsInERPForPersonnel(mrpType);
        } else if(className == RiPoLineItem.class) {
            missingColumnsInERP = getMissingColumnsInERPForPoLine(mrpType);
        } else if(className == RiRecord.class) {
            missingColumnsInERP = getMissingColumnsInERPForReceiver(mrpType);
        } else if(className == GRouteCode.class) {
            missingColumnsInERP = getMissingColumnsInERPForRouting(mrpType);
        } else if(className == GVendor.class) {
            missingColumnsInERP = getMissingColumnsInERPForVendor(mrpType);
        } else if(className == GWorkOrders.class) {
            missingColumnsInERP = getMissingColumnsInERPForWorkOrder(mrpType);
        }
        //..so on

        for(String columnName : columns) {
            String column = columnName.replace("\"", "");   //Remove the quotes, we need PART_NUMBER, not "PART_NUMBER"
            column = column.replace("[", "");       //Remove the [, we need PART_NUMBER, not [PART_NUMBER
            column = column.replace("]", "");       //Remove the ], we need PART_NUMBER, not PART_NUMBER]

            if(missingColumnsInERP.contains(column)) {
                overWriteSettingsForColumn.put(column, 2L); // 2 = Do Not Allow in overwrite setting. These columns are not populating form ERP
            } else {
                overWriteSettingsForColumn.put(column, 0L); // 0 = Allow
            }
        }
        if(className == RiRecord.class) {
            overWriteSettingsForColumn.put("CUSTOM1", 0L);
            overWriteSettingsForColumn.put("CUSTOM2", 0L);
            overWriteSettingsForColumn.put("CUSTOM3", 0L);
        }
        if(className == TmPersonnel.class && EnumTypes.MRP_TYPE.getType(mrpType).equals(EnumTypes.MRP_TYPE.TIPQA)) {
            overWriteSettingsForColumn.put("SECURITY_GROUPS", 0L);
        }
        return overWriteSettingsForColumn;
    }

    public List<String> getMissingColumnsInERPForProject(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[] {"TASK_ID", "TASK_NUMBER", "TASK_NAME", "USE_PROJ_MRB_APPR", "HOST_PROJECT_ID"};
                break;
            case ORACLE:
                //all fields are populated
                break;
            case SAP:
                missingColumns = new String[] {"TASK_ID", "TASK_NUMBER", "TASK_NAME", "USE_PROJ_MRB_APPR", "PRIORITY_RATING"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForItemMaster(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[]{"PATTERN_NUMBER", "PART_DESC2", "PART_GROUP","DESIGN_AUTHORITY", "TRACE_BY_HEAT_CODE",
                        "TRACE_BY_TRACE_CODE", "AUTO_GEN_SERIAL_NUMBER", "STARTING_SERIAL_NUMBER", "LAST_SERIAL_NUMBER_USED", "PART_FAMILY",
                        "PART_CRITICALITY_CODE", "ITEM_CFE_GFE", "PROPRIETARY", "COUNTRY_CODE", "TRACE_BY_UID", "DRAWING_NUMBER",
                        "TRACE_BY_WORK_ORDER", "CONFIGURATION_REQUIRED", "PRVNT_WO_CLOSE_OPEN_IP", "PRVNT_WO_CLOSE_OPEN_NC",
                        "PRVNT_WO_CLOSE_MISSING_CONFIG", "PRVNT_WO_CLOSE_INCOMP_CONFIG", "PRVNT_WO_CLOSE_DEVICE_CONFIG",
                        "PRVNT_WO_CLOSE_ROUTED_QTY", "ENDING_SERIAL_NUMBER", "TRACE_BY_SHELF_LIFE", "LIFE_CYCLE_DURATION",
                        "TIME_CONTROLLED_ITEM", "SOFTWARE_REQUIRED", "HAZMAT_CONTROLLED", "MSDS_NUMBER", "NATIONAL_STOCK_NUMBER",
                        "ITEM_TYPE", "SOFTWARE_TYPE", "LINE_REPLACEABLE_UNIT", "MSL_LEVEL", "PRODUCT_SUBGROUP", "COTS_ITEM", "EXTERNALLY_MANAGED", };
                break;
            case ORACLE:
                missingColumns = new String[]{"PATTERN_NUMBER", "BUSINESS_UNIT", "DESIGN_AUTHORITY", "TRACE_BY_HEAT_CODE",
                        "TRACE_BY_TRACE_CODE", "AUTO_GEN_SERIAL_NUMBER", "STARTING_SERIAL_NUMBER", "LAST_SERIAL_NUMBER_USED",
                        "PART_FAMILY", "PART_CRITICALITY_CODE", "ITEM_CFE_GFE", "PROPRIETARY", "COUNTRY_CODE", "TRACE_BY_UID",
                        "DRAWING_NUMBER", "TRACE_BY_WORK_ORDER", "CONFIGURATION_REQUIRED", "PRVNT_WO_CLOSE_OPEN_IP", "PRVNT_WO_CLOSE_OPEN_NC",
                        "PRVNT_WO_CLOSE_MISSING_CONFIG", "PRVNT_WO_CLOSE_INCOMP_CONFIG", "PRVNT_WO_CLOSE_DEVICE_CONFIG", "PRVNT_WO_CLOSE_ROUTED_QTY",
                        "ENDING_SERIAL_NUMBER", "LIFE_CYCLE_DURATION", "TIME_CONTROLLED_ITEM", "SOFTWARE_REQUIRED", "HAZMAT_CONTROLLED",
                        "MSDS_NUMBER", "NATIONAL_STOCK_NUMBER", "ITEM_TYPE", "SOFTWARE_TYPE", "LINE_REPLACEABLE_UNIT", "MSL_LEVEL",
                        "PRODUCT_SUBGROUP", "COTS_ITEM", "EXTERNALLY_MANAGED", "PROD_GROUP", };
                break;
            case SAP:
                missingColumns = new String[] {"PATTERN_NUMBER", "PART_GROUP", "TRACE_BY_DATE_CODE", "TRACE_BY_RECEIVER_NUMBER",
                        "MODEL_NUMBER", "RI_PLANNING_REQUIRED", "DESIGN_AUTHORITY","TRACE_BY_HEAT_CODE", "TRACE_BY_TRACE_CODE", "AUTO_GEN_SERIAL_NUMBER",
                        "STARTING_SERIAL_NUMBER", "LAST_SERIAL_NUMBER_USED", "SERIAL_NUMBER_UNIQUENESS", "PART_FAMILY", "PART_CRITICALITY_CODE",
                        "ITEM_CFE_GFE", "PROPRIETARY", "CLASS_K_DEFECT_LIMIT", "COUNTRY_CODE", "TRACE_BY_UID", "TRACE_BY_WORK_ORDER",
                        "CONFIGURATION_REQUIRED", "PRVNT_WO_CLOSE_OPEN_IP", "PRVNT_WO_CLOSE_OPEN_NC", "PRVNT_WO_CLOSE_MISSING_CONFIG", "PRVNT_WO_CLOSE_INCOMP_CONFIG",
                        "PRVNT_WO_CLOSE_DEVICE_CONFIG", "PRVNT_WO_CLOSE_ROUTED_QTY", "ENDING_SERIAL_NUMBER", "LIFE_CYCLE_DURATION", "HAZMAT_CONTROLLED",
                        "NATIONAL_STOCK_NUMBER", "ITEM_TYPE" ,"SOFTWARE_TYPE", "LINE_REPLACEABLE_UNIT", "MSL_LEVEL", "COTS_ITEM", "EXTERNALLY_MANAGED"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForAsl(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case ORACLE:
                missingColumns = new String[]{"SUPPLIER_STATUS"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForPersonnel(String mrpType) {
        String[] missingColumns = {};
        //personnel agent is not for ORACLE ERP
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case ORACLE:
                missingColumns = new String[]{"RECEIVE_FME_EMAIL"};
                break;
            case DELTEK:
                missingColumns = new String[]{"LOGINID_ALIAS", "DATE_ASSIGNED", "INSP_STAMP_ID", "WORK_CENTER",
                        "DEV_PLAN_CREATED", "SHOW_STATUS", "PART_BUYER", "PART_PLANNER", "DATE_ASSESSED",
                        "NEXT_ASSESSMENT_DATE", "RECEIVE_AM_EMAIL", "RECEIVE_CA_EMAIL", "RECEIVE_CH_EMAIL", "RECEIVE_DM_EMAIL",
                        "RECEIVE_GT_EMAIL", "RECEIVE_NC_EMAIL", "RECEIVE_RI_EMAIL", "RECEIVE_SPR_EMAIL", "RECEIVE_TM_EMAIL",
                        "TM_AC_RECORD", "VALID_DL", "DEV_PLAN_CREATED", "RECEIVE_FME_EMAIL" };
                break;
            case SAP:
                missingColumns = new String[]{"DATE_ASSIGNED", "INSP_STAMP_ID",
                        "DEV_PLAN_CREATED", "SHOW_STATUS", "PART_BUYER", "PART_PLANNER", "DATE_ASSESSED",
                        "NEXT_ASSESSMENT_DATE", "RECEIVE_AM_EMAIL", "RECEIVE_CA_EMAIL", "RECEIVE_CH_EMAIL", "RECEIVE_DM_EMAIL",
                        "RECEIVE_GT_EMAIL", "RECEIVE_NC_EMAIL", "RECEIVE_RI_EMAIL", "RECEIVE_SPR_EMAIL", "RECEIVE_TM_EMAIL",
                        "TM_AC_RECORD", "VALID_DL", "DEV_PLAN_CREATED", "PHONE_EXTENSION", "EMAIL", "PERSONNEL_CLASS", "PERSONNEL_TYPE",
                        "DATE_HIRED", "DATE_ASSIGNED", "INSP_STAMP_ID", "NEXT_ASSESSMENT_DATE", "RECEIVE_FME_EMAIL"};

                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForPoLine(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[]{"MFG_PART_NUMBER", "CONTRACT_HEADER", "CONTRACT_LINE_ITEM", "PRIORITY_RATING",
                        "PURCHASE_HEADER_TEXT", "PURCHASE_TEXT" };
                break;
            case ORACLE:
                missingColumns = new String[]{"MFG_PART_NUMBER", "CONTRACT_HEADER", "CONTRACT_LINE_ITEM", "PRIORITY_RATING" };
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForReceiver(String mrpType) {
        List<String> missingColumns;
        List<String> commonMissingColumns = Arrays.asList(
                "HOST_PO_KEY", "INSP_PRIORITY", "MFG_PART_NUMBER", "SUPPLIER_PART_NUMBER", "INSP_ORIGIN", "STEP_ORDER",
                "IS_SERIALIZED", "IS_TRACEABLE_CONTROLLED"
        );
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK -> {
                missingColumns = new ArrayList<>(Arrays.asList(
                        "PURCH_PRICE", "CUSTOMER_NUMBER", "ATTACHMENT_GRP", "PARENT_TRANSACTION_ID", "LOT_NUMBER",
                        "WORK_ORDER", "STEP_ORDER_DESC", "TRANSACTION_TYPE", "PROJECT_ID", "TASK_ID", "ATTACHMENT_ONLY_UPDATE"
                ));
                missingColumns.addAll(commonMissingColumns);
            }
            case ORACLE -> {
                missingColumns = new ArrayList<>(Arrays.asList(
                        "RECEIPT_LINE", "MANUFACTURER", "DUE_DATE", "FACTORY_CODE", "DATE_COMPLETED", "UNIT_OF_MEASURE",
                        "ATTACHMENT_GRP", "ATTACHMENT_ONLY_UPDATE"
                ));
                missingColumns.addAll(commonMissingColumns);
            }
            case SAP -> {
                missingColumns = new ArrayList<>(Arrays.asList(
                        "MANUFACTURER", "DATE_COMPLETED", "DUE_DATE", "LOT_NUMBER", "WORK_ORDER", "WAREHOUSE", "PROJECT",
                        "FACTORY_CODE", "HOST_ORDER_NUMBER", "RELEASE_NUM", "PART_BUYER", "SITE_CODE", "STEP_ORDER_DESC",
                        "CUSTOMER_NUMBER", "RECEIPT_LINE"
                ));
                missingColumns.addAll(commonMissingColumns);
            }
            default -> missingColumns = new ArrayList<>();
        }
        return missingColumns;
    }

    public List<String> getMissingColumnsInERPForRouting(String mrpType)  {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[]{"WORK_ORDER", "OPERATION_DESC", "OPERATION_REMARKS", "WORK_CENTER", "OPERATION_STATUS",
                        "DEPT_CODE", "REWORK_TYPE", "PROCESS_CODE", "TOOL_NUM", "PRIORITY_OVERRIDE_TYPE", "SKILL_LEVEL",
                        "STEP_ORDER_DESC", "OP_CONTROL_INSPECTION", "OP_CONTROL_MANUFACTURING", "OP_CONTROL_OSP", "TYPE_RECORD",
                        "ROUTING_SEQUENCE_ID", "ALTERNATE", "SUPERSEDE_PREV", "LAUNCH_EXTERNAL_TYPE", "ALT_OPERATION" };
                break;
            case ORACLE:
                missingColumns = new String[]{"WORK_ORDER", "OPERATION_DESC", "OPERATION_REMARKS", "WORK_CENTER", "OPERATION_STATUS",
                        "REWORK_TYPE", "PROCESS_CODE", "TOOL_NUM", "PRIORITY_OVERRIDE_TYPE", "SKILL_LEVEL", "OP_CONTROL_INSPECTION",
                        "OP_CONTROL_MANUFACTURING", "OP_CONTROL_OSP", "SUPERSEDE_PREV", "LAUNCH_EXTERNAL_TYPE", "ALT_OPERATION",
                        "ROUTE_RELEASED", "ROUTE_TYPE", "STEP_ORDER_SUB"};
                break;
            case SAP:
                // TFS-2434522 / TFS-2506384: Changed MRP_ROUTE_REV to ROUTING_REVISION to match G_ROUTE_CODE column name
                missingColumns = new String[]{"ROUTE_DESC", "AUDIT_TRAIL_REVISION", "LINE_NUMBER", "ROUTING_REVISION", "SUPERSEDE_PREV", "ROUTE_TYPE",
                        "ROUTE_RELEASED", "ROUTE_NUMBER", "ALTERNATE", "PLAN_NUMBER", "PLAN_REVISION"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForVendor(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                //missing columns are same for DELTEK and ORACLE ERP
            case ORACLE:
                missingColumns = new String[]{"PO_YR_TO_DATE_AMT", "PYMNT_YR_TO_DATE_AMT", "PREVS_YR_PO_TOTAL_AMT", "PARENT_V_NUMBER" ,
                        "SUBTIER_TYPE"};
                break;
            case SAP:
                missingColumns = new String[]{"PARENT_V_NUMBER" , "SUBTIER_TYPE"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForWorkOrder(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                // TFS-2434522 / TFS-2506384: Changed MRP_ROUTE_REV to ROUTING_REVISION to match G_WORK_ORDERS column name
                missingColumns = new String[]{"PRODUCT_GROUP", "PRODUCT_SUBGROUP", "FRACAS_IDENTIFIER", "ACTUAL_COST",
                        "ACCT_CLASS_CODE", "REPAIR_NUMBER", "TOTAL_INCURRED_COST", "CONTRACT", "COMPLETION_SUBINVENTORY",
                        "PROJECT_ID", "TASK_ID", "PLANNING_GROUP", "ROUTING_REVISION", "ALTERNATE", "HOST_WORK_ORDER_PRIORITY",
                        "LOT_CODE" };
                break;
            case ORACLE:
                missingColumns = new String[]{"PART_STD_COST", "CONFIG_EFF_DATE", "BOM_CONFIG_ID", "WORK_SUPERVISOR",
                        "PRODUCT_GROUP", "PRODUCT_SUBGROUP", "FRACAS_IDENTIFIER", "ACTUAL_COST", "REPAIR_NUMBER", "TOTAL_INCURRED_COST" };
                break;
            case SAP:
                // TFS-2434522 / TFS-2506384: Changed MRP_ROUTE_REV to ROUTING_REVISION to match G_WORK_ORDERS column name
                missingColumns = new String[]{"PROJECT", "SCH_COMPLETE_DATE", "PART_STD_COST", "CONFIG_EFF_DATE", "BOM_CONFIG_ID", "PRODUCT_SUBGROUP", "PRODUCT_GROUP",
                        "FRACAS_IDENTIFIER", "ACTUAL_COST", "WORK_SUPERVISOR", "ROUTING_REVISION", "ACCT_CLASS_CODE", "TOTAL_INCURRED_COST","REPAIR_NUMBER", "WORK_ORDER_STATUS",
                        "CONTRACT", "WAREHOUSE", "ALTERNATE", "PROJECT_ID", "TASK_ID", "PLANNING_GROUP", "COMPLETION_SUBINVENTORY", "LOT_CODE", "HOST_WORK_ORDER_PRIORITY"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForBOMUpper(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[]{"UL_BOM_MTSN", "ALTERNATE", "BOM_CONFIG_ID", "ATTACHMENT_GRP" };
                break;
            case ORACLE:
                missingColumns = new String[]{"UL_BOM_MTSN", "ATTACHMENT_GRP" };
                break;
            case SAP:
                missingColumns = new String[]{"UL_BOM_MTSN", "ATTACHMENT_GRP", "WORK_ORDER"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForBOMLower(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[]{"LIFE_CYCLE_DURATION", "PHANTOM_NEXT_ASSEMBLY", "ECP_NUMBER", "STEP_ORDER",
                        "LL_CUST_CODE", "ITEM_TYPE", "SOFTWARE_REQUIRED", "SOFTWARE_TYPE", "TIME_CONTROLLED_ITEM", "TRACE_BY_HEAT_CODE",
                        "TRACE_BY_SHELF_LIFE", "TRACE_BY_UID", "TRACE_BY_WORK_ORDER", };
                break;
            case ORACLE:
                missingColumns = new String[]{"PHANTOM_NEXT_ASSEMBLY", "ECP_NUMBER", "STEP_ORDER", "LIFE_CYCLE_DURATION",
                        "LL_COMPONENT_LN_NUMBER", "LL_COMPONENT_TYPE", "LL_COMPONENT_RELEASE_DATE", "LL_MAKE_BUY", "ITEM_TYPE",
                        "SOFTWARE_REQUIRED", "SOFTWARE_TYPE", "TIME_CONTROLLED_ITEM", "TRACE_BY_HEAT_CODE", "TRACE_BY_SHELF_LIFE",
                        "TRACE_BY_UID", "TRACE_BY_WORK_ORDER", "TRACE_BY_SERIAL_NUMBER", "TRACE_BY_RECEIVER_NUMBER", "LL_COMPONENT_RELEASE",
                        "TRACE_BY_LOT_CODE", "TRACE_BY_DATE_CODE", "STEP_ORDER_SUB"};
                break;
            case SAP:
                missingColumns = new String[]{ "LL_PART_REV" ,"STEP_ORDER", "LIFE_CYCLE_DURATION", "LL_CUST_CODE", "LL_REF_DESIGNATOR",
                        "LL_COMPONENT_FIND_NUMBER", "LL_COMPONENT_LN_NUMBER", "LL_COMPONENT_RELEASE","LL_COMPONENT_TYPE", "LL_COMPONENT_BOM_CONFIG_ID",
                        "LL_MAKE_BUY", "ITEM_TYPE", "SOFTWARE_REQUIRED", "SOFTWARE_TYPE", "TIME_CONTROLLED_ITEM", "TRACE_BY_HEAT_CODE",
                        "TRACE_BY_SHELF_LIFE", "TRACE_BY_UID", "TRACE_BY_WORK_ORDER", "TRACE_BY_SERIAL_NUMBER", "TRACE_BY_RECEIVER_NUMBER",
                        "TRACE_BY_LOT_CODE", "TRACE_BY_DATE_CODE", "STEP_ORDER_SUB", "LL_QTY_TYPE", "ATTACHMENT_GRP"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    private List<GAgentOverwriteSettings> getFormattedOverwriteSettings(Class className, String interfaceType, String agentType,
                                                                        String businessUnit, String mrpType, String defaultKeyField){
        List<GAgentOverwriteSettings> columnList = new ArrayList<>();
        if(className != null) {
            Map<String, Long> overWriteSettings = this.getOverWriteSettings(className, mrpType);
            for(String column: overWriteSettings.keySet()) {
                if(ignoreColumnForOverwriteSettings(column, agentType)) {
                    continue;
                }
                GAgentOverwriteSettings newRecord = new GAgentOverwriteSettings();
                newRecord.setAgent(interfaceType);
                newRecord.setAgentObject(agentType);
                newRecord.setKeyField(defaultKeyField);
                newRecord.setKeyValue("<ALL>");
                newRecord.setOverwriteField(column);
                newRecord.setOverwriteSetting(overWriteSettings.get(column));
                newRecord.setBusinessUnit(businessUnit);
                columnList.add(newRecord);
            }
        }
        return columnList;
    }

    private List<Pair<Class, String>> getChildAgentClasses(String agent){
        List<Pair<Class, String>> childDomains = new ArrayList<>();
        switch(agent){
            case "BOM":
                childDomains.add(new Pair<>(SnBomLower.class, "LLSN"));
                break;
            default:
                break;
        }
        return childDomains;
    }

    private <T> AgentMaintenanceGridDataQueryDTO<T> prepareAgentMaintenanceGridDataQueryDTO(Class<T> domain,
                                                GetAgentMaintenanceGridDataRequestDTO request, boolean isParentTable) {
        AgentMaintenanceGridDataQueryDTO<T> agentMaintenanceGridDataQueryDTO = new AgentMaintenanceGridDataQueryDTO<>();
        agentMaintenanceGridDataQueryDTO.setDomain(domain);
        agentMaintenanceGridDataQueryDTO.setBusinessUnit(request.getBusinessUnit());
        agentMaintenanceGridDataQueryDTO.setStatuses(request.getFilteredStatuses());
        agentMaintenanceGridDataQueryDTO.setHostMrpType(request.getHostMrpType());
        agentMaintenanceGridDataQueryDTO.setBoundType(request.getBoundType());
        if (isParentTable) {
            agentMaintenanceGridDataQueryDTO.setSkipRow(request.getSkipRows());
            agentMaintenanceGridDataQueryDTO.setTakeRow(request.getTakeRows());
            agentMaintenanceGridDataQueryDTO.setSortOptions(request.getSortOptions());
            agentMaintenanceGridDataQueryDTO.setFilterOptions(request.getFilterOptions());
        }
        return agentMaintenanceGridDataQueryDTO;
    }

    public boolean interfaceExistsforBu(String mrpType, String businessUnit) throws SQLException {
        List<InterfaceProfileToBuDTO> interfaceProfilesforBu = interfaceDAO.getInterfaceProfiles(businessUnit);
        return interfaceProfilesforBu.stream().filter(x -> mrpType.equals(x.getMrpType())).collect(Collectors.toList()).size() > 0;
    }

    private List<String> getDataBaseColumnList(Class className) {
        List<String> columns = utilDAO.getColumnsForEntity(className);
        List<String> ignoredColumns = getDfltColumnsToBeIgnored();

        columns = columns.stream().map(columnName -> {
            columnName = columnName.replace("[", "");
            columnName = columnName.replace("]", "");
            columnName = columnName.replace("\"", "");

            return columnName;
        }).collect(Collectors.toList());

        columns = columns.stream().filter(columnName -> {
            if (ignoredColumns.contains(columnName)) {
                return false;
            } else {
                return true;
            }
        }).collect(Collectors.toList());

        return columns;
    }


    private List<String> getDfltColumnsToBeIgnored() {
        List<String> ignoredColumns = new ArrayList<>();
        ignoredColumns.add("BUSINESS_UNIT");
        ignoredColumns.add("R_STATUS");
        ignoredColumns.add("TRANS_TYPE");
        ignoredColumns.add("HOST_LAST_IMPORT_DATE");
        ignoredColumns.add("HOST_MRP_TYPE");
        ignoredColumns.add("HOST_ORGANIZATION");
        ignoredColumns.add("FROM_HOST");
        ignoredColumns.add("WHO_MODIFIED");
        ignoredColumns.add("MODIFIED_BY");
        ignoredColumns.add("DATE_MODIFIED");
        ignoredColumns.add("MODIFIED_DATE");
        ignoredColumns.add("DATE_REVISED");
        ignoredColumns.add("REVISED_BY");
        ignoredColumns.add("ERROR_MSG");
        ignoredColumns.add("ERROR_CODE");
        ignoredColumns.add("SECURITY_GROUPS");
        //PersonnelBum Columns that should be ignored.
        ignoredColumns.add("TM_ALLOW_BU_ACCESS");
        ignoredColumns.add("AC_ALLOW_BU_ACCESS");
        ignoredColumns.add("INSTRUCTOR");
        ignoredColumns.add("SHOW_PART_COST");
        ignoredColumns.add("PROJECT_ACCESS");
        ignoredColumns.add("PRINT_PART_COST");
        ignoredColumns.add("AC_TRACE");
        ignoredColumns.add("AM_TRACE");
        ignoredColumns.add("CA_TRACE");
        ignoredColumns.add("CH_TRACE");
        ignoredColumns.add("DM_TRACE");
        ignoredColumns.add("GT_TRACE");
        ignoredColumns.add("IP_TRACE");
        ignoredColumns.add("NC_TRACE");
        ignoredColumns.add("PS_TRACE");
        ignoredColumns.add("RI_TRACE");
        ignoredColumns.add("SN_TRACE");
        ignoredColumns.add("SPC_TRACE");
        ignoredColumns.add("SR_TRACE");
        ignoredColumns.add("TM_TRACE");
        ignoredColumns.add("SPR_TRACE");
        ignoredColumns.add("SFE_TRACE");

        return ignoredColumns;
    }


    private ActiveDirectoryAndDatabaseFieldMap getActiveDirDbColMapObject(String columnName, String activeDirFieldName) {
        ActiveDirectoryAndDatabaseFieldMap activeDirectoryAndDatabaseFieldMap = new ActiveDirectoryAndDatabaseFieldMap();
        activeDirectoryAndDatabaseFieldMap.databaseField = columnName;
        activeDirectoryAndDatabaseFieldMap.activeDirectoryField = activeDirFieldName;
        return activeDirectoryAndDatabaseFieldMap;
    }

    private boolean alreadyImportedColumn(String columnName, List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMapList) {
        if (activeDirectoryAndDatabaseFieldMapList == null || activeDirectoryAndDatabaseFieldMapList.size() == 0) {
            return false;
        }
        return activeDirectoryAndDatabaseFieldMapList.stream()
                .filter(activeDirectoryAndDatabaseFieldMap -> columnName.equals(activeDirectoryAndDatabaseFieldMap.databaseField))
                .findAny()
                .orElse(null) != null;
    }

    public void addPersonnelBumFields(List<String> columns) {
        columns.addAll(getDataBaseColumnList(StgPersonnelBum.class));
    }

    public ActiveDirectoryStgTableMapRespDTO getActiveDirMappingObjectForAgent(ActiveDirectoryStgTableMapReqDTO requestDto) {
        ActiveDirectoryStgTableMapRespDTO response = new ActiveDirectoryStgTableMapRespDTO();

        Class className = null;
        if ("Personnel".equals(requestDto.getAgentName())) {
            className = StgPersonnel.class;
        }
        List<String> columns = getDataBaseColumnList(className);
        addPersonnelBumFields(columns);
        List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMaps = requestDto.getActiveDirectoryAndDatabaseFieldMapList() == null ?
                new ArrayList<>() : requestDto.getActiveDirectoryAndDatabaseFieldMapList();
        for (String column : columns) {
            if (!alreadyImportedColumn(column, activeDirectoryAndDatabaseFieldMaps)) {
                activeDirectoryAndDatabaseFieldMaps.add(this.getActiveDirDbColMapObject(column, null));
            }
        }
        activeDirectoryAndDatabaseFieldMaps = activeDirectoryAndDatabaseFieldMaps.stream().map((activeDirectoryAndDatabaseFieldMap) -> {
            if(activeDirectoryAndDatabaseFieldMap.databaseField != null) {
                activeDirectoryAndDatabaseFieldMap.databaseField = activeDirectoryAndDatabaseFieldMap.databaseField.replace("\"", "");
            }
            if("AC_SUPERVISOR".equals(activeDirectoryAndDatabaseFieldMap.databaseField)
                    || "TM_SUPERVISOR".equals(activeDirectoryAndDatabaseFieldMap.databaseField)) {
                activeDirectoryAndDatabaseFieldMap.activeDirectoryField = "manager";
            }
            return activeDirectoryAndDatabaseFieldMap;
        }).collect(Collectors.toList());;
        response.setActiveDirectoryAndDatabaseFieldMapList(activeDirectoryAndDatabaseFieldMaps);
        return response;
    }

    public LdapTemplate createActiveDirectoryContext(ActiveDirectoryConfigurationObj configuration) throws Throwable {
        return createActiveDirectoryContext(configuration, -1);
    }

    public LdapTemplate createActiveDirectoryContext(ActiveDirectoryConfigurationObj configuration, int limitOfRecord) throws Throwable {
        LdapTemplate ldapConnectionTemplate = null;

        LdapContextSource ctxSrc = new LdapContextSource();
        ldapConnectionTemplate = new LdapTemplate(ctxSrc);

        if(configuration!= null) {
            ctxSrc.setUrl(configuration.activeDirectoryHostUrl);
            ctxSrc.setBase(configuration.activeDirectoryUserContext);
            ctxSrc.setUserDn(configuration.activeDirectoryUserDn);
            ctxSrc.setPassword(configuration.activeDirectoryUserPassword);
            ctxSrc.setReferral("follow");
            ctxSrc.afterPropertiesSet();
        }

        if (limitOfRecord != -1) {
            ldapConnectionTemplate.setDefaultCountLimit(limitOfRecord);
        }
        ldapConnectionTemplate.setIgnorePartialResultException(true);

        return ldapConnectionTemplate;
    }

    public ActiveDirectoryStgTableMapRespDTO getActiveDirectoryAttributesList(ActiveDirectoryConfigurationObj configuration) throws Throwable {
        ActiveDirectoryStgTableMapRespDTO response = new ActiveDirectoryStgTableMapRespDTO();
        LdapTemplate activeDirContext = createActiveDirectoryContext(configuration);
        response.setActiveDirectoryAttributesList(populateActiveDirectoryAttributeList(activeDirContext, configuration.activeDirectoryUserSchemaDn));
        return response;
    }

    private List<String> getActiveDirDefaultAttributes() {
        List<String> defaultActiveDirFields = new ArrayList<>();
        defaultActiveDirFields.add("sAMAccountName");
        defaultActiveDirFields.add("whenCreated");
        defaultActiveDirFields.add("memberOf");
        defaultActiveDirFields.add("name");
        defaultActiveDirFields.add("sn");
        defaultActiveDirFields.add("telephoneNumber");
        defaultActiveDirFields.add("accountExpires");
        defaultActiveDirFields.add("uSNChanged");
        defaultActiveDirFields.add("cn");
        defaultActiveDirFields.add("sAMAccountType");
        defaultActiveDirFields.add("userPrincipalName");
        defaultActiveDirFields.add("whenChanged");
        defaultActiveDirFields.add("lastLogonTimestamp");
        defaultActiveDirFields.add("department");
        defaultActiveDirFields.add("countryCode");
        defaultActiveDirFields.add("employeeID");
        defaultActiveDirFields.add("employeeNumber");
        // Already found in the User schema. But Hard coded it, so it will not be missed
        defaultActiveDirFields.add("displayName");

        return defaultActiveDirFields;
    }

    public List<String> populateActiveDirectoryAttributeList(LdapTemplate activeDirContext, String userSchemaBase) throws Exception {
        List<String> activeDirectoryAttributes = getActiveDirDefaultAttributes();
        List<Attributes> activeDirAttrListObject = activeDirContext.search(
                query()
                        .attributes("mustContain", "mayContain", "systemMayContain", "systemMustContain")
                        .base(userSchemaBase)
                        .where("objectclass").isPresent()
                ,
                (AttributesMapper<Attributes>) attrs -> attrs);

        for (Attributes a : activeDirAttrListObject) {
            NamingEnumeration<? extends Attribute> all = a.getAll();
            while (all.hasMoreElements()) {
                Attribute attr = all.next();
                for (int iterator = 0; iterator < attr.size(); iterator++) {
                    String attribute = attr.get(iterator).toString();
                    if (!activeDirectoryAttributes.contains(attribute)) {
                        activeDirectoryAttributes.add(attribute);
                    }
                }
            }
        }

        Collections.sort(activeDirectoryAttributes);
        return activeDirectoryAttributes;
    }

    public BaseDTO connectToActiveDirectory(ActiveDirectoryConfigurationObj configuration, LdapTemplate activeDirContext) throws Exception {
        BaseDTO response = new BaseDTO();
        try {
            if (activeDirContext == null) {
                activeDirContext = createActiveDirectoryContext(configuration, 1);
            }
            activeDirContext.search(
                    query()
                            .attributes("cn")
                            .where("objectclass").isPresent(),
                    (AttributesMapper<Attributes>) attrs -> attrs);
            response.setMessage("Connection Success!");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } catch (Throwable ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    public BaseDTO forceStopAgent(AgentProcessRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(),
                request.getMrpType(), request.getAgentType(), request.getInterfaceType());
        GAgentStatus status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
        if(EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus()) ||
                EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue().equals(status.getAgentStatus())) {
            com.tiptech.tipqadatamodel.util.AgentUtil.forceStopAgent(agentInfo);
            response.setMessage("AGENT_WILL_STOP_AFTER_CURRENT_RECORD");
        } else {
            response.setMessage("AGENT_ALREADY_STOPPED");
        }
        return response;
    }

    public boolean isMrpTypePresent(Session session, String businessUnit, EnumTypes.MRP_TYPE mrpType) throws Exception {
        InterfaceProfileListResponseDTO interfaceProfiles = getInterfaceProfiles(session, businessUnit);
        return interfaceProfiles.getInterfaceProfileToBuDTO()
                .stream()
                .anyMatch(profile -> profile.getMrpType().equals(mrpType.getValue()));
    }

    public AgentServersResponseDTO refreshAgentServers() {
        AgentServersResponseDTO response = new AgentServersResponseDTO();
        try {
            String serverName = InetAddress.getLocalHost().getHostName();
            if (!StringHelper.isNullorEmpty(serverName)) {
                List<GAgentServers> gAgentServers = interfaceDAO.getGAgentServers(Collections.singletonList(serverName));
                if(gAgentServers.isEmpty()) {
                    GAgentServers gAgentServer = new GAgentServers();
                    gAgentServer.setAgentServer(serverName);
                    interfaceDAO.saveOrUpdateObjectList(Collections.singletonList(gAgentServer));
                }
            }
            response.setAgentServers(interfaceDAO.getAgentServers());
        } catch (Exception e) {
            logger.error(String.format("%s: %s", InterfaceService.class.getName(), e), e);
        }
        return response;
    }

    public AgentServersResponseDTO removeAgentServers(AgentServersResponseDTO request) {
        AgentServersResponseDTO response = new AgentServersResponseDTO();
        List<GAgentServers> gAgentServers = interfaceDAO.getGAgentServers(request.getAgentServers());
        utilDAO.deleteObjects(gAgentServers);
        response.setAgentServers(interfaceDAO.getAgentServers());
        return response;
    }

    public AgentsAdministrationResponseDTO getAgentsAdministrationInfo(AgentsAdministrationRequestDTO request) {
        AgentsAdministrationResponseDTO response = new AgentsAdministrationResponseDTO();
        List<AgentAdministrationDTO> agentAdminInfo = interfaceDAO.getAgentsAdministrationInfo(request.getBusinessUnit(),request.getServiceType());
        response.setAgentAdministrationInfoList(agentAdminInfo);
        return response;
    }

    public void saveAgentsAdministrationInfo(AgentsAdministrationSaveRequestDTO request) throws Exception {
        List<Long> agentOptionsPkList = request.getAgentAdministrationInfoList().stream()
                .map(element -> element.getAgentOptionsPk()).collect(Collectors.toList());
        List<GAgentOptions> agentOptionsList = interfaceDAO.getGAgentOptions(agentOptionsPkList);
        List<GAgentOptions> agentOptionsToSave = new ArrayList<>();
        List<AgentAdministrationDTO> agentAdminInfoList = request.getAgentAdministrationInfoList();
        List<Long> gAgentStatusPkListForUpdatingScheduler = new ArrayList<>();

        // Validate: For DELTEK MRP, WorkOrder and SNAssign agents cannot both be enabled.
        // Running both simultaneously causes duplicate key violations on G_WORK_ORDER_OPERATION_STEPS
        // and SN_BOM_UPPER because both agents call processAgentWorkOrderPriorToSnAssign() which
        // processes Work Orders and Serial Assignments. Use one or the other, not both.
        if (featureFlagService.isEnabled(FeatureFlagKeys.INTERFACE_DUPLICATE_KEY_ISSUE)) {
            for (AgentAdministrationDTO agentAdminInfo : agentAdminInfoList) {
                String agentType = agentAdminInfo.getAgentType();
                boolean isConflictCandidate = "T".equals(agentAdminInfo.getEnableAgent()) &&
                        (EnumTypes.BACKGROUND_AGENT.WORK_ORDER.getValue().equals(agentType) ||
                                EnumTypes.BACKGROUND_AGENT.SN_ASSIGN.getValue().equals(agentType));
                if (isConflictCandidate) {
                    List<AgentInfoDTO> fullAgentInfo = interfaceDAO.getAgentsInfoByStatusPk(
                            Collections.singletonList(agentAdminInfo.getAgentStatusPk()));
                    if (!fullAgentInfo.isEmpty() &&
                            EnumTypes.MRP_TYPE.DELTEK.getValue().equals(fullAgentInfo.get(0).getMrpType())) {
                        String conflictingType = EnumTypes.BACKGROUND_AGENT.WORK_ORDER.getValue().equals(agentType) ?
                                EnumTypes.BACKGROUND_AGENT.SN_ASSIGN.getValue() :
                                EnumTypes.BACKGROUND_AGENT.WORK_ORDER.getValue();
                        String businessUnit = fullAgentInfo.get(0).getBusinessUnit();
                        String interfaceType = fullAgentInfo.get(0).getMrpType();
                        List<AgentAdministrationDTO> allBuAgents = interfaceDAO.getAgentsAdministrationInfo(businessUnit, interfaceType);
                        boolean conflictExists = allBuAgents.stream()
                                .anyMatch(a -> conflictingType.equals(a.getAgentType()) && "T".equals(a.getEnableAgent()));
                        if (conflictExists) {
                            throw new Exception("Cannot enable " + agentType + " agent: " + conflictingType
                                    + " agent is already enabled for DELTEK MRP in business unit [" + businessUnit
                                    + "]. Both agents process Work Orders and Serial Assignments simultaneously, "
                                    + "causing duplicate key violations. Disable " + conflictingType + " before enabling " + agentType + ".");
                        }
                    }
                }
            }
        }

        for (AgentAdministrationDTO agentAdminInfo : agentAdminInfoList) {
            GAgentOptions gAgentOptions = agentOptionsList.stream()
            .filter(obj -> agentAdminInfo.getAgentOptionsPk().equals(obj.getAgentOptionsPk()))
            .findAny()
            .orElse(null);
            if (!isNull(gAgentOptions) && !gAgentOptions.getEnableAgent().equals(agentAdminInfo.getEnableAgent())) {
                gAgentOptions.setEnableAgent(agentAdminInfo.getEnableAgent());
                agentOptionsToSave.add(gAgentOptions);
                if ("T".equals(gAgentOptions.getEnableAgent())) {
                    gAgentStatusPkListForUpdatingScheduler.add(agentAdminInfo.getAgentStatusPk());
                }
            }
        }

        interfaceDAO.saveOrUpdateObjectList(agentOptionsToSave);
        if (gAgentStatusPkListForUpdatingScheduler.size() > 0) {
            List<AgentInfoDTO> agentInfoDTOList =  interfaceDAO.getAgentsInfoByStatusPk(gAgentStatusPkListForUpdatingScheduler);
            for (AgentInfoDTO agentInfoDTO: agentInfoDTOList) {
                updateAgentsStatus(agentInfoDTO,true);
            }
        }
    }

    public AgentEnableDisableResponseDTO getAgentsEnableDisableCondition(AgentEnableDisableRequestDTO request) {
        AgentEnableDisableResponseDTO response = new AgentEnableDisableResponseDTO();
        List<GAgentOptions> agentOptionsInfo = interfaceDAO.getGAgentOptions(Collections.singletonList(request.getAgentOptionsPk()));
        response.setEnableAgent(agentOptionsInfo.isEmpty() ? null : agentOptionsInfo.get(0).getEnableAgent());
        return response;
    }

    public void updateAgentsStatus(AgentInfoDTO agentInfo, Boolean isUpdatingAgentAdminInfo) throws Exception {
        GAgentStatus status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
        logger.log(Level.DEBUG, "GAGENT Status is :"+status);
        if (status != null &&
                ( EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus())
                        || EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(status.getAgentStatus()))
        ) {
            String scheduleType = AgentUtil.getScheduleType(agentInfo);
            String scheduleInterval = AgentUtil.getScheduleInterval(agentInfo);
            Date nextStartTime = AgentUtil.calculateNextRunTime(null, scheduleType, scheduleInterval, dateUtils.getCurrentBuTimeZoneDate(agentInfo.getBusinessUnit()));
            status.setNextStartTime(dateUtils.convertTimeZone(nextStartTime, businessUnitDAO.getBuTimeZone(agentInfo.getBusinessUnit()), EnumTypes.TIMEZONE_ID.UTC.getValue()));
            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue());
            if (!isUpdatingAgentAdminInfo) {
                status.setLastRunTime(dateUtils.getCurrentUTCDate());
            }
            logger.log(Level.DEBUG, "UPDATED GAGENT Status is :"+status);
            agentStatusDAO.update(status);
        }
    }

    public boolean deleteAgentGridMaintenanceData(SaveAgentGridMaintenanceDataRequestDTO req){
        if(req.getAgentType() != null) {
            List<Object> objects = new ArrayList();
            objects = populateObjectAccordingtoAgentType(req);
            return interfaceDAO.deleteAgentGridMaintenanceData(objects);
        }
        return false;
    }

    public List<Object> populateObjectAccordingtoAgentType(SaveAgentGridMaintenanceDataRequestDTO req) {
        List<Object> objects = new ArrayList();
        switch(req.getAgentType()) {
            case "ASL":
                if(req.getSavedOrUpdatedObj().getStgAslData() != null && !req.getSavedOrUpdatedObj().getStgAslData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgAslData());
                }
                if(req.getSavedOrUpdatedObj().getStgAslStatusData() != null && !req.getSavedOrUpdatedObj().getStgAslStatusData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgAslStatusData());
                }
                break;
            case "BOM":
                List<StgBomUpper> stgBomUpperList = req.getSavedOrUpdatedObj().getStgBomUpperData();
                if(stgBomUpperList != null && !stgBomUpperList.isEmpty()) {
                    objects.addAll(stgBomUpperList);
                }
                if(req.getSavedOrUpdatedObj().getStgBomLowerData() != null && !req.getSavedOrUpdatedObj().getStgBomLowerData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgBomLowerData());
                }

                for(StgBomUpper stgBomUpperRecord : stgBomUpperList) {
                    // Find and Add child STG BOM Lower Records
                    List<StgBomLower> childStgBomLowerRecords = stgBomDAO.getBomLowers(stgBomUpperRecord.getBusinessUnit(), stgBomUpperRecord.getBomUpperId(), false);
                    for(StgBomLower bomStgLowerRecord: childStgBomLowerRecords) {
                        boolean bomLowerRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgBomLower)
                                .map(obj -> (StgBomLower) obj)
                                .anyMatch(item -> item.getBomLowerId() == bomStgLowerRecord.getBomLowerId());

                        if(!bomLowerRowExists) {
                            bomStgLowerRecord.setrStatus(stgBomUpperRecord.getrStatus());
                            objects.add(bomStgLowerRecord);
                        }
                    }
                }

                break;
            case "Commodity":
                if(req.getSavedOrUpdatedObj().getStgCommCodeData() != null && !req.getSavedOrUpdatedObj().getStgCommCodeData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgCommCodeData());
                }
                break;
            case "Contract":
                if(req.getSavedOrUpdatedObj().getStgProjectData() != null && !req.getSavedOrUpdatedObj().getStgProjectData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgProjectData());
                }
                break;
            case "Customer":
                List<StgCustomer> stgCustomerList = req.getSavedOrUpdatedObj().getStgCustomerData();
                if(stgCustomerList != null && !stgCustomerList.isEmpty()) {
                    objects.addAll(stgCustomerList);
                }
                if(req.getSavedOrUpdatedObj().getStgCustomerSitesData() != null && !req.getSavedOrUpdatedObj().getStgCustomerSitesData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgCustomerSitesData());
                }
                if(req.getSavedOrUpdatedObj().getStgCustomerSiteContactsData() != null && !req.getSavedOrUpdatedObj().getStgCustomerSiteContactsData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgCustomerSiteContactsData());
                }

                for(StgCustomer stgCustomerRecord : stgCustomerList) {
                    // Find and Add child STG Customer Sites Records
                    List<StgCustomerSites> childStgCustomerSitesRecords = stgCustomerDAO.getStgCustomerSites(stgCustomerRecord.getBusinessUnit(), stgCustomerRecord.getCustomerNumber());
                    for (StgCustomerSites stgCustomerSitesRecord : childStgCustomerSitesRecords) {
                        boolean stgCustomerSitesRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgCustomerSites)
                                .map(obj -> (StgCustomerSites) obj)
                                .anyMatch(item -> item.getCustomerSitesId() == stgCustomerSitesRecord.getCustomerSitesId());

                        if (!stgCustomerSitesRowExists) {
                            stgCustomerSitesRecord.setrStatus(stgCustomerRecord.getrStatus());
                            objects.add(stgCustomerSitesRecord);
                        }
                    }

                    // Find and Add child STG Customer Site Contacts Records
                    List<StgCustomerSiteContacts> childStgCustomerSiteContactsRecords = stgCustomerDAO.getStgCustomerSiteContacts(stgCustomerRecord.getBusinessUnit(), stgCustomerRecord.getCustomerNumber());
                    for (StgCustomerSiteContacts stgCustomerSiteContactsRecord : childStgCustomerSiteContactsRecords) {
                        boolean stgCustomerSitecontactsRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgCustomerSiteContacts)
                                .map(obj -> (StgCustomerSiteContacts) obj)
                                .anyMatch(item -> item.getCustomerSiteContactsId() == stgCustomerSiteContactsRecord.getCustomerSiteContactsId());

                        if (!stgCustomerSitecontactsRowExists) {
                            stgCustomerSiteContactsRecord.setrStatus(stgCustomerRecord.getrStatus());
                            objects.add(stgCustomerSiteContactsRecord);
                        }
                    }
                }

                break;
            case "Department":
                if(req.getSavedOrUpdatedObj().getStgDepartmentsData() != null && !req.getSavedOrUpdatedObj().getStgDepartmentsData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgDepartmentsData());
                }
                break;
            case "ItemMaster":
                if(req.getSavedOrUpdatedObj().getStgItemMasterData() != null && !req.getSavedOrUpdatedObj().getStgItemMasterData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgItemMasterData());
                }
                if(req.getSavedOrUpdatedObj().getStgAltItemData() != null && !req.getSavedOrUpdatedObj().getStgAltItemData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgAltItemData());
                }
                break;
            case "Inventory":
                if(req.getSavedOrUpdatedObj().getStgInvTransactionData() != null && !req.getSavedOrUpdatedObj().getStgInvTransactionData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgInvTransactionData());
                }
                break;
            case "Personnel":
                List<StgPersonnel> stgPersonnelList = req.getSavedOrUpdatedObj().getStgPersonnelData();
                if(stgPersonnelList != null && !stgPersonnelList.isEmpty()) {
                    objects.addAll(stgPersonnelList);
                }
                if(req.getSavedOrUpdatedObj().getStgPersonnelBumData() != null && !req.getSavedOrUpdatedObj().getStgPersonnelBumData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgPersonnelBumData());
                }
                if(req.getSavedOrUpdatedObj().getStgPersonnelBumJobData() != null && !req.getSavedOrUpdatedObj().getStgPersonnelBumJobData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgPersonnelBumJobData());
                }

                for (StgPersonnel stgPersonnelRecord : stgPersonnelList) {
                    // Find and Add child STG Personnel BUM Records
                    List<StgPersonnelBum> childStgPersonnelBumRecords = stgPersonnelBumDAO.getStgPersonnelBumList(stgPersonnelRecord.getBusinessUnit(), stgPersonnelRecord.getPersonnelId());
                    for (StgPersonnelBum stgPersonnelBumRecord : childStgPersonnelBumRecords) {
                        boolean stgPersonnelBumRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgPersonnelBum)
                                .map(obj -> (StgPersonnelBum) obj)
                                .anyMatch(item -> item.getPersonnelBumId() == stgPersonnelBumRecord.getPersonnelBumId());

                        if (!stgPersonnelBumRowExists) {
                            stgPersonnelBumRecord.setrStatus(stgPersonnelRecord.getrStatus());
                            objects.add(stgPersonnelBumRecord);
                        }
                    }

                    // Find and Add child STG Personnel BUM  Job Records
                    List<StgPersonnelBumJob> childStgPersonnelBumJobRecords = stgPersonnelBumJobDAO.getStgPersonnelBumJobList(stgPersonnelRecord.getBusinessUnit(), stgPersonnelRecord.getPersonnelId());
                    for (StgPersonnelBumJob stgPersonnelBumJobRecord : childStgPersonnelBumJobRecords) {
                        boolean stgPersonnelBumJobRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgPersonnelBumJob)
                                .map(obj -> (StgPersonnelBumJob) obj)
                                .anyMatch(item -> item.getPersonnelBumJobId() == stgPersonnelBumJobRecord.getPersonnelBumJobId());

                        if (!stgPersonnelBumJobRowExists) {
                            stgPersonnelBumJobRecord.setrStatus(stgPersonnelRecord.getrStatus());
                            objects.add(stgPersonnelBumJobRecord);
                        }
                    }
                }

                break;
            case "POLine":
                List<StgPoLineItem> stgPoLineItemList = req.getSavedOrUpdatedObj().getStgPoLineItemData();
                if(stgPoLineItemList != null && !stgPoLineItemList.isEmpty()) {
                    objects.addAll(stgPoLineItemList);
                }
                if(req.getSavedOrUpdatedObj().getStgPoLineItemClauseData() != null && !req.getSavedOrUpdatedObj().getStgPoLineItemClauseData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgPoLineItemClauseData());
                }

                for (StgPoLineItem stgPoLineItemRecord : stgPoLineItemList) {
                    // Find and Add child STG PO Line Item Clause Records
                    List<StgPoLineItemClause> childStgPoLineItemClauseRecords = stgPoLineDAO.getStgPolineItemClauses(stgPoLineItemRecord.getBusinessUnit(), stgPoLineItemRecord.getPoNumber(), stgPoLineItemRecord.getPoLine());
                    for (StgPoLineItemClause stgPoLineItemClauseRecord : childStgPoLineItemClauseRecords) {
                        boolean stgPoLineItemClauseRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgPoLineItemClause)
                                .map(obj -> (StgPoLineItemClause) obj)
                                .anyMatch(item -> item.getPoLineItemClauseId() == stgPoLineItemClauseRecord.getPoLineItemClauseId());

                        if (!stgPoLineItemClauseRowExists) {
                            stgPoLineItemClauseRecord.setrStatus(stgPoLineItemRecord.getrStatus());
                            objects.add(stgPoLineItemClauseRecord);
                        }
                    }
                }

                break;
            case "Receiver":
                List<StgReceiver> stgReceiverList = req.getSavedOrUpdatedObj().getStgReceiverData();
                if(stgReceiverList != null && !stgReceiverList.isEmpty()) {
                    objects.addAll(stgReceiverList);
                }
                if(req.getSavedOrUpdatedObj().getStgSerialNumData() != null && !req.getSavedOrUpdatedObj().getStgSerialNumData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSerialNumData());
                }
                if(req.getSavedOrUpdatedObj().getStgReceiverDatesData() != null && !req.getSavedOrUpdatedObj().getStgReceiverDatesData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgReceiverDatesData());
                }

                for(StgReceiver stgReceiverRecord : stgReceiverList) {
                    // Find and Add child STG PO Distributions Records
                    List<StgPoDistributions> childStgPoDistributionsRecords = stgPoDistributionsDAO.getPoDistribution(stgReceiverRecord.getReceiverNum(), stgReceiverRecord.getBusinessUnit(), false);
                    for(StgPoDistributions stgPoDistributionsRecord: childStgPoDistributionsRecords) {
                        boolean stgPoDistributionsRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgPoDistributions)
                                .map(obj -> (StgPoDistributions) obj)
                                .anyMatch(item -> item.getPoDistributionsId() == stgPoDistributionsRecord.getPoDistributionsId());

                        if(!stgPoDistributionsRowExists) {
                            stgPoDistributionsRecord.setrStatus(stgReceiverRecord.getrStatus());
                            objects.add(stgPoDistributionsRecord);
                        }
                    }

                    // Find and Add child STG Serial Num Records
                    List<StgSerialNum> childStgSerialNumRecords = stgSerialNumDAO.getSerialNumList(stgReceiverRecord.getReceiverNum(), stgReceiverRecord.getBusinessUnit(), Boolean.FALSE);
                    for(StgSerialNum stgSerialNumRecord: childStgSerialNumRecords) {
                        boolean stgSerialNumRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgSerialNum)
                                .map(obj -> (StgSerialNum) obj)
                                .anyMatch(item -> item.getSerialNumId() == stgSerialNumRecord.getSerialNumId());

                        if(!stgSerialNumRowExists) {
                            stgSerialNumRecord.setrStatus(stgReceiverRecord.getrStatus());
                            objects.add(stgSerialNumRecord);
                        }
                    }

                    // Find and Add child STG Receiver Dates Records
                    List<StgReceiverDates> childStgReceiverDatesRecords = stgReceiverDAO.getStgReceiverDates(stgReceiverRecord.getReceiverNum(), stgReceiverRecord.getBusinessUnit(), Boolean.FALSE);
                    for(StgReceiverDates stgReceiverDatesRecord: childStgReceiverDatesRecords) {
                        boolean stgReceiverDatesRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgReceiverDates)
                                .map(obj -> (StgReceiverDates) obj)
                                .anyMatch(item -> item.getStgReceiverDatesId() == stgReceiverDatesRecord.getStgReceiverDatesId());

                        if(!stgReceiverDatesRowExists) {
                            stgReceiverDatesRecord.setrStatus(stgReceiverRecord.getrStatus());
                            objects.add(stgReceiverDatesRecord);
                        }
                    }
                }

                break;
            case "ReceiverStock":
                if(req.getSavedOrUpdatedObj().getStgReceiverStockData() != null && !req.getSavedOrUpdatedObj().getStgReceiverStockData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgReceiverStockData());
                }
                break;
            case "RepairOrder":
                if(req.getSavedOrUpdatedObj().getStgRepairOrderData() != null && !req.getSavedOrUpdatedObj().getStgRepairOrderData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgRepairOrderData());
                }
                break;
            case "Routing":
                if(req.getSavedOrUpdatedObj().getStgOperationData() != null && !req.getSavedOrUpdatedObj().getStgOperationData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgOperationData());
                }
                if(req.getSavedOrUpdatedObj().getStgRouteCodeData() != null && !req.getSavedOrUpdatedObj().getStgRouteCodeData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgRouteCodeData());
                }
                break;
            case "Vendor":
                List<StgVendor> stgVendorList = req.getSavedOrUpdatedObj().getStgVendorData();
                if(stgVendorList != null && !stgVendorList.isEmpty()) {
                    objects.addAll(stgVendorList);
                }
                if(req.getSavedOrUpdatedObj().getStgVendorSitesData() != null && !req.getSavedOrUpdatedObj().getStgVendorSitesData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgVendorSitesData());
                }

                for (StgVendor stgVendorRecord : stgVendorList) {
                    // Find and Add child STG Vendor Sites Records
                    List<StgVendorSites> childStgVendorSitesRecords = stgVendorDAO.getVendorSites(stgVendorRecord.getBusinessUnit(), stgVendorRecord.getVNumber());
                    for (StgVendorSites stgVendorSitesRecord : childStgVendorSitesRecords) {
                        boolean stgVendorSitesRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgVendorSites)
                                .map(obj -> (StgVendorSites) obj)
                                .anyMatch(item -> item.getVendorSitesId() == stgVendorSitesRecord.getVendorSitesId());

                        if (!stgVendorSitesRowExists) {
                            stgVendorSitesRecord.setrStatus(stgVendorRecord.getrStatus());
                            objects.add(stgVendorSitesRecord);
                        }
                    }
                }

                break;
            case "SNAssign":
                if(req.getSavedOrUpdatedObj().getStgSnTransStampData() != null && !req.getSavedOrUpdatedObj().getStgSnTransStampData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSnTransStampData());
                }
                break;
            case "WorkCenter":
                if(req.getSavedOrUpdatedObj().getStgWorkCenterData() != null && !req.getSavedOrUpdatedObj().getStgWorkCenterData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWorkCenterData());
                }
                break;
            case "WorkOrder":
                List<StgWorkOrder> stgWorkOrderList = req.getSavedOrUpdatedObj().getStgWorkOrderData();
                List<StgBomUpper> stgWoBomUpperList = req.getSavedOrUpdatedObj().getStgBomUpperData();
                List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaderList = req.getSavedOrUpdatedObj().getStgWorkOrderRouteHeaderData();
                if(stgWorkOrderList != null && !stgWorkOrderList.isEmpty()) {
                    objects.addAll(stgWorkOrderList);
                }
                if(stgWorkOrderRouteHeaderList != null && !stgWorkOrderRouteHeaderList.isEmpty()) {
                    objects.addAll(stgWorkOrderRouteHeaderList);
                }
                if(req.getSavedOrUpdatedObj().getStgWorkOrderOperationSteps() != null && !req.getSavedOrUpdatedObj().getStgWorkOrderOperationSteps().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWorkOrderOperationSteps());
                }
                if(req.getSavedOrUpdatedObj().getStgOperationData() != null && !req.getSavedOrUpdatedObj().getStgOperationData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgOperationData());
                }
                if(req.getSavedOrUpdatedObj().getStgWoPickListData() != null && !req.getSavedOrUpdatedObj().getStgWoPickListData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWoPickListData());
                }

                for(StgWorkOrder stgWorkOrderRecord : stgWorkOrderList) {

                    // Find and Add child STG WO PickList Records
                    List<StgWoPickList> childStgWoPickListRecords = stgWoPickListDAO.getStgWoPickLists(stgWorkOrderRecord.getWorkOrder(), stgWorkOrderRecord.getBusinessUnit());

                    for(StgWoPickList stgWoPickListRecord : childStgWoPickListRecords) {
                        boolean woPickListRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgWoPickList)
                                .map(obj -> (StgWoPickList) obj)
                                .anyMatch(item -> item.getWoPickListId() == stgWoPickListRecord.getWoPickListId());

                        if(!woPickListRowExists) {
                            stgWoPickListRecord.setrStatus(stgWorkOrderRecord.getrStatus());
                            objects.add(stgWoPickListRecord);
                        }
                    }

                    // Find and add child STG Work Order Route Header records
                    List<StgWorkOrderRouteHeader> childStgWorkOrderRouteHeaderRecords = stgWorkOrderRouteHeaderDAO.getWorkOrderRouteHeaderList(stgWorkOrderRecord.getWorkOrder(), null, stgWorkOrderRecord.getBusinessUnit());

                    for(StgWorkOrderRouteHeader stgWorkOrderRouteHeaderRecord : childStgWorkOrderRouteHeaderRecords) {
                        boolean workOrderRouteHeaderRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgWorkOrderRouteHeader)
                                .map(obj -> (StgWorkOrderRouteHeader) obj)
                                .anyMatch(item -> item.getWorkOrderRouteHeaderId() == stgWorkOrderRouteHeaderRecord.getWorkOrderRouteHeaderId());

                        if(!workOrderRouteHeaderRowExists) {
                            stgWorkOrderRouteHeaderRecord.setrStatus(stgWorkOrderRecord.getrStatus());
                            objects.add(stgWorkOrderRouteHeaderRecord);
                            stgWorkOrderRouteHeaderList.add(stgWorkOrderRouteHeaderRecord);
                        }
                    }

                    // Find and add child STG Work Order Customer records
                    List<StgWoCustomer> childStgWoCustomerRecords = stgWoCustomerDAO.getWoCustomer(stgWorkOrderRecord.getBusinessUnit(), stgWorkOrderRecord.getWorkOrder());

                    for(StgWoCustomer stgWoCustomerRecord : childStgWoCustomerRecords) {
                        boolean woCustomerRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgWoCustomer)
                                .map(obj -> (StgWoCustomer) obj)
                                .anyMatch(item -> item.getWorkOrderCustomerId() == stgWoCustomerRecord.getWorkOrderCustomerId());

                        if(!woCustomerRowExists) {
                            stgWoCustomerRecord.setrStatus(stgWorkOrderRecord.getrStatus());
                            objects.add(stgWoCustomerRecord);
                        }
                    }

                    // Find and add child STG Serial Assign records
                    List<StgSerialAssign> childStgSerialAssignRecords = stgSerialAssignDAO.getStgSerialAssign(stgWorkOrderRecord.getBusinessUnit(), stgWorkOrderRecord.getWorkOrder());

                    for(StgSerialAssign stgSerialAssignRecord : childStgSerialAssignRecords) {
                        boolean SerialAssignRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgSerialAssign)
                                .map(obj -> (StgSerialAssign) obj)
                                .anyMatch(item -> item.getStgSerialAssignPk() == stgSerialAssignRecord.getStgSerialAssignPk());

                        if(!SerialAssignRowExists) {
                            stgSerialAssignRecord.setrStatus(stgWorkOrderRecord.getrStatus());
                            objects.add(stgSerialAssignRecord);
                        }
                    }
                }

                // Add child STG BOM Upper Records and its childs
                SaveAgentGridMaintenanceDataRequestDTO childBomUpperReq = new SaveAgentGridMaintenanceDataRequestDTO();
                childBomUpperReq.setAgentType("BOM");
                GetAgentMaintenanceGridGenericDataDTO childBomUpperData = new GetAgentMaintenanceGridGenericDataDTO();
                childBomUpperData.setStgBomUpperData(stgWoBomUpperList);
                childBomUpperReq.setSavedOrUpdatedObj(childBomUpperData);
                List<Object> childBomObjects = populateObjectAccordingtoAgentType(childBomUpperReq);
                if(childBomObjects != null && !childBomObjects.isEmpty()) {
                    objects.addAll(childBomObjects);
                }

                for(StgWorkOrder stgWorkOrderRecord : stgWorkOrderList) {
                    // Find child STG SBOM Upper records
                    List<StgBomUpper> childStgBomUpperRecords = stgBomDAO.getBomUppers(stgWorkOrderRecord.getBusinessUnit(), stgWorkOrderRecord.getWorkOrder());

                    for (StgBomUpper stgBomUpperRecord : childStgBomUpperRecords) {
                        boolean bomUpperRowExists = stgWoBomUpperList.stream()
                                .anyMatch(item -> item.getBomUpperId() == stgBomUpperRecord.getBomUpperId());

                        if (!bomUpperRowExists) {
                            stgBomUpperRecord.setrStatus(stgWorkOrderRecord.getrStatus());
                            childBomUpperReq = new SaveAgentGridMaintenanceDataRequestDTO();
                            childBomUpperReq.setAgentType("BOM");
                            childBomUpperData = new GetAgentMaintenanceGridGenericDataDTO();
                            childBomUpperData.setStgBomUpperData(Arrays.asList(stgBomUpperRecord));
                            childBomUpperReq.setSavedOrUpdatedObj(childBomUpperData);
                            childBomObjects = populateObjectAccordingtoAgentType(childBomUpperReq);
                            if(childBomObjects != null && !childBomObjects.isEmpty()) {
                                objects.addAll(childBomObjects);
                            }
                        }
                    }
                }
                List<StgBomLower> childStgBomLowerRecords = req.getSavedOrUpdatedObj().getStgBomLowerData();
                if(!isNull(childStgBomLowerRecords) && !childStgBomLowerRecords.isEmpty()) {
                    for (StgBomLower bomStgLowerRecord : childStgBomLowerRecords) {
                        boolean bomLowerRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgBomLower)
                                .map(obj -> (StgBomLower) obj)
                                .anyMatch(item -> item.getBomLowerId() == bomStgLowerRecord.getBomLowerId());

                        if (!bomLowerRowExists) {
                            objects.add(bomStgLowerRecord);
                        }
                    }
                }

                // Find and Add child STG Work Order Operation step records
                for(StgWorkOrderRouteHeader stgWorkOrderRouteHeaderRecord : stgWorkOrderRouteHeaderList) {
                    List<StgWorkOrderOperationSteps> childStgWorkOrderOperationStepsRecords = stgWorkOrderOperationStepsDAO.getStgWoOperationSteps(stgWorkOrderRouteHeaderRecord.getWorkOrderRouteHeaderId(), stgWorkOrderRouteHeaderRecord.getBusinessUnit(), Boolean.FALSE);

                    for(StgWorkOrderOperationSteps stgWorkOrderOperationStepsRecord : childStgWorkOrderOperationStepsRecords) {
                        boolean workOrderOperationStepsRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgWorkOrderOperationSteps)
                                .map(obj -> (StgWorkOrderOperationSteps) obj)
                                .anyMatch(item -> item.getWorkOrderRouteHeaderId() == stgWorkOrderOperationStepsRecord.getWorkOrderRouteHeaderId());

                        if(!workOrderOperationStepsRowExists) {
                            stgWorkOrderOperationStepsRecord.setrStatus(stgWorkOrderRouteHeaderRecord.getrStatus());
                            objects.add(stgWorkOrderOperationStepsRecord);
                        }
                    }
                }

                break;
            case "ASLOut":
                if(req.getSavedOrUpdatedObj().getgHostVendorPartStatusData() != null && !req.getSavedOrUpdatedObj().getgHostVendorPartStatusData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostVendorPartStatusData());
                }
                break;
            case "ReceiverOut":
                if(req.getSavedOrUpdatedObj().getgHostTransData() != null && !req.getSavedOrUpdatedObj().getgHostTransData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                }
                if(req.getSavedOrUpdatedObj().getgHostTransDispData() != null && !req.getSavedOrUpdatedObj().getgHostTransDispData().isEmpty()) {
                    req.getSavedOrUpdatedObj().getgHostTransDispData().stream().forEach(
                            item -> item.getgHostTrans().setGHostTransPk(item.getgHostTransPk()));
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransDispData());
                }
                break;
            case "Operation":
                if(req.getSavedOrUpdatedObj().getgHostTransData() != null && !req.getSavedOrUpdatedObj().getgHostTransData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                }
                if(req.getSavedOrUpdatedObj().getStgOperationData() != null && !req.getSavedOrUpdatedObj().getStgOperationData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgOperationData());
                }
                break;
            case "MaterialTransactions":
                if(req.getSavedOrUpdatedObj().getgHostTransData() != null && !req.getSavedOrUpdatedObj().getgHostTransData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                }
                if(req.getSavedOrUpdatedObj().getgHostTransDispData() != null && !req.getSavedOrUpdatedObj().getgHostTransDispData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransDispData());
                }
                break;
            case "SpecificCriteria":
                if(req.getSavedOrUpdatedObj().getStgSpecificCriteriaData() != null && !req.getSavedOrUpdatedObj().getStgSpecificCriteriaData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSpecificCriteriaData());
                }
                break;
            case "GtCalibration":
                List<StgGtCalRecord> gtCalRecordList = req.getSavedOrUpdatedObj().getStgGtCalRecordData();
                if(gtCalRecordList != null && !gtCalRecordList.isEmpty()) {
                    objects.addAll(gtCalRecordList);
                }
                if(req.getSavedOrUpdatedObj().getStgGtCalResultData() != null && !req.getSavedOrUpdatedObj().getStgGtCalResultData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGtCalResultData());
                }
                if(req.getSavedOrUpdatedObj().getStgGtCalStdUsedData() != null && !req.getSavedOrUpdatedObj().getStgGtCalStdUsedData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGtCalStdUsedData());
                }

                for (StgGtCalRecord stgGtCalRecord : gtCalRecordList) {
                    // Find and Add child STG GT Cal Result Records
                    List<StgGtCalResult> childStgGtCalResultRecords = stgGtCalResultDAO.getStgCalResultByCalRecord(stgGtCalRecord.getBusinessUnit(), stgGtCalRecord.getStgGtCalRecordId());
                    for (StgGtCalResult stgCalResultRecord : childStgGtCalResultRecords) {
                        boolean stgCalResultRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgGtCalResult)
                                .map(obj -> (StgGtCalResult) obj)
                                .anyMatch(item -> item.getStgGtCalResultId() == stgCalResultRecord.getStgGtCalResultId());

                        if (!stgCalResultRowExists) {
                            stgCalResultRecord.setrStatus(stgGtCalRecord.getrStatus());
                            objects.add(stgCalResultRecord);
                        }
                    }

                    // Find and Add child STG GT Cal STD Used Records
                    List<StgGtCalStdUsed> childStgGtCalStdUsedRecords = stgGtCalStdUsedDAO.getStgCalStdUsedByCalRecord(stgGtCalRecord.getBusinessUnit(), stgGtCalRecord.getStgGtCalRecordId());
                    for (StgGtCalStdUsed stgGtCalStdUsedRecord : childStgGtCalStdUsedRecords) {
                        boolean stgCalStdUsedRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgGtCalStdUsed)
                                .map(obj -> (StgGtCalStdUsed) obj)
                                .anyMatch(item -> item.getStgGtCalStdUsedId() == stgGtCalStdUsedRecord.getStgGtCalStdUsedId());

                        if (!stgCalStdUsedRowExists) {
                            stgGtCalStdUsedRecord.setrStatus(stgGtCalRecord.getrStatus());
                            objects.add(stgGtCalStdUsedRecord);
                        }
                    }
                }

                break;
            case "SNConfig":
                if(req.getSavedOrUpdatedObj().getStgSnConfigData() != null && !req.getSavedOrUpdatedObj().getStgSnConfigData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSnConfigData());
                }
                break;
            case "NC":
                List<StgNcHeader> stgNcHeaderList = req.getSavedOrUpdatedObj().getStgNcHeaderData();
                List<StgNcDetail> stgNcDetailList = req.getSavedOrUpdatedObj().getStgNcDetailData();
                if(stgNcHeaderList != null && !stgNcHeaderList.isEmpty()) {
                    objects.addAll(stgNcHeaderList);
                }
                if(stgNcDetailList != null && !stgNcDetailList.isEmpty()) {
                    objects.addAll(stgNcDetailList);
                }
                if(req.getSavedOrUpdatedObj().getStgNcSerialData() != null && !req.getSavedOrUpdatedObj().getStgNcSerialData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgNcSerialData());
                }

                for (StgNcHeader stgNcHeaderRecord : stgNcHeaderList) {
                    // Find and Add child STG NC Detail Records
                    List<StgNcDetail> childStgNcDetailRecords = stgNonconformDAO.getStgDetails(stgNcHeaderRecord.getHeaderId(), stgNcHeaderRecord.getBusinessUnit());
                    for (StgNcDetail stgNcDetailRecord : childStgNcDetailRecords) {
                        boolean stgNcDetailRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgNcDetail)
                                .map(obj -> (StgNcDetail) obj)
                                .anyMatch(item -> item.getDetailId() == stgNcDetailRecord.getDetailId());

                        if (!stgNcDetailRowExists) {
                            stgNcDetailRecord.setrStatus(stgNcHeaderRecord.getrStatus());
                            objects.add(stgNcDetailRecord);
                            stgNcDetailList.add(stgNcDetailRecord);
                        }
                    }
                }

                // Find and Add child STG NC Serial Records
                for(StgNcDetail stgNcDetailRecord : stgNcDetailList) {
                    List<StgNcSerial> childStgNcSerialRecords = stgNonconformDAO.getStgSerials(stgNcDetailRecord.getDetailId(), stgNcDetailRecord.getBusinessUnit());
                    for (StgNcSerial stgNcSerialRecord : childStgNcSerialRecords) {
                        boolean stgNcSerialRowExists = objects.stream()
                                .filter(obj -> obj instanceof StgNcSerial)
                                .map(obj -> (StgNcSerial) obj)
                                .anyMatch(item -> item.getDetailSnId() == stgNcSerialRecord.getDetailSnId());

                        if (!stgNcSerialRowExists) {
                            stgNcSerialRecord.setrStatus(stgNcDetailRecord.getrStatus());
                            objects.add(stgNcSerialRecord);
                        }
                    }
                }

                break;
            case "Gage":
                if(req.getSavedOrUpdatedObj().getStgGageMasterData() != null && !req.getSavedOrUpdatedObj().getStgGageMasterData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGageMasterData());
                }
                if(req.getSavedOrUpdatedObj().getStgGtTstStationData() != null && !req.getSavedOrUpdatedObj().getStgGtTstStationData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGtTstStationData());
                }
                break;
            case "VendorApproval":
                if(req.getSavedOrUpdatedObj().getgHostVendorStatusData() != null && !req.getSavedOrUpdatedObj().getgHostVendorStatusData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostVendorStatusData());
                }
                break;
            case "Manufacturing":
                if (req.getSavedOrUpdatedObj().getgHostTransData() != null && !req.getSavedOrUpdatedObj().getgHostTransData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                }
                break;
            case "SNAssignOut":
                if(req.getSavedOrUpdatedObj().getgHostSerialAssignments() != null && !req.getSavedOrUpdatedObj().getgHostSerialAssignments().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostSerialAssignments());
                }
                break;
            case "POClause":
                if(req.getSavedOrUpdatedObj().getStgClauseCodeData() != null && !req.getSavedOrUpdatedObj().getStgClauseCodeData().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getStgClauseCodeData());
                }
                break;
            case "LaborDataSync":
                if(req.getSavedOrUpdatedObj().getExternalClockDataList() != null && !req.getSavedOrUpdatedObj().getExternalClockDataList().isEmpty()) {
                    objects.addAll(req.getSavedOrUpdatedObj().getExternalClockDataList());
                }
                break;
            default:
                break;
        }

        return objects;
    }
}
