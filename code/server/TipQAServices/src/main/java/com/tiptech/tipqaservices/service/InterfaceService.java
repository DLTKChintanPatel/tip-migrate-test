// LINT_TAG FD30AC4D2AF637E7452FDD1C1D5D1AAEC8A4B30AC984599CFC7E4D1DC57F38D7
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
import com.tiptech.tipqadatamodel.domain.AgentOptions;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.domain.TRIRoutingsOptions;
//import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
//import com.tiptech.tipqadatamodel.domain.AgentConfig;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentServersResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentTEmailOptions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DbConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.EmailMsgResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MrpTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ChangeAgentStatusRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentOverwriteSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentOverwriteSettingsResponseDTO;
import com.tiptech.tipqaservices.dto.HostOrganizationMappingDTO;
import com.tiptech.tipqaservices.dto.ResendErroredEmailRequest;
import com.tiptech.tipqaservices.dto.SaveOrUpdateBusinessUnitRequestDTO;
import com.tiptech.tipqaservices.dto.SmtpConnectionTestRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateHostOrganizationRequestDTO;
import java.io.IOException;
import java.net.InetAddress;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;

import com.tiptech.tipqaservices.util.AgentUtil;
import java.util.ArrayList;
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
                agentOptions.tEmailOptions.smtpPwd = "";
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

        List<AgentInfoDTO> agents = interfaceDAO.getAgentsInfoByServer(EnumTypes.MRP_TYPE.getType(request.getMrpType()), InetAddress.getLocalHost().getHostName(), request.getAgentStatusPk());
        boolean missingAgentInfo = Objects.isNull(agents) || agents.isEmpty();
        boolean missingScheduleInformation = (Strings.isBlank(request.getScheduleType()) || Strings.isBlank(request.getScheduleInterval()));
        boolean agentIsRunning = EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus());
        boolean userTriesToActivate = EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(request.getStatus());


        if (agentIsRunning && EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(request.getStatus())) {
            response.setMessage("RUNNING_AGENT_CAN_NOT_BE_STOPPED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else if (userTriesToActivate && missingScheduleInformation) {
            response.setMessage("MISSING_SCHEDULE_INFORMATION");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else if (userTriesToActivate && missingAgentInfo) {
            response.setMessage("MISSING_SERVER_INFORMATION");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else {
            Date nextStartTime = null;
            if (EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(request.getStatus())) {
                nextStartTime = AgentUtil.calculateNextRunTime(null, request.getScheduleType(), request.getScheduleInterval());
            }
            interfaceDAO.updateAgentStatusForAgent(request.getAgentStatusPk(), request.getStatus(), nextStartTime);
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
            GBusinessUnit bu = businessUnitDAO.getHostOrganizations(request.getCurrentBusinessUnit());
            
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
            response.setCurrentBusinsessUnit(businessUnitDAO.getHostOrganizations(request.getCurrentBusinessUnit()));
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
                TRIRoutingsOptions res = mapper.readValue((String)request.getAgentOptions(), TRIRoutingsOptions.class);
                res.password = res.encryptPassword(res.password);
                String jsonString = mapper.writeValueAsString(res);
                request.setAgentOptions(jsonString);
            }
            
            interfaceDAO.updateAgentOptions(
                    agentStatus.getAgentOptionsPk(),
                    request.getAgentOptions(),
                    dateUtils.getCurrentDBDate(),
                    userInfo.getLoginId()
            );
            interfaceDAO.changeNextStartTimeForActivatedAgent(agentStatus.getAgentOptionsPk(), request.getAgentOptions());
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
        
        if("CRONS".equals(response.getAgentInfo().getMrpType()) && "EMAIL".equals(response.getAgentInfo().getAgentType())) {
            AgentOptions agentOptions = response.getAgentInfo().getAgentOptions();
            agentOptions.tEmailOptions.smtpPwd = "";
            ObjectMapper mapper = new ObjectMapper();
            AgentTEmailOptions res = mapper.readValue((String)response.getAgentInfo().getAgentOptionsString(), AgentTEmailOptions.class);
            res.tEmailOptions.smtpPwd = "";
            String jsonString = mapper.writeValueAsString(res);
            response.getAgentInfo().setAgentOptionsString(jsonString);
        }
        return response;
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
                        emailMsg.getRecipntEmailAddr() != null ? emailMsg.getRecipntEmailAddr().split(";")[0] : "",
                        emailMsg.getSubject(),
                        emailMsg.getContentText(),
                        today);
                emailMsg.setrStatus("D");
                emailMsg.setSentDate(today);
                emailMsg.setBothMessageText(successMessage);
            } catch (Exception ex) {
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
}
