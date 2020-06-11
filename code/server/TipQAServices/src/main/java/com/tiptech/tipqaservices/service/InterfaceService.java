// LINT_TAG C5FE9BBA4821EF9D1B837E4BDBF397DB911FB687CE0A16D44850C519B8D27338
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.GBusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.StgGtCalRecordDAO;
import com.tiptech.tipqadatamodel.dao.StgNonconformDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AgentOptions;
import com.tiptech.tipqadatamodel.domain.GAgentOverwriteSettings;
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
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.InterfaceOptions;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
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
import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.domain.StgNcDetail;
import com.tiptech.tipqadatamodel.domain.StgNcHeader;
import com.tiptech.tipqadatamodel.domain.StgNcSerial;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.domain.StgReceiverStock;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgSnConfig;
import com.tiptech.tipqadatamodel.domain.StgSnTransactions;
import com.tiptech.tipqadatamodel.domain.StgSpecificCriteria;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentServersResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentTEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentTRIRoutingsOptions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DbConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.EmailMsgResponseDTO;
import com.tiptech.tipqadatamodel.dto.FilterOptionsDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MrpTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsResponseDTO;
import com.tiptech.tipqadatamodel.dto.RefreshSendAndCompleteResponseAndBUDTO;
import com.tiptech.tipqadatamodel.dto.SoapConnectionRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqaservices.dto.AgnetMaintenanceGridDynamicColumnDTO;
import com.tiptech.tipqaservices.dto.ChangeAgentStatusRequestDTO;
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
import com.tiptech.tipqaservices.dto.SmtpConnectionTestRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateHostOrganizationRequestDTO;
import com.tiptech.tipqaservices.dto.TipcpintfxsServiceClientBaseResponseDTO;

import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

