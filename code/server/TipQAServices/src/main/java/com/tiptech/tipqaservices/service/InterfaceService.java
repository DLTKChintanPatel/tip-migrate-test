// LINT_TAG 8E1998330E583C8B6FD17737A99E203EFC6CF6FD923886D14AFD0DF1EA6C4E17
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
import com.tiptech.tipqadatamodel.domain.AgentOptions;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.GHostSerialAssignments;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.InterfaceOptions;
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
import java.util.List;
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
        response.setOverwriteSettings(interfaceDAO.getAgentOverwriteSettings(req.getInterfaceType(), req.getAgentType(), req.getBusinessUnit()));
        return response;
    }
    
    public GetAgentOverwriteSettingsResponseDTO saveAgentOverwriteSettings(GetAgentOverwriteSettingsResponseDTO req) {
        GetAgentOverwriteSettingsResponseDTO response = new GetAgentOverwriteSettingsResponseDTO();
        interfaceDAO.saveOrUpdateObjectList(req.getOverwriteSettings());
        response.setOverwriteSettings(interfaceDAO.getAgentOverwriteSettings(req.getInterfaceType(), req.getAgentType(), req.getBusinessUnit()));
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
                        add("dfltBusinessUnit");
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

//    public List<StgCustomerSites> filterCustomerDataByHostMrpType(List<StgCustomerSites> stgCustomerSitesData, List<StgCustomer> stgCustomerData){
//        List<StgCustomerSites> stgCustomerSitesList = new ArrayList<>();
//        for(StgCustomer stgCustomer: stgCustomerData) {
//
//            for(StgCustomerSites stgCustomerSites: stgCustomerSitesData){
//                if(stgCustomerSites.getCustomerNumber().equals(stgCustomer.getCustomerNumber())){
//                    stgCustomerSitesList.add(stgCustomerSites);
//                }
//            }
//        }
//
//        return stgCustomerSitesList;
//    }
//
//    public  List<StgCustomerSiteContacts> filterCustomerSiteDataByHostMrpType(List<StgCustomerSiteContacts> customerSitesContactData, List<StgCustomerSites> stgCustomerSitesData){
//        List<StgCustomerSiteContacts> stgCustomerSiteContacts = new ArrayList<>();
//        for(StgCustomerSites stgCustomerSites: stgCustomerSitesData) {
//
//            for(StgCustomerSiteContacts stgCustomerSiteContactData: customerSitesContactData){
//                if(stgCustomerSiteContactData.getCustomerNumber().equals(stgCustomerSites.getCustomerNumber()) && stgCustomerSiteContactData.getHostAddressId().equals(stgCustomerSites.getHostAddressId())){
//                    stgCustomerSiteContacts.add(stgCustomerSiteContactData);
//                }
//            }
//        }
//        return stgCustomerSiteContacts;
//    }
//
//    public List<StgVendorSites> filterStgVendorSitesDataByHostMrpType(List<StgVendorSites> stgVendorSitesData, List<StgVendor> stgVendorData){
//        List<StgVendorSites> filterStgVendorSitesList = new ArrayList<>();
//        for(StgVendor stgVendor: stgVendorData) {
//
//            for(StgVendorSites stgVendorSites: stgVendorSitesData){
//                if(stgVendorSites.getvNumber().equals(stgVendor.getvNumber())){
//                    filterStgVendorSitesList.add(stgVendorSites);
//                }
//            }
//        }
//        return filterStgVendorSitesList;
//    }
//
//    public List<StgSerialNum> filterStgReceiverByHostMrpType(List<StgSerialNum> stgSerialNumData, List<StgReceiver> stgReceiverData){
//        List<StgSerialNum> stgSerialNumList = new ArrayList<>();
//        for(StgReceiver stgReceiver: stgReceiverData) {
//
//            for(StgSerialNum stgSerialNum: stgSerialNumData){
//                if(stgSerialNum.getReceiverNum().equals(stgReceiver.getReceiverNum())){
//                    stgSerialNumList.add(stgSerialNum);
//                }
//            }
//        }
//        return stgSerialNumList;
//    }
//
//    public List<GHostTransDisp> filterGhostTransDispData(List<GHostTrans> gHostTransList, List<GHostTransDisp> gHostTransDispList) {
//        List<GHostTransDisp> filteredHostTransDisp = new ArrayList<>();
//        for(GHostTrans gHostTrans : gHostTransList) {
//            for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
//                if(gHostTrans.getQaOrderNumber() != null && gHostTrans.getQaOrderNumber().equals(gHostTransDisp.getQaOrderNumber())
//                        && gHostTrans.getHostInspId() != null && gHostTrans.getHostInspId().equals(gHostTransDisp.getHostInspId())
//                ) {
//                    filteredHostTransDisp.add(gHostTransDisp);
//                }
//            }
//        }
//        return  filteredHostTransDisp;
//    }
//
//    public List<StgWorkOrderRouteHeader> filterStgWorkOrderRouteHeaderDataByHostMrpType(List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaderList,
//            List<StgWorkOrder> stgWorkOrderList){
//
//        List<StgWorkOrderRouteHeader> filterStgWorkOrderRouteHeaderList = new ArrayList<>();
//        for(StgWorkOrderRouteHeader stgWorkOrderRouteHeader : stgWorkOrderRouteHeaderList){
//            for(StgWorkOrder stgWorkOrder : stgWorkOrderList) {
//                if(stgWorkOrderRouteHeader.getWorkOrder().equals(stgWorkOrder.getWorkOrder()) && stgWorkOrderRouteHeader.getBusinessUnit().equals(stgWorkOrder.getBusinessUnit())){
//                    filterStgWorkOrderRouteHeaderList.add(stgWorkOrderRouteHeader);
//                    break;
//                }
//            }
//        }
//        return filterStgWorkOrderRouteHeaderList;
//    }
//
//    public List<StgWorkOrderOperationSteps> filterStgWorkOrderOperationStepDataByHostMrpType(List<StgWorkOrderOperationSteps> stgWorkOrderOperationStepsList,
//            List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaderList){
//
//        List<StgWorkOrderOperationSteps> filterStgWorkOrderOperationStepList = new ArrayList<>();
//        for(StgWorkOrderOperationSteps stgWorkOrderOperationSteps : stgWorkOrderOperationStepsList){
//            for(StgWorkOrderRouteHeader stgWorkOrderRouteHeader : stgWorkOrderRouteHeaderList) {
//                if(stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId() == stgWorkOrderOperationSteps.getWorkOrderRouteHeaderId()){
//                    filterStgWorkOrderOperationStepList.add(stgWorkOrderOperationSteps);
//                    break;
//                }
//            }
//        }
//        return filterStgWorkOrderOperationStepList;
//    }
//
//    public List<StgPersonnelBum> filterStgBumDataByPersonnelId(List<StgPersonnelBum> stgPersonnelBums, List<StgPersonnel> stgPersonnels) {
//        List<StgPersonnelBum> filteredPersonnelBumList = new ArrayList<>();
//        for(StgPersonnel stgPersonnel: stgPersonnels) {
//            for(StgPersonnelBum stgPersonnelBum : stgPersonnelBums) {
//                if(
//                    stgPersonnel.getPersonnelId() != null
//                    &&  stgPersonnel.getPersonnelId().equals(stgPersonnelBum.getPersonnelId())
//                ) {
//                    filteredPersonnelBumList.add(stgPersonnelBum);
//                }
//            }
//        }
//        return filteredPersonnelBumList;
//    }
//
//    public void filterBomByWorkOrder(List<StgBomUpper> stgBomUpperList, List<StgBomLower> stgBomLowerList, boolean isWorkOrderAgent) {
//        List<StgBomUpper> filteredBomUpper = new ArrayList<>();
//        List<StgBomLower> filteredBomLower = new ArrayList<>();
//        Map<Long, List<StgBomLower> > bomLowerMap = new HashMap<>();
//        for(StgBomLower stgBomLower : stgBomLowerList) {
//            Long key = stgBomLower.getBomUpperId();
//            bomLowerMap.computeIfAbsent(key, k->new ArrayList<>()).add(stgBomLower);
//        }
//        for(StgBomUpper stgBomUpper: stgBomUpperList) {
//            boolean shouldAddUpper = "N/A".equals(stgBomUpper.getWorkOrder());
//            if(isWorkOrderAgent) {
//                shouldAddUpper = !shouldAddUpper;
//            }
//            if(shouldAddUpper) {
//                filteredBomUpper.add(stgBomUpper);
//                List<StgBomLower> bomLowers = bomLowerMap.get(stgBomUpper.getBomUpperId());
//                if(bomLowers != null) {
//                    filteredBomLower.addAll(bomLowers);
//                }
//            }
//        }
//        stgBomUpperList.clear();
//        stgBomLowerList.clear();
//        stgBomUpperList.addAll(filteredBomUpper);
//        stgBomLowerList.addAll(filteredBomLower);
//    }
//
//    private List<StgPersonnelBumJob> filterStgBumJobDataByPersonnelId(List<StgPersonnelBumJob> stgPersonnelBumJobs, List<StgPersonnel> stgPersonnels) {
//        List<StgPersonnelBumJob> filteredPersonnelBumJobList = new ArrayList<>();
//        for(StgPersonnel stgPersonnel: stgPersonnels) {
//            for(StgPersonnelBumJob stgPersonnelBumJob : stgPersonnelBumJobs) {
//                if(
//                        stgPersonnel.getPersonnelId() != null &&
//                        stgPersonnel.getPersonnelId().equals(stgPersonnelBumJob.getPersonnelId())
//                ) {
//                    filteredPersonnelBumJobList.add(stgPersonnelBumJob);
//                }
//            }
//        }
//        return filteredPersonnelBumJobList;
//    }
//
//    private List<StgReceiverDates> filterStgReceiverDatesDataByHostMrp(List<StgReceiverDates> receiverDates, List<StgReceiver> receivers) {
//        List<StgReceiverDates> filtertedReceiverDates = new ArrayList<>();
//        for(StgReceiver stgReceiver : receivers) {
//            for(StgReceiverDates stgReceiverDates : receiverDates) {
//                if(stgReceiver.getReceiverNum().equals(stgReceiverDates.getReceiverNum())) {
//                    filtertedReceiverDates.add(stgReceiverDates);
//                }
//            }
//        }
//        return filtertedReceiverDates;
//    }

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
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgAslData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgAsl.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgAslData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgAsl.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgAsl.class, businessUnit, hostMrpType ,statuses, boundType, null, null));
                        }
                        gridResults.setStgAslData(stgAslData);
                    } else if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(hostMrpType) &&
                            !StringHelper.isNullorEmpty(request.getParentTable()) && "aslStatus".equals(request.getParentTable())) {
                        List<StgAslStatus> stgAslStatusData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgAslStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgAslStatus.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgAslStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgAslStatus.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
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
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgBomUpperData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgBomUpper.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgBomUpperData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgBomUpper.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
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
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        departmentsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgDepartment.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        departmentsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgDepartment.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgDepartment.class, businessUnit, hostMrpType ,statuses, boundType, null, null));
                    }
                    gridResults.setStgDepartmentsData(departmentsData);
                    break;
                case "Commodity":
                    List<StgCommCode> stgCommCodeData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgCommCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCommCode.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgCommCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCommCode.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgCommCode.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgCommCodeData(stgCommCodeData);
                    break;
                case "Contract":
                    List<StgProject> stgProjectData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgProjectData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgProject.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgProjectData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgProject.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgProject.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgProjectData(stgProjectData);
                    break;
                case "Customer":
                    List<StgCustomer> stgCustomerData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgCustomerData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCustomer.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgCustomerData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgCustomer.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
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
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgItemMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgItemMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgItemMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgItemMaster.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgItemMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgItemMasterData(stgItemMasterData);
                    break;
                case "Inventory":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "snTransactions".equals(request.getParentTable())) {
                        List<StgSnTransactions> stgSnTransactionsData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgSnTransactionsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSnTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgSnTransactionsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSnTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgSnTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgSnTransactionsData(stgSnTransactionsData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "lotTransactions".equals(request.getParentTable())) {
                        List<StgLotTransactions> stgLotTransactionsData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgLotTransactionsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgLotTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgLotTransactionsData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgLotTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgLotTransactions.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgLotTransactionsData(stgLotTransactionsData);
                    }
                    break;
                case "Personnel":
                    List<StgPersonnel> stgPersonnelData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgPersonnelData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPersonnel.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgPersonnelData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPersonnel.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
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
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgPoLineItemData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPoLineItem.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgPoLineItemData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPoLineItem.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgPoLineItem.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgPoLineItemData(stgPoLineItemData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "poLineItemClause".equals(request.getParentTable())) {
                        List<StgPoLineItemClause> stgPoLineItemClauseData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgPoLineItemClauseData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPoLineItemClause.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgPoLineItemClauseData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgPoLineItemClause.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgPoLineItemClause.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgPoLineItemClauseData(stgPoLineItemClauseData);
                    }
                    break;
                case "Receiver":
                    List<StgReceiver> stgReceiverData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgReceiverData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgReceiver.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgReceiverData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgReceiver.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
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
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgRepairOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgRepairOrder.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgRepairOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgRepairOrder.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgRepairOrder.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgRepairOrderData(stgRepairOrderData);
                    break;
                case "Routing":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "operation".equals(request.getParentTable())) {
                        List<StgOperation> stgOperationData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "routing".equals(request.getParentTable())) {
                        List<StgRouting> stgRouteCodeData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgRouteCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgRouting.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgRouteCodeData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgRouting.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgRouting.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgRouteCodeData(stgRouteCodeData);
                    }
                    break;
                case "SNAssign":
                    List<IntSnTransTmp> snTransStampData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        snTransStampData = interfaceDAO.getStgGridDataByBuAndHostMrpType(IntSnTransTmp.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        snTransStampData = interfaceDAO.getStgGridDataByBuAndHostMrpType(IntSnTransTmp.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(IntSnTransTmp.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setIntSnTransStampData(snTransStampData);
                    break;
                case "Vendor":
                    List<StgVendor> stgVendorData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgVendorData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgVendor.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgVendorData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgVendor.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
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
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgWorkCenterdata = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkCenter.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgWorkCenterdata = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkCenter.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgWorkCenter.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgWorkCenterData(stgWorkCenterdata);
                    break;
                case "WorkOrder":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "workOrder".equals(request.getParentTable())) {
                        List<StgWorkOrder> stgWorkOrderData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgWorkOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkOrder.class, businessUnit, hostMrpType, statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgWorkOrderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgWorkOrder.class, businessUnit, hostMrpType, statuses, boundType, null);
                        }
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
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    }
                    break;
                case "ASLOut":
                    List<GHostVendorPartStatus> gHostVendorPartStatusData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        gHostVendorPartStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostVendorPartStatus.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        gHostVendorPartStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostVendorPartStatus.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostVendorPartStatus.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setgHostVendorPartStatusData(gHostVendorPartStatusData);
                    break;
                case "ReceiverOut":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTrans".equals(request.getParentTable())) {
                        List<GHostTrans> gHostTransData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "RI", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "RI");
                        }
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
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "RI", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "RI");
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "RI", parentFilterOptions));
                        }
                        gridResults.setgHostTransDispData(gHostTransDispData);
                    }
                    break;
                case "VendorApproval":
                    List<GHostVendorStatus> gHostVendorStatusData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        gHostVendorStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostVendorStatus.class, businessUnit, null ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        gHostVendorStatusData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostVendorStatus.class, businessUnit, null ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostVendorStatus.class, businessUnit, null ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setgHostVendorStatusData(gHostVendorStatusData);
                    break;
                case "Operation":
                    if ("out".equals(boundType)) {
                        List<GHostTrans> gHostTransData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "IP;SN", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "IP;SN");
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "IP;SN", parentFilterOptions));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                    } else {
                        List<StgOperation> stgOperationData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgOperationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgOperation.class, businessUnit, hostMrpType, statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgOperationData(stgOperationData);
                    }
                    break;
                case "MaterialTransactions":
                    if (!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTrans".equals(request.getParentTable())) {
                        List<GHostTrans> gHostTransData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "TCM", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "TCM");
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "TCM", parentFilterOptions));
                        }
                        gridResults.setgHostTransData(gHostTransData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "gHostTransDisp".equals(request.getParentTable())) {
                        List<GHostTransDisp> gHostTransDispData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "TCM", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            gHostTransDispData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "TCM");
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTransDisp.class, businessUnit, null ,statuses, boundType, "TCM", parentFilterOptions));
                        }
                        gridResults.setgHostTransDispData(gHostTransDispData);
                    }
                    break;
                case "ReceiverStock":
                    List<StgReceiverStock> stgReceiverStockData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgReceiverStockData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgReceiverStock.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgReceiverStockData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgReceiverStock.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgReceiverStock.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgReceiverStockData(stgReceiverStockData);
                    break;
                case "SpecificCriteria":
                    List<StgSpecificCriteria> stgSpecificCriteriaData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgSpecificCriteriaData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSpecificCriteria.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgSpecificCriteriaData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSpecificCriteria.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgSpecificCriteria.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                    }
                    gridResults.setStgSpecificCriteriaData(stgSpecificCriteriaData);
                    break;
                case "GtCalibration":
                    List<StgGtCalRecord> stgGtCalRecordData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgGtCalRecordData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGtCalRecord.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgGtCalRecordData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGtCalRecord.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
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
                     if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                         stgSnConfigData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSnConfig.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                     } else {
                         stgSnConfigData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgSnConfig.class, businessUnit, hostMrpType ,statuses, boundType, null);
                     }
                     if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                         response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgSnConfig.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                     }
                     gridResults.setStgSnConfigData(stgSnConfigData);
                     break;
                case "NC":
                    List<StgNcHeader> stgNcHeaderData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        stgNcHeaderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgNcHeader.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        stgNcHeaderData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgNcHeader.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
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
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgGageMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGageMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgGageMasterData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGageMaster.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgGageMaster.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgGageMasterData(stgGageMasterData);
                    } else if(!StringHelper.isNullorEmpty(request.getParentTable()) && "gtTstStation".equals(request.getParentTable())) {
                        List<StgGtTstStation> stgGtTstStationData;
                        if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                            stgGtTstStationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGtTstStation.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                        } else {
                            stgGtTstStationData = interfaceDAO.getStgGridDataByBuAndHostMrpType(StgGtTstStation.class, businessUnit, hostMrpType ,statuses, boundType, null);
                        }
                        if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                            response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(StgGtTstStation.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
                        }
                        gridResults.setStgGtTstStationData(stgGtTstStationData);
                    }
                    break;
                case "Manufacturing":
                    List<GHostTrans> gHostTransData;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "SFE", request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        gHostTransData = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostTrans.class, businessUnit, null ,statuses, boundType, "SFE");
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostTrans.class, null, hostMrpType ,statuses, boundType, "SFE", parentFilterOptions));
                    }
                    gridResults.setgHostTransData(gHostTransData);
                    break;
                case "SNAssignOut":
                    List<GHostSerialAssignments> gHostSerialAssignments;
                    if (!Objects.isNull(request.getTakeRows()) && !Objects.isNull(request.getSkipRows())) {
                        gHostSerialAssignments = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostSerialAssignments.class, businessUnit, hostMrpType ,statuses, boundType, null, request.getSkipRows(), request.getTakeRows(), parentFilterOptions, request.getSortOptions());
                    } else {
                        gHostSerialAssignments = interfaceDAO.getStgGridDataByBuAndHostMrpType(GHostSerialAssignments.class, businessUnit, hostMrpType ,statuses, boundType, null);
                    }
                    if (!Objects.isNull(request.getRequireTotalCount()) && request.getRequireTotalCount()) {
                        response.setTotalCount(interfaceDAO.getPaginatedCountForStgGridDataByBuAndHostMrpType(GHostSerialAssignments.class, businessUnit, hostMrpType ,statuses, boundType, null, parentFilterOptions));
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
                    if(req.getSavedOrUpdatedObj().getStgReceiverDatesData() != null) {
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
}
