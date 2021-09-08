// LINT_TAG 54BF3B13C4EDE229023D7A7BBDA17E929B2B432304AD1F53FBC8BE3C889713A8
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
        if (stgBase.getAgentStat() == EnumTypes.AGENT_STAT.FAILURE) {
            InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
            BeanUtils.copyProperties(stgBase, agentNotificationDTO);
            agentNotificationDTO.setRecordIdentifier(identifier);
            agentNotifications.add(agentNotificationDTO);
        }
    }

    public void handleAgentNotifications(String errorMessage, String identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        if (!StringHelper.isNullorEmpty(errorMessage)) {
            InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
            agentNotificationDTO.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentNotificationDTO.setErrorMsg(errorMessage);
            agentNotificationDTO.setRecordIdentifier(identifier);
            agentNotifications.add(agentNotificationDTO);
        }
    }

    public void sendAgentNotifications(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> notifications) throws Exception {

        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        JsonNode agentOptionsNode = JsonHelper.stringToJSON(agentInfo.getAgentOptionsString());
        String adminLoginId = agentOptionsNode.get("TInterfaceAgentOptions.Data").get("AdminLoginId").asText();
        String businessUnit = agentInfo.getBusinessUnit();
        Date currentDate = dateUtils.getCurrentUTCDate();
        TEmailOptions emailOptions = getEmailOptions(businessUnit);

        if (!StringHelper.isNullorEmpty(adminLoginId) && !notifications.isEmpty()) {
            AcIds acIds = businessUnitDAO.getAcIds(adminLoginId);
            GNotificationTemplate template =  notificationTemplateDAO.getNotificationTemplate(interfaceProfile.getNotifiTemplt(), "INTERFACE", List.of(businessUnit));
            template.setSubject(populateValues(template.getSubject(), interfaceProfile, agentInfo, true));
            template.setContentText(populateValues(template.getContentText(), interfaceProfile, agentInfo, false));
            template.setContentText(concatErrorLogs(template.getContentText(), notifications, agentInfo));
            GEmailMsgWeb gEmailMsg = notificationTemplateService.createEmailMsgWeb(template, acIds, List.of(acIds.getEmail()), currentDate, false);

            String header = "Interface Error Notification Mail";
            String successMessage = "Successfully sent " + header;
            notificationTemplateService.sendEmailAndInsertLogEmail(gEmailMsg, currentDate, header, successMessage, emailOptions);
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
        text = text.replace(generateKeyForFields(isSubject, "AGENT_NAME"), agentInfo.getAgentType());
        text = text.replace(generateKeyForFields(isSubject, "AGENT_STATUS"), agentInfo.getAgentStatus());
        return text;
    }

    private String concatErrorLogs(String text, List<InterfaceAgentNotificationDTO> notifications, AgentInfoDTO agentInfo) {
        StringBuilder textBuilder = new StringBuilder(text);
        for (InterfaceAgentNotificationDTO log : notifications) {
            String tmp = getFailureText(log, agentInfo);
            textBuilder.append(tmp);
        }
        return textBuilder.toString();
    }

    private String getFailureText(InterfaceAgentNotificationDTO log, AgentInfoDTO agentInfo) {
        return "Agent Status: [" + agentInfo.getAgentStatus() + "] Record: [" + log.getRecordIdentifier() + "] Record Status: [E] <br>" +
                "Error Message: " + log.getErrorMsg() + "<br><br>";
    }

    private String generateKeyForFields(boolean forSubject, String field) {
        String prefix = forSubject ? "<" : "&lt;";
        String suffix = forSubject ? ">" : "&gt;";
        return prefix + field + suffix;
    }
}