import com.tiptech.tipqaservices.util.AgentUtil;
import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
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
    private AgentStatusDAO agentStatusDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GBusinessUnitDAO businessUnitDAO;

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


    public InterfaceProfileToBuDTO getInterfaceProfile(String profileName, String businessUnit) {
        return interfaceDAO.getInterfaceProfile(profileName, businessUnit);
    }
    
    public InterfaceProfileListResponseDTO getInterfaceProfiles(String businessUnit) {
        InterfaceProfileListResponseDTO response = new InterfaceProfileListResponseDTO();
        
        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfiles(businessUnit);
        response.setInterfaceProfileToBuDTO(interfaceProfiles);
        
        return response;
    }
    
    public Boolean saveInterfaceProfile(InterfaceProfileRequestDTO request) throws Exception {

        String revisedBy = userInfo.getLoginId();
        if(request.isIsCreating() && interfaceDAO.getInterfaceProfile(request.getProfileName()) != null){
            throw new Exception("DUPLICATE_PROFILE_NAME");
        }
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
            response.setMessage(e.toString());
        }
        if (!Objects.isNull(connection)) {
            connection.close();
        }
        return response;
    }
    
    public AgentInfoListResponseDTO getAgentInfo(long pk) throws SQLException, IOException {
        AgentInfoListResponseDTO response = new AgentInfoListResponseDTO();
        AgentInfoDTO agentStatus = interfaceDAO.getAgentsInfoByStatusPk(pk);
        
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
        GAgentStatus status = agentStatusDAO.getStatusByPK(request.getAgentStatusPk());
        boolean isChangeStatus = true;
        
        boolean missingScheduleInformation = (Strings.isBlank(request.getScheduleType()) || Strings.isBlank(request.getScheduleInterval()));
        boolean agentIsRunning = EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus());
        boolean userTriesToActivate = EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(request.getStatus());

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
                nextStartTime = dateUtils.getCurrentDBDate();
            }
            
            if(isChangeStatus){
                interfaceDAO.updateAgentStatusForAgent(request.getAgentStatusPk(), request.getStatus(), nextStartTime);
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
                    dateUtils.getCurrentDBDate(),
                    userInfo.getLoginId()
            );
        }
        List<AgentInfoDTO> agentsInfo = interfaceDAO.getAgentsInfo(request.getBusinessUnit(), request.getServiceType());
        response.setAgentInfoList(agentsInfo);
        
        return response;
    }
    
    public UpdateAgentStatusViewResponseDTO saveAgentsInfo(UpdateAgentStatusViewRequestDTO request) throws SQLException, IOException, Exception {
        AgentInfoDTO agentStatus = interfaceDAO.getAgentsInfoByStatusPk(request.getAgentStatusPk());
        if(request.isUpdateVendorOptions() == true) {
            GBusinessUnit bu = businessUnitDAO.getBusinessUnitObjectFromBUString(request.getCurrentBusinessUnit());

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
            response.setCurrentBusinsessUnit(businessUnitDAO.getBusinessUnitObjectFromBUString(request.getCurrentBusinessUnit()));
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
                    dateUtils.getCurrentDBDate(),
                    userInfo.getLoginId()
            );
            AgentInfoDTO agentInfoDTO = fillUpAgentInfoDTOForScheduleInfo(agentStatus.getAgentType(),
                    agentStatus.getInterfaceType(), request.getAgentOptions());
            String scheduleType = AgentUtil.getScheduleType(agentInfoDTO);
            String scheduleInterval = AgentUtil.getScheduleInterval(agentInfoDTO);
            interfaceDAO.changeNextStartTimeForActivatedAgent(agentStatus.getAgentOptionsPk(), scheduleType, scheduleInterval);
            if(request.getAgentServer() != null) {
                interfaceDAO.updateAgentServerForAgent(request.getAgentStatusPk(), request.getAgentServer());
            }
        }
        if(request.isUpdateOptions()== true && request.getInterfaceOptions()!= null && !request.getInterfaceOptions().isEmpty() && agentStatus.getInterfaceOptionsPk()!= 0) {
            interfaceDAO.updateAgentOptions(
                    agentStatus.getInterfaceOptionsPk(),
                    request.getInterfaceOptions(),
                    dateUtils.getCurrentDBDate(),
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
        response.setAgentInfo(interfaceDAO.getAgentsInfoByStatusPk(request.getAgentStatusPk()));
        
        if("CRONS".equals(response.getAgentInfo().getMrpType()) && "EMAIL".equals(response.getAgentInfo().getAgentType())) {
            AgentOptions agentOptions = response.getAgentInfo().getAgentOptions();
            agentOptions.tEmailOptions.smtpPwd = agentOptions.tEmailOptions.decryptPassword(agentOptions.tEmailOptions.smtpPwd);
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

    public GetAgentOverwriteSettingsResponseDTO getAgentOverwriteSettings(GetAgentOverwriteSettingsRequestDTO req) {
        GetAgentOverwriteSettingsResponseDTO response = new GetAgentOverwriteSettingsResponseDTO();
        response.setOverwriteSettings(this.getAgentOverwriteSettings(req.getInterfaceType(), req.getAgentType(), req.getBusinessUnit(), req.getMrpType()));
        return response;
    }

    public List<GAgentOverwriteSettings> getAgentOverwriteSettings(String interfaceType, String agentType, String businessUnit, String mrpType) {
        List<GAgentOverwriteSettings> response = interfaceDAO.getAgentOverwriteSettings(interfaceType,
               agentType, businessUnit);
        if(response != null && !response.isEmpty()) {
            return response;
        }
        response = new ArrayList<>();
        response.addAll(getFormattedOverwriteSettings(getStagingDomainClassForAgent(agentType),
                interfaceType, agentType, businessUnit, mrpType,  getStagingKeyFieldForAgent(agentType)));

        List<Pair<Class, String>> childDomains = getChildAgentClasses(agentType);
        for(Pair<Class, String> child : childDomains) {
            response.addAll(getFormattedOverwriteSettings(child.getLeft(), interfaceType, agentType, businessUnit, mrpType, child.getRight()));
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
        response.setMessage(NotificationService.testSmtpConnection(request.getSmtpServer(),
                Long.toString(request.getSmtpPort()),
                request.getSmtpUsername(),
                request.getSmtpPassword(),
                request.isSmtpUserAuth(),
                request.isSmtpUseTls()
        ));
        return response;
    }

    public EmailMsgResponseDTO resendErroredEmail(ResendErroredEmailRequest request) throws SQLException, IOException {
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
        Date today = dateUtils.getCurrentDBDate();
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
            try {
                TEmailOptions emailConfig = agentInfo.getAgentOptions().tEmailOptions;
                NotificationService.sendHTMLEmail(
                        NotificationService.createEmailSession(
                                emailConfig.smtpServer,
                                emailConfig.smtpPort != null ? Long.toString(emailConfig.smtpPort): "",
                                emailConfig.smtpUserName,
                                emailConfig.decryptPassword(emailConfig.smtpPwd),
                                Boolean.parseBoolean(emailConfig.smtpUserAuth),
                                Boolean.parseBoolean(emailConfig.smtpUseTLS)
                        ),
                        emailMsg.getFromEmail(),
                        emailConfig.smtpUserName,
                        emailMsg.getRecipntEmailAddr() != null ? emailMsg.getRecipntEmailAddr().replace(";", ",") : "",
                        ccList,
                        emailMsg.getSubject(),
                        emailMsg.getContent(),
                        today);
                emailMsg.setrStatus("D");
                emailMsg.setSentDate(today);
                emailMsg.setBothMessageText(successMessage);
            } catch (Exception ex) {
                ex.printStackTrace();
                emailMsg.setrStatus("E");
                emailMsg.setSentDate(today);
                String errorMessage = "";
                if ("INVALID_EMAIL_ADDRESS".equals(ex.getMessage())) {
                    errorMessage = "User <USER> does not have an valid Email Address".replace("<USER>", emailMsg.getRecipientCode() == null ? "": emailMsg.getRecipientCode());
                } else {
                    errorMessage = ex.getMessage();
                }
                emailMsg.setBothMessageText(errorMsgHeader + errorMessage);
            }
            emailMsgWebDAO.updateEmailMsgWebRecord(emailMsg);
            List<GEmailMsgWeb> updatedMsgs = new ArrayList<>();
            updatedMsgs.add(emailMsg);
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
                columnsSet1 = getAgentMaintenanceGridColumns(StgProject.class,"project");
                classes.add(columnsSet1);
                break;
            case "Customer":
                columnsSet1 = getAgentMaintenanceGridColumns(StgCustomer.class,"customer");
                columnsSet2 = getAgentMaintenanceGridColumns(StgCustomerSites.class,"customerSites");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType) || EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType)) {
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
                break;
            case "Inventory":
                columnsSet1 = getAgentMaintenanceGridColumns(StgSnTransactions.class,"snTransactions");
                columnsSet2 = getAgentMaintenanceGridColumns(StgLotTransactions.class, "lotTransactions");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "Personnel":
                columnsSet1 = getAgentMaintenanceGridColumns(StgPersonnel.class, "personnel");
                columnsSet2 = getAgentMaintenanceGridColumns(StgPersonnelBum.class, "personnelBum");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                if(EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType)) {
                    columnsSet3 = getAgentMaintenanceGridColumns(StgPersonnelBumJob.class, "personnelBumJob");
                    classes.add(columnsSet3);
                }
                break;
            case "POLine":
                columnsSet1 = getAgentMaintenanceGridColumns(StgPoLineItem.class,"poLineItem");
                columnsSet2 = getAgentMaintenanceGridColumns(StgPoLineItemClause.class,"poLineItemClause");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "Receiver":
                columnsSet1 = getAgentMaintenanceGridColumns(StgReceiver.class,"receiver");
                columnsSet2 = getAgentMaintenanceGridColumns(StgSerialNum.class,"serialNum");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                if(EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType)) {
                    columnsSet3 = getAgentMaintenanceGridColumns(StgReceiverDates.class, "receiverDates");
                    classes.add(columnsSet3);
                }
                break;
            case "RepairOrder":
                columnsSet1 = getAgentMaintenanceGridColumns(StgRepairOrder.class,"repairOrder");
                classes.add(columnsSet1);
                break;
            case "Routing":
                columnsSet1 = getAgentMaintenanceGridColumns(StgOperation.class,"operaion");
                columnsSet2 = getAgentMaintenanceGridColumns(StgRouting.class,"routing");
                classes.add(columnsSet1);
                classes.add(columnsSet2);
                break;
            case "SNAssign":
                columnsSet1 = getAgentMaintenanceGridColumns(IntSnTransTmp.class, "intSnTransStamp");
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
                columnsSet1 = getAgentMaintenanceGridColumns(GHostTrans.class,"gHostTrans");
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
                        add("rStatus");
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
                ignoredColumns = new ArrayList() {
                    {
                        add("businessUnit");
                    }
                };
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
            case "intSnTransStamp":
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
                        add("transId");
                        add("inspId");
                        add("inspBy");
                        add("ncsn");
                        add("hostOrganization");
                        add("errorMsg");
                        add("hostPoKey");
                        add("lineNumber");
                        add("useInvtAbbrv");
                        add("personnelId");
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
                        add("transId");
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
            default:
                ignoredColumns = new ArrayList();
                break;
        }
        return ignoredColumns;
    }
    
    public List<String> getNonEditableColumnForAgentMaintenance(String tableType) {
        List<String> nonEditableColumns;
        switch(tableType) {
            case "asl":
               nonEditableColumns = new ArrayList() {
                    {
                        add("id");
                        add("transactionType");
                        add("errorCode");
                        add("errorMsg");
                        
                    }
               };
               break;
            case "aslStatus":
                nonEditableColumns = new ArrayList() {
                    {
                        add("id");
                        add("transactionType");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "bomUpperLevel":
                nonEditableColumns = new ArrayList() {
                    {
                        add("bomUpperId");
                    }
                };
                break;
            case "bomLowerLevel":
                nonEditableColumns = new ArrayList() {
                    {
                        add("bomUpperId");
                        add("bomLowerId");
                    }
                };
                break;
            case "commCode":
                nonEditableColumns = new ArrayList() {
                    {
                        add("commCodeId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "project":
                nonEditableColumns = new ArrayList() {
                    {
                        add("projectId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "customer":
                nonEditableColumns = new ArrayList() {
                    {
                        add("customerId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "department":
                nonEditableColumns = new ArrayList() {
                    {
                        add("departmentId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "customerSites":
                nonEditableColumns = new ArrayList() {
                    {
                        add("customerSitesId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "customerSiteContacts":
                nonEditableColumns = new ArrayList() {
                    {
                        add("customerSiteContactsId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "itemMaster":
                nonEditableColumns = new ArrayList() {
                    {
                        add("itemMasterId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;

            case "personnel":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgPersonnelId");
                        add("errorCode");
                        add("errorMsg");
                        add("personnelId");
                    }
                };
                break;
            case "personnelBum":
                nonEditableColumns = new ArrayList() {
                    {
                        add("personnelBumId");
                        add("errorCode");
                        add("errorMsg");
                        add("personnelId");
                    }
                };
                break;
            case "personnelBumJob":
                nonEditableColumns = new ArrayList() {
                    {
                        add("personnelBumJobId");
                        add("errorCode");
                        add("errorMsg");
                        add("personnelId");
                    }
                };
                break;
            case "poLineItem":
                nonEditableColumns = new ArrayList() {
                    {
                        add("poLineItemId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "poLineItemClause":
                nonEditableColumns = new ArrayList() {
                    {
                        add("poLineItemClauseId");
                        add("errorCode");
                        add("errorMsg");        
                    }
                };
                break;
            case "receiver":
                nonEditableColumns = new ArrayList() {
                    {
                        add("receiverId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "receiverStock":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgReceiverStockId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "stgSnConfig":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgSnConfigId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "serialNum":
                nonEditableColumns = new ArrayList() {
                    {
                        add("serialNumId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "receiverDates":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgReceiverDatesId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "repairOrder":
                nonEditableColumns = new ArrayList() {
                    {
                        add("repairOrderId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "operaion":
                nonEditableColumns = new ArrayList() {
                    {
                        add("operationId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "routing":
                nonEditableColumns = new ArrayList() {
                    {
                        add("routeCodeId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "intSnTransStamp":
                nonEditableColumns = new ArrayList() {
                    {
                        add("intSnTransTmpPk");
                        add("fromHost");
                    }
                };
                break;
            case "vendor":
                nonEditableColumns = new ArrayList() {
                    {
                        add("vendorId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "vendorSites":
                nonEditableColumns = new ArrayList() {
                    {
                        add("vendorSitesId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "workCenter":
                nonEditableColumns = new ArrayList() {
                    {
                        add("workCenterId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "workOrder":
                nonEditableColumns = new ArrayList() {
                    {
                        add("workOrderId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "workOrderOperationSteps":
                nonEditableColumns = new ArrayList() {
                    {
                        add("workOrderOperationStepsId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "workOrderPickList":
                nonEditableColumns = new ArrayList() {
                    {
                        add("woPickListId");
                        add("errorCode");
                        add("errorMsg");
                        add("picklistSeqNo");
                        add("whoModified");
                        add("dateModified");
                    }
                };
                break;
            case "woBomUpperLevel":
                nonEditableColumns = new ArrayList() {
                    {
                        add("bomUpperId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "vendorPartStatus":
                nonEditableColumns = new ArrayList() {
                    {
                        add("transId");
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostTransDate");
                        add("errorMsg");
                    }
                };
                break;
            case "gHostVendorStatus":
                nonEditableColumns = new ArrayList() {
                    {
                        add("transId");
                        add("VNumber");
                        add("businessUnit");
                        add("errorMsg");
                    }
                };
                break;
            case "vendorCommodityStatus":
                nonEditableColumns = new ArrayList() {
                    {
                        add("transId");
                        add("businessUnit");
                        add("hostMrpType");
                        add("hostTransDate");
                    }
                };
                break;
            case "gHostTrans":
                nonEditableColumns = new ArrayList(){
                    {
                        add("qaOrderNumber");
                        add("transId");
                        add("businessUnit");
                        add("errorMsg");
                        add("moduleCode");
                        add("hostInspId");
                    }
                };
                break;
            case "gHostTransDisp":
                nonEditableColumns = new ArrayList(){
                    {
                        add("transId");
                        add("qaOrderNumber");
                        add("hostInspId");
                    }
                };
                break;
            case "snTransactions":
                nonEditableColumns = new ArrayList() {
                    {
                        add("hostLastImportDate");
                        add("hostLastModifiedDate");
                        add("businessUnit");
                        add("rStatus");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "specificCriteria":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgSpecificCriteriaId");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "lotTransactions":
                nonEditableColumns = new ArrayList() {
                    {
                        add("hostLastImportDate");
                        add("hostLastModifiedDate");
                        add("businessUnit");
                        add("rStatus");
                        add("errorCode");
                        add("errorMsg");
                        add("transType");
                    }
                };
                break;
            case "gHostTransOperation":
                nonEditableColumns = new ArrayList(){
                    {
                        add("moduleCode");
                        add("transtat");
                        add("businessUnit");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "gHostTransMaterialTransactions":
                nonEditableColumns = new ArrayList(){
                    {
                        add("transtat");
                        add("businessUnit");
                        add("moduleCode");
                        add("locatorId");
                        add("taskId");
                        add("projectId");
                    }
                };
                break;
            case "gHostTransDispMaterialTransactions":
                nonEditableColumns = new ArrayList(){
                    {
                        add("transtat");
                        add("businessUnit");
                        add("moduleCode");
                    }
                };
                break;
            case "gtCalibration":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgGtCalRecordPk");
                        add("errorCode");
                        add("errorMsg");
                        add("fileAttachment");
                        add("fileAttachmentBlob");
                    }
                };
                break;
            case "gtCalibrationResult":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgGtCalResultPk");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "gtCalibrationStdUsed":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgGtCalStdUsedPk");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "ncHeader":
                nonEditableColumns = new ArrayList(){
                    {
                        add("headerId");
                    }
                };
                break;
            case "ncDetail":
                nonEditableColumns = new ArrayList() {
                    {
                        add("headerId");
                        add("detailId");
                    }
                };
                break;
            case "ncSerial":
                nonEditableColumns = new ArrayList() {
                    {
                        add("detailId");
                        add("detailSnId");
                    }
                };
                break;
            case "gage":
                nonEditableColumns = new ArrayList() {
                    {
                        add("stgGageMasterPk");
                        add("errorCode");
                        add("errorMsg");
                    }
                };
                break;
            case "gHostTransManufacturing":
                nonEditableColumns = new ArrayList() {
                    {
                        add("qaOrderNumber");
                        add("transId");
                        add("businessUnit");
                        add("errorMsg");
                        add("moduleCode");
                    }
                };
                break;
            case "gHostSerialAssignments":
                nonEditableColumns = new ArrayList() {
                    {
                        add("transId");
                        add("businessUnit");
                        add("errorMsg");
                    }
                };
                break;
            default:
                nonEditableColumns = new ArrayList();
                break;
        }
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
                    column.setDataType("date");
                } else if(("Timestamp").equalsIgnoreCase(dataType)){
                    column.setDataType("datetime");
                }
                column.setIsEditable(!nonEditableWorkOrderFields.contains(field.getName()));
                columns.add(column);
            }
        }
        return columns;
    }
    
    public GetAgentMaintenanceGridDataResponseDTO getAgentMaintenanceGridData(GetAgentMaintenanceGridDataRequestDTO request) {
        GetAgentMaintenanceGridDataResponseDTO response = new GetAgentMaintenanceGridDataResponseDTO();
        if(request.getAgentType() != null && request.getBoundType() != null) {
            String agentType = request.getAgentType();
            String businessUnit = request.getBusinessUnit();
            List<String> statuses = request.getFilteredStatuses();
            String hostMrpType = request.getHostMrpType();
            String boundType = request.getBoundType();
            GetAgentMaintenanceGridGenericDataDTO gridResults = new GetAgentMaintenanceGridGenericDataDTO();
            List<FilterOptionsDTO> parentFilterOptions = Objects.isNull(request.getFilterOptions()) ? new ArrayList<>() : request.getFilterOptions();
            switch(agentType) {
                case "ASL":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "asl".equals(request.getParentTable())) {
                        List<StgAsl> stgAslData;
                        stgAslData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgAsl.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgAsl.class, businessUnit, hostMrpType ,statuses, boundType, null, null));
                        }
                        gridResults.setStgAslData(stgAslData);
                    } else if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType) &&
                            !StringHelper.isNullorEmpty(request.getParentTable()) && "aslStatus".equals(request.getParentTable())) {
                        List<StgAslStatus> stgAslStatusData;
                        stgAslStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgAslStatus.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgAslStatus.class, businessUnit, hostMrpType ,statuses, boundType, null, null));
                        }
                        gridResults.setStgAslStatusData(stgAslStatusData);
                    }
                    break;
                case "BOM":
                    FilterOptionsDTO bomUpperFilter = new FilterOptionsDTO("workOrder", "=", "string");
                    List<String> filterValues = new ArrayList<>();
                    filterValues.add("N/A");
                    bomUpperFilter.setStringValues(filterValues);
                    parentFilterOptions.add(bomUpperFilter);
                    List<StgBomUpper> stgBomUpperData;
                    stgBomUpperData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgBomUpper.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgBomUpper.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgBomUpperData(stgBomUpperData);
                    List<FilterOptionsDTO> bomLowerFilterOptions = new ArrayList<>();
                    if(!stgBomUpperData.isEmpty()) {
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("bomUpperId", "=", "number");
                        List<Long> filterChildValues = stgBomUpperData.stream().map(StgBomUpper::getBomUpperId).collect(Collectors.toList());
                        childFilter.setNumberValues(filterChildValues);
                        bomLowerFilterOptions.add(childFilter);
                        List<StgBomLower> stgBomLowerData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgBomLower.class, businessUnit, null, statuses, boundType, null, null, null, bomLowerFilterOptions, null);
                        gridResults.setStgBomLowerData(stgBomLowerData);
                    } else {
                        gridResults.setStgBomLowerData(new ArrayList<>());
                    }
                    break;
                case "Department":
                    List<StgDepartment> departmentsData;
                    departmentsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgDepartment.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgDepartment.class, businessUnit, hostMrpType ,statuses, boundType, null, null));
                    }
                    gridResults.setStgDepartmentsData(departmentsData);
                    break;
                case "Commodity":
                    List<StgCommCode> stgCommCodeData;
                    stgCommCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCommCode.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgCommCode.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgCommCodeData(stgCommCodeData);
                    break;
                case "Contract":
                    List<StgProject> stgProjectData;
                    stgProjectData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgProject.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgProject.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgProjectData(stgProjectData);
                    break;
                case "Customer":
                    List<StgCustomer> stgCustomerData;
                    stgCustomerData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCustomer.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgCustomer.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgCustomerData(stgCustomerData);
                    List<FilterOptionsDTO> customerSitesFilterOptions = new ArrayList<>();
                    if(!stgCustomerData.isEmpty()) {
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("customerNumber", "=", "string");
                        List<String> filterChildValues = stgCustomerData.stream().map(StgCustomer::getCustomerNumber).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        customerSitesFilterOptions.add(childFilter);
                        List<StgCustomerSites> stgCustomerSitesData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCustomerSites.class, businessUnit, null, statuses, boundType, null, null, null, customerSitesFilterOptions, null);
                        gridResults.setStgCustomerSitesData(stgCustomerSitesData);
                        if (EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType) || EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType)) {
                            List<StgCustomerSiteContacts> stgCustomerSiteContactsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCustomerSiteContacts.class, businessUnit, null, statuses, boundType, null, null, null, customerSitesFilterOptions, null);
                            gridResults.setStgCustomerSiteContactsData(stgCustomerSiteContactsData);
                        }
                    }  else {
                        gridResults.setStgCustomerSitesData(new ArrayList<>());
                        gridResults.setStgCustomerSiteContactsData(new ArrayList<>());
                    }
                    break;
                case "ItemMaster":
                    List<StgItemMaster> stgItemMasterData;
                    stgItemMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgItemMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgItemMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgItemMasterData(stgItemMasterData);
                    break;
                case "Inventory":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "snTransactions".equals(request.getParentTable())) {
                        List<StgSnTransactions> stgSnTransactionsData;
                        stgSnTransactionsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSnTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgSnTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgSnTransactionsData(stgSnTransactionsData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "lotTransactions".equals(request.getParentTable())) {
                        List<StgLotTransactions> stgLotTransactionsData;
                        stgLotTransactionsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgLotTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgLotTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgLotTransactionsData(stgLotTransactionsData);
                    }
                    break;
                case "Personnel":
                    List<StgPersonnel> stgPersonnelData;
                    stgPersonnelData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPersonnel.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgPersonnel.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgPersonnelData(stgPersonnelData);
                    List<FilterOptionsDTO> personnelBumFilterOptions = new ArrayList<>();
                    if(!stgPersonnelData.isEmpty()) {
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("personnelId", "=", "string");
                        List<String> filterChildValues = stgPersonnelData.stream().map(StgPersonnel::getPersonnelId).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        personnelBumFilterOptions.add(childFilter);
                        List<StgPersonnelBum> stgPersonnelBumData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPersonnelBum.class, businessUnit, null, statuses, boundType, null, null, null, personnelBumFilterOptions, null);
                        gridResults.setStgPersonnelBumData(stgPersonnelBumData);
                        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType)) {
                            List<StgPersonnelBumJob> stgPersonnelBumJobData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPersonnelBumJob.class, businessUnit, null, statuses, boundType, null, null, null, personnelBumFilterOptions, null);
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
                        stgPoLineItemData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPoLineItem.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgPoLineItem.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgPoLineItemData(stgPoLineItemData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "poLineItemClause".equals(request.getParentTable())) {
                        List<StgPoLineItemClause> stgPoLineItemClauseData;
                        stgPoLineItemClauseData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPoLineItemClause.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgPoLineItemClause.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgPoLineItemClauseData(stgPoLineItemClauseData);
                    }
                    break;
                case "Receiver":
                    List<StgReceiver> stgReceiverData;
                    stgReceiverData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgReceiver.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgReceiver.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgReceiverData(stgReceiverData);
                    List<FilterOptionsDTO> serialNumFilterOptions = new ArrayList<>();
                    if(!stgReceiverData.isEmpty()) {
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("receiverNum", "=", "string");
                        List<String> filterChildValues = stgReceiverData.stream().map(StgReceiver::getReceiverNum).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        serialNumFilterOptions.add(childFilter);
                        List<StgSerialNum> stgSerialNumData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSerialNum.class, businessUnit, null, statuses, boundType, null, null, null, serialNumFilterOptions, null);
                        gridResults.setStgSerialNumData(stgSerialNumData);
                        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(hostMrpType)) {
                            List<StgReceiverDates> stgReceiverDatesData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgReceiverDates.class, businessUnit, null, statuses, boundType, null, null, null, serialNumFilterOptions, null);
                            gridResults.setStgReceiverDatesData(stgReceiverDatesData);
                        }
                    }  else {
                        gridResults.setStgSerialNumData(new ArrayList<>());
                        gridResults.setStgReceiverDatesData(new ArrayList<>());
                    }
                    break;
                case "RepairOrder":
                    List<StgRepairOrder> stgRepairOrderData;
                    stgRepairOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgRepairOrder.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgRepairOrder.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgRepairOrderData(stgRepairOrderData);
                    break;
                case "Routing":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "operation".equals(request.getParentTable())) {
                        List<StgOperation> stgOperationData;
                        stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "routing".equals(request.getParentTable())) {
                        List<StgRouting> stgRouteCodeData;
                        stgRouteCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgRouting.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgRouting.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgRouteCodeData(stgRouteCodeData);
                    }
                    break;
                case "SNAssign":
                    List<IntSnTransTmp> snTransStampData;
                    snTransStampData = interfaceDAO.getStgGridDataByBuAndHostMrpType(IntSnTransTmp.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(IntSnTransTmp.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setIntSnTransStampData(snTransStampData);
                    break;
                case "Vendor":
                    List<StgVendor> stgVendorData;
                    stgVendorData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgVendor.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgVendor.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgVendorData(stgVendorData);
                    List<FilterOptionsDTO> vendorSitesFilterOptions = new ArrayList<>();
                    if(!stgVendorData.isEmpty()) {
                        FilterOptionsDTO childFilter = new FilterOptionsDTO("vNumber", "=", "string");
                        List<String> filterChildValues = stgVendorData.stream().map(StgVendor::getvNumber).collect(Collectors.toList());
                        childFilter.setStringValues(filterChildValues);
                        vendorSitesFilterOptions.add(childFilter);
                        List<StgVendorSites> stgVendorSitesData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgVendorSites.class, businessUnit, null, statuses, boundType, null, null, null, vendorSitesFilterOptions, null);
                        gridResults.setStgVendorSitesData(stgVendorSitesData);
                    }  else {
                        gridResults.setStgVendorSitesData(new ArrayList<>());
                    }
                    break;
                case "WorkCenter":
                    List<StgWorkCenter> stgWorkCenterdata;
                    stgWorkCenterdata = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkCenter.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgWorkCenter.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgWorkCenterData(stgWorkCenterdata);
                    break;
                case "WorkOrder":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "workOrder".equals(request.getParentTable())) {
                        List<StgWorkOrder> stgWorkOrderData;
                        stgWorkOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkOrder.class, businessUnit, hostMrpType, statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgWorkOrder.class, businessUnit, hostMrpType, statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgWorkOrderData(stgWorkOrderData);
                        List<FilterOptionsDTO> workOrderRouterFilterOptions = new ArrayList<>();
                        if (!stgWorkOrderData.isEmpty()) {
                            FilterOptionsDTO childFilter = new FilterOptionsDTO("workOrder", "=", "string");
                            List<String> filterChildValues = stgWorkOrderData.stream().map(StgWorkOrder::getWorkOrder).collect(Collectors.toList());
                            childFilter.setStringValues(filterChildValues);
                            workOrderRouterFilterOptions.add(childFilter);
                            List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkOrderRouteHeader.class, businessUnit, null, statuses, boundType, null, null, null, workOrderRouterFilterOptions, null);
                            gridResults.setStgWorkOrderRouteHeaderData(stgWorkOrderRouteHeaderData);
                            List<FilterOptionsDTO> workOrderOperationStepFilterOptions = new ArrayList<>();
                            if (!stgWorkOrderRouteHeaderData.isEmpty()) {
                                childFilter = new FilterOptionsDTO("workOrderRouteHeaderId", "=", "number");
                                List<Long> filterChildValuesOperationStep = stgWorkOrderRouteHeaderData.stream().map(StgWorkOrderRouteHeader::getWorkOrderRouteHeaderId).collect(Collectors.toList());
                                childFilter.setNumberValues(filterChildValuesOperationStep);
                                workOrderOperationStepFilterOptions.add(childFilter);
                                List<StgWorkOrderOperationSteps> stgWorkOrderOperationStepData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkOrderOperationSteps.class, businessUnit, null, statuses, boundType, null, null, null, workOrderOperationStepFilterOptions, null);
                                gridResults.setStgWorkOrderOperationSteps(stgWorkOrderOperationStepData);
                            } else {
                                gridResults.setStgWorkOrderOperationSteps(new ArrayList<>());
                            }
                            List<StgWoPickList> stgWoPickListData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWoPickList.class, businessUnit, hostMrpType, statuses, boundType, null, null, null, workOrderRouterFilterOptions, null);
                            gridResults.setStgWoPickListData(stgWoPickListData);
                            List<StgBomUpper> stgWoBomUpperData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgBomUpper.class, businessUnit, hostMrpType, statuses, boundType, null, null, null, workOrderRouterFilterOptions, null);
                            gridResults.setStgBomUpperData(stgWoBomUpperData);
                            bomLowerFilterOptions = new ArrayList<>();
                            if (!stgWoBomUpperData.isEmpty()) {
                                childFilter = new FilterOptionsDTO("bomUpperId", "=", "number");
                                List<Long> filterChildValuesBom = stgWoBomUpperData.stream().map(StgBomUpper::getBomUpperId).collect(Collectors.toList());
                                childFilter.setNumberValues(filterChildValuesBom);
                                bomLowerFilterOptions.add(childFilter);
                                List<StgBomLower> stgWorBomLowerData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgBomLower.class, businessUnit, null, statuses, boundType, null, null, null, bomLowerFilterOptions, null);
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
                        stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    }
                    break;
                case "ASLOut":
                    List<GHostVendorPartStatus> gHostVendorPartStatusData;
                    gHostVendorPartStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostVendorPartStatus.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostVendorPartStatus.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setgHostVendorPartStatusData(gHostVendorPartStatusData);
                    break;
                case "ReceiverOut":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTrans".equals(request.getParentTable())) {
                        List<GHostTrans> gHostTransData;
                        gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "RI", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "RI", parentFilterOptions));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                        if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType)) {
                            List<FilterOptionsDTO> receiverOutFilterOptions = new ArrayList<>();
                            if(!gHostTransData.isEmpty()) {
                                FilterOptionsDTO childFilter = new FilterOptionsDTO("qaOrderNumber", "=", "string");
                                List<String> filterChildValues = gHostTransData.stream().map(GHostTrans::getQaOrderNumber).collect(Collectors.toList());
                                childFilter.setStringValues(filterChildValues);
                                receiverOutFilterOptions.add(childFilter);
                                List<GHostTransDisp> gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null, statuses, boundType, "RI", null, null, receiverOutFilterOptions, null);
                                gridResults.setgHostTransDispData(gHostTransDispData);
                            }  else {
                                gridResults.setgHostTransDispData(new ArrayList<>());
                            }
                        }
                    } else if(!EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType) && !StringHelper.isNullorEmpty(request.getParentTable())
                            && "gHostTransDisp".equals(request.getParentTable())) {
                        List<GHostTransDisp> gHostTransDispData;
                        gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "RI", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "RI", parentFilterOptions));
                        }
                        gridResults.setgHostTransDispData(gHostTransDispData);
                    }
                    break;
                case "VendorApproval":
                    List<GHostVendorStatus> gHostVendorStatusData;
                    gHostVendorStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostVendorStatus.class, businessUnit, null ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostVendorStatus.class, businessUnit, null ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setgHostVendorStatusData(gHostVendorStatusData);
                    break;
                case "Operation":
                    if ("out".equals(boundType)) {
                        List<GHostTrans> gHostTransData;
                        String moduleCode = "";
                        if(EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType)) {
                            moduleCode = "IP;SN";
                        } else if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType)) {
                            moduleCode = "SFE";
                        }
                        gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null, statuses, boundType, moduleCode, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, moduleCode, parentFilterOptions));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                    } else {
                        List<StgOperation> stgOperationData;
                        stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    }
                    break;
                case "MaterialTransactions":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTrans".equals(request.getParentTable())) {
                        List<GHostTrans> gHostTransData;
                        gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "TCM", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "TCM", parentFilterOptions));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTransDisp".equals(request.getParentTable())) {
                        List<GHostTransDisp> gHostTransDispData;
                        gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "TCM", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "TCM", parentFilterOptions));
                        }
                        gridResults.setgHostTransDispData(gHostTransDispData);
                    }
                    break;
                case "ReceiverStock":
                    List<StgReceiverStock> stgReceiverStockData;
                    stgReceiverStockData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgReceiverStock.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgReceiverStock.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgReceiverStockData(stgReceiverStockData);
                    break;
                case "SpecificCriteria":
                    List<StgSpecificCriteria> stgSpecificCriteriaData;
                    stgSpecificCriteriaData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSpecificCriteria.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgSpecificCriteria.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgSpecificCriteriaData(stgSpecificCriteriaData);
                    break;
                case "GtCalibration":
                    List<StgGtCalRecord> stgGtCalRecordData;
                    stgGtCalRecordData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGtCalRecord.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgGtCalRecord.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    List<Long> calRecordIds = stgGtCalRecordData.stream().map(StgGtCalRecord::getStgGtCalRecordId).collect(Collectors.toList());
                    List<StgGtCalResult> stgGtCalResultData = calRecordIds.size() > 0 ? stgGtCalRecordDAO.getCalResultChildrenData(calRecordIds) : new ArrayList<>();
                    List<StgGtCalStdUsed> stgGtCalStdUsedData = calRecordIds.size() > 0 ? stgGtCalRecordDAO.getCalStdUsedChildrenData(calRecordIds) : new ArrayList<>();
                    gridResults.setStgGtCalRecordData(stgGtCalRecordData);
                    gridResults.setStgGtCalResultData(stgGtCalResultData);
                    gridResults.setStgGtCalStdUsedData(stgGtCalStdUsedData);
                    break;
                case "SNConfig":
                     List<StgSnConfig> stgSnConfigData;
                     stgSnConfigData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSnConfig.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                     if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                         response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgSnConfig.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                     }
                     gridResults.setStgSnConfigData(stgSnConfigData);
                     break;
                case "NC":
                    List<StgNcHeader> stgNcHeaderData;
                    stgNcHeaderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgNcHeader.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgNcHeader.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    List<Long> headerIds = stgNcHeaderData.stream().map(StgNcHeader::getHeaderId).collect(Collectors.toList());
                    List<StgNcDetail> stgNcDetailData = headerIds.size() > 0 ? stgNonconformDAO.getStgDetails(headerIds) : new ArrayList<>();
                    List<StgNcSerial> stgNcSerialData = headerIds.size() > 0 ? stgNonconformDAO.getStgSerials(headerIds) : new ArrayList<>();
                    gridResults.setStgNcHeaderData(stgNcHeaderData);
                    gridResults.setStgNcDetailData(stgNcDetailData);
                    gridResults.setStgNcSerialData(stgNcSerialData);
                    break;
                case "Gage":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gage".equals(request.getParentTable())) {
                        List<StgGageMaster> stgGageMasterData;
                        stgGageMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGageMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgGageMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgGageMasterData(stgGageMasterData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "gtTstStation".equals(request.getParentTable())) {
                        List<StgGtTstStation> stgGtTstStationData;
                        stgGtTstStationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGtTstStation.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgGtTstStation.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgGtTstStationData(stgGtTstStationData);
                    }
                    break;
                case "Manufacturing":
                    List<GHostTrans> gHostTransData;
                    gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null, statuses, boundType, "SFE", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null, statuses, boundType, "SFE", parentFilterOptions));
                    }
                    gridResults.setgHostTransData(gHostTransData);
                    break;
                case "SNAssignOut":
                    List<GHostSerialAssignments> gHostSerialAssignments;
                    gHostSerialAssignments = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostSerialAssignments.class, businessUnit, null, statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostSerialAssignments.class, businessUnit, null, statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setgHostSerialAssignments(gHostSerialAssignments);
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
            switch(req.getAgentType()) {
                case "ASL":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgAslData());
                    if(req.getSavedOrUpdatedObj().getStgAslStatusData() != null) {
                        objects.addAll(req.getSavedOrUpdatedObj().getStgAslStatusData());
                    }
                    break;
                case "BOM":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgBomUpperData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgBomLowerData());
                    break;
                case "Commodity":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgCommCodeData());
                    break;
                case "Contract":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgProjectData());
                    break;
                case "Customer":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgCustomerData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgCustomerSitesData());
                    if(req.getSavedOrUpdatedObj().getStgCustomerSiteContactsData() != null) {
                        objects.addAll(req.getSavedOrUpdatedObj().getStgCustomerSiteContactsData());
                    }
                    break;
                case "Department":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgDepartmentsData());
                    break;
                case "ItemMaster":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgItemMasterData());
                    break;
                case "Inventory":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSnTransactionsData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgLotTransactionsData());
                    break;
                case "Personnel":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgPersonnelData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgPersonnelBumData());
                    if(req.getSavedOrUpdatedObj().getStgPersonnelBumJobData() != null) {
                        objects.addAll(req.getSavedOrUpdatedObj().getStgPersonnelBumJobData());
                    }
                    break;
                case "POLine":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgPoLineItemData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgPoLineItemClauseData());
                    break;
                case "Receiver":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgReceiverData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSerialNumData());
                    if(req.getSavedOrUpdatedObj().getStgReceiverDatesData() != null) {
                        objects.addAll(req.getSavedOrUpdatedObj().getStgReceiverDatesData());
                    }
                    break;
                case "ReceiverStock":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgReceiverStockData());
                    break;
                case "RepairOrder":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgRepairOrderData());
                    break;
                case "Routing":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgOperationData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgRouteCodeData());
                    break;
                case "Vendor":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgVendorData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgVendorSitesData());
                    break;
                case "SNAssign":
                    objects.addAll(req.getSavedOrUpdatedObj().getIntSnTransStampData());
                    break;
                case "WorkCenter":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWorkCenterData());
                    break;
                case "WorkOrder":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWorkOrderData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWorkOrderRouteHeaderData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWorkOrderOperationSteps());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgOperationData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgWoPickListData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgBomUpperData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgBomLowerData());
                    break;
                case "ASLOut":
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostVendorPartStatusData());
                    break;
                case "ReceiverOut":
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransDispData());
                    break;
                case "Operation":
                    if(req.getSavedOrUpdatedObj().getgHostTransData() != null) {
                        objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                    }
                    if(req.getSavedOrUpdatedObj().getStgOperationData() != null) {
                        objects.addAll(req.getSavedOrUpdatedObj().getStgOperationData());
                    }
                    break;
                case "MaterialTransactions":
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostTransDispData());
                    break;
                case "SpecificCriteria":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSpecificCriteriaData());
                    break;
                case "GtCalibration":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGtCalRecordData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGtCalResultData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGtCalStdUsedData());
                    break;
                 case "SNConfig":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgSnConfigData());
                    break;
                case "NC":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgNcHeaderData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgNcDetailData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgNcSerialData());
                    break;
                case "Gage":
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGageMasterData());
                    objects.addAll(req.getSavedOrUpdatedObj().getStgGtTstStationData());
                    break;
                case "VendorApproval":
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostVendorStatusData());
                    break;
                case "Manufacturing":
                    if (req.getSavedOrUpdatedObj().getgHostTransData() != null) {
                        objects.addAll(req.getSavedOrUpdatedObj().getgHostTransData());
                    }
                    break;
                case "SNAssignOut":
                    objects.addAll(req.getSavedOrUpdatedObj().getgHostSerialAssignments());
                    break;
                default:
                    break;
            }
            return interfaceDAO.saveOrUpdateObjectList(objects);
        }
        return false;
    }

    public TipcpintfxsServiceClientBaseResponseDTO testSoapMethod(SoapConnectionRequestDTO request) throws Exception {
        TipcpintfxsServiceClientBaseResponseDTO soapResponse = null;
        try {

            List<AgentInfoDTO> angentInfoList = interfaceDAO.getAgentsInfo(request.getBusinessUnit(), request.getMrpType());

            AgentInfoDTO agentInfo = angentInfoList.stream()
                    .filter(item -> { return request.getAgentType().equals(item.getAgentType()); })
                    .collect(Collectors.toList()).get(0);

            soapResponse = interfaceTipQaToDeltekService.testSoapMethod(request.getCompanyId(),
                    request.getSystemName(), request.getWsTokenUserName(), request.getWsTokenPassword(), request.getVendorId(), request.getSoapMethodXml(), agentInfo);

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
                        "PRODUCT_SUBGROUP", "COTS_ITEM", "EXTERNALLY_MANAGED", "PROD_GROUP", "PART_STD_COST", };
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
            case DELTEK:
                missingColumns = new String[]{"LOGINID_ALIAS", "DATE_ASSIGNED", "INSP_STAMP_ID", "WORK_CENTER",
                        "DEV_PLAN_CREATED", "SHOW_STATUS", "PART_BUYER", "PART_PLANNER", "DATE_ASSESSED",
                        "NEXT_ASSESSMENT_DATE", "RECEIVE_AM_EMAIL", "RECEIVE_CA_EMAIL", "RECEIVE_CH_EMAIL", "RECEIVE_DM_EMAIL",
                        "RECEIVE_GT_EMAIL", "RECEIVE_NC_EMAIL", "RECEIVE_RI_EMAIL", "RECEIVE_SPR_EMAIL", "RECEIVE_TM_EMAIL",
                        "TM_AC_RECORD", "VALID_DL", "DEV_PLAN_CREATED" };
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
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[]{"PURCH_PRICE", "HOST_PO_KEY", "INSP_PRIORITY", "MFG_PART_NUMBER", "SUPPLIER_PART_NUMBER",
                        "CUSTOMER_NUMBER", "ATTACHMENT_GRP", "PARENT_TRANSACTION_ID", "LOT_NUMBER", "WORK_ORDER",
                        "STEP_ORDER_DESC", "INSP_ORIGIN", "TRANSACTION_TYPE", "PROJECT_ID", "TASK_ID", "STEP_ORDER",
                        "ATTACHMENT_GRP", "ATTACHMENT_ONLY_UPDATE" };
                break;
            case ORACLE:
                missingColumns = new String[]{"HOST_PO_KEY", "INSP_PRIORITY", "MFG_PART_NUMBER", "SUPPLIER_PART_NUMBER",
                        "RECEIPT_LINE", "MANUFACTURER", "DUE_DATE", "FACTORY_CODE", "DATE_COMPLETED", "UNIT_OF_MEASURE",
                        "INSP_ORIGIN", "STEP_ORDER", "ATTACHMENT_GRP" , "ATTACHMENT_ONLY_UPDATE"};
                break;
            default:
                break;
        }
        return Arrays.asList(missingColumns);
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
            default:
                break;
        }
        return Arrays.asList(missingColumns);
    }

    public List<String> getMissingColumnsInERPForWorkOrder(String mrpType) {
        String[] missingColumns = {};
        switch (EnumTypes.MRP_TYPE.getType(mrpType)) {
            case DELTEK:
                missingColumns = new String[]{"PRODUCT_GROUP", "PRODUCT_SUBGROUP", "FRACAS_IDENTIFIER", "ACTUAL_COST",
                        "ACCT_CLASS_CODE", "REPAIR_NUMBER", "TOTAL_INCURRED_COST", "CONTRACT", "COMPLETION_SUBINVENTORY",
                        "PROJECT_ID", "TASK_ID", "PLANNING_GROUP", "MRP_ROUTE_REV", "ALTERNATE", "HOST_WORK_ORDER_PRIORITY",
                        "LOT_CODE" };
                break;
            case ORACLE:
                missingColumns = new String[]{"PART_STD_COST", "CONFIG_EFF_DATE", "BOM_CONFIG_ID", "WORK_SUPERVISOR",
                        "PRODUCT_GROUP", "PRODUCT_SUBGROUP", "FRACAS_IDENTIFIER", "ACTUAL_COST", "REPAIR_NUMBER", "TOTAL_INCURRED_COST" };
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
}
