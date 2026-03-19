// LINT_TAG 9E98D037A399C73D411BDD85A919CF83253973021F3C6ED786ADAFE46B732C5
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.StgBase;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentNotificationDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

import static com.tiptech.tipqaservices.service.NotificationTemplateService.generateKeyForFields;

@Repository(value = "InterfaceAgentNotificationService")
public class InterfaceAgentNotificationService {

    final static Logger logger = LogManager.getLogger(InterfaceAgentNotificationService.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    public void handleAgentNotifications(StgBase stgBase, String identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        if (stgBase.getAgentStat() == EnumTypes.AGENT_STAT.FAILURE || "E".equals(stgBase.getrStatus())) {
            InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
            BeanUtils.copyProperties(stgBase, agentNotificationDTO);
            agentNotificationDTO.setRecordIdentifier(identifier);
            agentNotifications.add(agentNotificationDTO);
        }
    }

    public void handleAgentNotifications(String errorMessage, String identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
        agentNotificationDTO.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
        agentNotificationDTO.setErrorMsg(errorMessage);
        agentNotificationDTO.setRecordIdentifier(identifier);
        agentNotifications.add(agentNotificationDTO);
    }

    public void handleAgentNotifications(String warningMsg, String identifier, List<InterfaceAgentNotificationDTO> agentNotifications, boolean ignoreRecordStatus) throws Exception {
        InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
        agentNotificationDTO.setAgentStat(EnumTypes.AGENT_STAT.WARNING);
        agentNotificationDTO.setIgnoreRecordStatus(ignoreRecordStatus);
        agentNotificationDTO.setErrorMsg(warningMsg);
        agentNotificationDTO.setRecordIdentifier(identifier);
        agentNotifications.add(agentNotificationDTO);
    }

    public void sendAgentNotifications(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> notifications) throws Exception {
        if (notifications == null || notifications.isEmpty()) {
            return;
        }
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        JsonNode agentOptionsNode = JsonHelper.stringToJSON(agentInfo.getAgentOptionsString());
        String adminLoginId = agentOptionsNode.get("TInterfaceAgentOptions.Data").get("AdminLoginId").asText();
        String businessUnit = agentInfo.getBusinessUnit();
        Date currentDate = dateUtils.getCurrentUTCDate();
        TEmailOptions emailOptions = getEmailOptions(businessUnit);
        
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(businessUnit);
        if (!"T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
            return;
        }
        if (!StringHelper.isNullorEmpty(adminLoginId)) {
            AcIds acIds = businessUnitDAO.getAcIds(adminLoginId);
            GNotificationTemplate template =  notificationTemplateDAO.getNotificationTemplate(interfaceProfile.getNotifiTemplt(), "INTERFACE", List.of(businessUnit));
            if (template!= null) {
                template.setSubject(populateValues(template.getSubject(), interfaceProfile, agentInfo, true));
                template.setContentText(populateValues(template.getContentText(), interfaceProfile, agentInfo, false));
                String errorCodeKey = generateKeyForFields(false, "ERROR_CODE");
                boolean hasErrorCode = template.getContentText().contains(errorCodeKey);
                if (hasErrorCode) {
                    template.setContentText(template.getContentText().replace(errorCodeKey, notifications.get(0).getErrorCode().toString()));
                }
                String errorMsgKey = generateKeyForFields(false, "ERROR_MSG");
                if (template.getContentText().contains(errorMsgKey)) {
                    template.setContentText(template.getContentText().replace(errorMsgKey, concatErrorLogs("", notifications, agentInfo, hasErrorCode)));
                } else {
                    template.setContentText(concatErrorLogs(template.getContentText(), notifications, agentInfo, hasErrorCode));
                }

                GEmailMsgWeb gEmailMsg = notificationTemplateService.createEmailMsgWeb(template, acIds, List.of(acIds.getEmail()), currentDate, false);
                String header = "Interface Error Notification Mail";
                String successMessage = "Successfully sent " + header;
                notificationTemplateService.sendEmailAndInsertLogEmail(gEmailMsg, currentDate, header, successMessage, emailOptions);
            }
        }
    }

    private TEmailOptions getEmailOptions(String businessUnit) throws Exception {
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(businessUnit, "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }
        return emailOptions;
    }

    private String populateValues(String text, GInterfaceProfile interfaceProfile, AgentInfoDTO agentInfo, boolean isSubject) {
        text = text.replace(generateKeyForFields(isSubject, "INTERFACE_PROFILE"), interfaceProfile.getProfileName());
        if (("Contract").equals(agentInfo.getAgentType())) {
            text = text.replace(generateKeyForFields(isSubject, "AGENT_NAME"), "Project");
        } else {
            text = text.replace(generateKeyForFields(isSubject, "AGENT_NAME"), agentInfo.getAgentType());
        }
        text = text.replace(generateKeyForFields(isSubject, "AGENT_STATUS"), agentInfo.getAgentStatus());
        text = text.replace(generateKeyForFields(isSubject, "TRANS_TYPE"), "E");
        text = text.replace(generateKeyForFields(isSubject, "RECORD_STATUS"), "E");
        return text;
    }

    private String concatErrorLogs(String text, List<InterfaceAgentNotificationDTO> notifications, AgentInfoDTO agentInfo, boolean hasErrorCode) {
        StringBuilder textBuilder = new StringBuilder(text);
        for (InterfaceAgentNotificationDTO log : notifications) {
            if (log.isIgnoreRecordStatus()) {
                textBuilder.append(getMessageText(log, agentInfo, hasErrorCode));
            } else {
                textBuilder.append(getFailureText(log, agentInfo, hasErrorCode));
            }
        }
        return textBuilder.toString();
    }

    private String getFailureText(InterfaceAgentNotificationDTO log, AgentInfoDTO agentInfo, boolean hasErrorCode) {
        String errorMsg = StringHelper.isNullorEmpty(log.getErrorMsg()) ? "Error occurred while processing record." : log.getErrorMsg();
        return "Agent Status: [" + agentInfo.getAgentStatus() + "] Record: [" + log.getRecordIdentifier() + "] Record Status: [E] "
                + ((hasErrorCode) ? ("Error Code: " + log.getErrorCode()) : "") + "<br>" + "Error Message: " + errorMsg + "<br><br>";
    }

    private String getMessageText(InterfaceAgentNotificationDTO log, AgentInfoDTO agentInfo, boolean hasErrorCode) {
        return "Agent Status: [" + agentInfo.getAgentStatus() + "] Record: [" + log.getRecordIdentifier() + "] "
                +  ((hasErrorCode) ? ("Error Code: " + log.getErrorCode()) : "") + "<br> Warning Message: " + log.getErrorMsg() + "<br><br>";
    }
}
