
// LINT_TAG 5F605D4931D817B183CCDDECA135BB8AF85DFCBFEBBB4B0EDF7AD1898F953E3D
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProductStd;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.EmailResponseDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateSnTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.EmailNotificationSuccessOrErrorMessageDTO;
import com.tiptech.tipqaservices.dto.GetNotificationTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.GetNotificationTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveNotificationTemplateDTO;
import java.io.IOException;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Properties;
import javax.mail.Authenticator;
import javax.mail.PasswordAuthentication;
import javax.mail.Session;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "NotificationTemplateService")
@Scope("singleton")
public class NotificationTemplateService {

    final static Logger logger = LogManager.getLogger(InterfaceService.class);

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private SupplierDAO supplierDAO;

    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;

    @Autowired
    private EmailMsgWebDAO emailMsgWebDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;
    
    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    public GetNotificationTemplateResponseDTO getNotificationTemplates(GetNotificationTemplateRequestDTO request) {
        GetNotificationTemplateResponseDTO response = new GetNotificationTemplateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        response.setNotificationTemplateList(notificationTemplateDAO.getNotificationTemplates(request.getModuleType(), businessUnitList));
        return response;
    }

    public SaveNotificationTemplateDTO saveNotificationTemplate(SaveNotificationTemplateDTO request) throws SQLException, InvalidParameterException, IOException {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        GNotificationTemplate template = request.getTemplate();
        GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(
                template.getDescription(),
                template.getModuleType(),
                businessUnitList);
        if (template.getgNotificationTemplatePk() == 0 && existingTemplate != null) {
            response.setMessage("A_DUPLICATE_NOTIFICATION_TEMPLATE_EXISTS_PLEASE_REENTER");
        } else {
            template.setDateRevised(dateUtils.getCurrentDBDate());
            template.setRevisedBy(userInfo.getLoginId());
            if (request.isContentEdited()) {
                template.setContentText(request.getContent());
            }
            notificationTemplateDAO.saveNotificationTemplate(template);
            response.setTemplate(notificationTemplateDAO.getNotificationTemplate(
                    template.getDescription(),
                    template.getModuleType(),
                    businessUnitList));
        }
        return response;
    }

    public SaveNotificationTemplateDTO deleteNotificationTemplate(SaveNotificationTemplateDTO request) {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        GNotificationTemplate template = request.getTemplate();
        GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(
                template.getDescription(),
                template.getModuleType(),
                businessUnitList);
        if (template.getgNotificationTemplatePk() > 0 && existingTemplate != null) {
            boolean isRelatedToRecordType = false;
            String relatedModuleType = "";
            String relatedRecordType = "";
            switch (template.getModuleType()) {
                case "DM":
                    relatedModuleType = "DM";
                    relatedRecordType = notificationTemplateDAO.getDmRecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "NC":
                    relatedModuleType = "NC";
                    relatedRecordType = notificationTemplateDAO.getNcRecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "CH":
                    relatedModuleType = "CH";
                    relatedRecordType = notificationTemplateDAO.getCcRecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "CA":
                    relatedModuleType = "CA";
                    relatedRecordType = notificationTemplateDAO.getCARecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "AM":
                    relatedModuleType = "AM";
                    relatedRecordType = notificationTemplateDAO.getAmRecordTypeRelatedToTemplate(existingTemplate, businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                default:
                    break;
            }
            if (isRelatedToRecordType) {
                response.setMessage("THIS_NOTIFICATION_TEMPLATE_IS_USED_IN_THE_FOLLOWING_MODULETYPE_TYPES_RECORDTYPE_CANNOT_DELETE");
                response.setModuleType(relatedModuleType);
                response.setRecordType(relatedRecordType);
            } else {
                notificationTemplateDAO.deleteNotificationTemplate(existingTemplate);
            }
        }
        return response;
    }

    public GEmailMsgWeb createEmailMsgWeb(GNotificationTemplate template, AcIds toUser, List<String> emailAddresses, Date today, boolean escalation) {
        GEmailMsgWeb emailMsg = new GEmailMsgWeb();
        emailMsg.setRecipientCode(toUser.getLoginid());
        emailMsg.setRecipientType("U");
        emailMsg.setRecipntEmailAddr(String.join(";", emailAddresses));
        String messageType = escalation ? "ESC" : "";
        messageType = messageType + template.getModuleType();
        emailMsg.setMessageType(messageType);
        emailMsg.setMessageText("");
        emailMsg.setComments("");
        emailMsg.setEnteredDate(today);
        emailMsg.setSentDate(null);
        emailMsg.setrStatus("A");
        emailMsg.setBusinessUnit(template.getBusinessUnit());
        emailMsg.setMessageText2(null);
        emailMsg.setReportType(null);
        emailMsg.setPrimaryLogins(toUser.getLoginid());
        emailMsg.setCcLogins(null);
        emailMsg.setCcEmailAddr(null);
        emailMsg.setMessageMtsn(0);
        emailMsg.setRecipntEmailAddr2(null);
        emailMsg.setCcEmailAddr2(null);
        emailMsg.setDocumentSn(null);
        emailMsg.setSiteCode(null);
        emailMsg.setContentText(template.getContentText());
        emailMsg.setSubject(template.getSubject());
        emailMsg.setFromEmail(template.getFromEmail());
        return emailMsg;
    }

    public Boolean sendEmailAndInsertLogEmail(GEmailMsgWeb emailMsg, Date today, String errorMsgHeader, String successMessage, TEmailOptions emailOptions) {
        Boolean response = false;
        if (errorMsgHeader == null) {
            errorMsgHeader = "";
        }
        try {
            NotificationService.sendHTMLEmail(
                    NotificationService.createEmailSession(emailOptions.smtpServer,
                            emailOptions.smtpPort == null ? "" : emailOptions.smtpPort.toString(),
                            emailOptions.smtpUserName,
                            emailOptions.decryptPassword(emailOptions.smtpPwd),
                            Boolean.parseBoolean(emailOptions.smtpUserAuth),
                            Boolean.parseBoolean(emailOptions.smtpUseTLS)),
                    emailMsg.getFromEmail(),
                    emailOptions.smtpUserName,
                    emailMsg.getRecipntEmailAddr() != null ? emailMsg.getRecipntEmailAddr().split(";")[0] : "",
                    emailMsg.getSubject(),
                    emailMsg.getContentText(),
                    today);
            emailMsg.setrStatus("D");
            emailMsg.setSentDate(today);
            emailMsg.setBothMessageText(successMessage);
            response = true;
        } catch (Exception ex) {
            emailMsg.setrStatus("E");
            emailMsg.setSentDate(today);
            String errorMessage = "";
            if ("INVALID_EMAIL_ADDRESS".equals(ex.getMessage())) {
                errorMessage = "User <USER> does not have an valid Email Address".replace("<USER>", sanitizeString(emailMsg.getRecipientCode()));
            } else {
                errorMessage = ex.getMessage();
            }
            emailMsg.setBothMessageText(errorMsgHeader + errorMessage);
            response = false;
        }
        try {
            emailMsgWebDAO.insertEmailMsgWebRecord(emailMsg);
        } catch (Exception e) {
            System.err.println(e.getMessage());
        }
        return response;
    }

    public String getNCEmailSuccessfulMessage(Nonconform ncRecord, String templateDescription) {
        String msg = "Successfully Sent <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> Notification Template <NT>";
        msg = msg.replace("<RT>", "Nonconformance");
        msg = msg.replace("<RN>", ncRecord.getNcnumber());
        msg = msg.replace("<USER>", ncRecord.getNcWhoResp());
        msg = msg.replace("<NT>", templateDescription);
        return msg;
    }

    public String getNCEmailErrorTextHeader(Nonconform ncRecord, String templateDescription) {
        String errorMsg = "Error Processing <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> Notification Template <NT>\n"
                + "\n";
        errorMsg = errorMsg.replace("<RT>", "Nonconformance");
        errorMsg = errorMsg.replace("<RN>", ncRecord.getNcnumber());
        errorMsg = errorMsg.replace("<USER>", ncRecord.getNcWhoResp());
        errorMsg = errorMsg.replace("<NT>", templateDescription);
        return errorMsg;
    }

    public EmailResponseDTO writeEmailRecordForNc(Nonconform ncRecord, String templateDescription, String comments, boolean escalation, boolean sendToSupervisor) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(ncRecord.getNcWhoResp(), ncRecord.getBusinessUnit());
            if(acIdsBums != null){
                acIds = businessUnitDAO.getAcIds(acIdsBums.getSupervisor());
            }
        } else {
            acIds = businessUnitDAO.getAcIds(ncRecord.getNcWhoResp());
        }
        response = writeEmailRecordForNc(ncRecord, templateDescription, comments, escalation, acIds);
        if(response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        List<String> buList = new ArrayList();
        buList.add(ncRecord.getBusinessUnit());
        List<GApprGroupsToLoginRel> approvalToLoginRel = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(ncRecord.getNcWhoResp(),buList);
        if(approvalToLoginRel != null && approvalToLoginRel.size() >  0) {
            for(GApprGroupsToLoginRel relRecord : approvalToLoginRel) {
                acIds = businessUnitDAO.getAcIds(relRecord.getLoginid());
                boolean sent = writeEmailRecordForNc(ncRecord, templateDescription, comments, escalation, acIds);
                if(sent) {
                    emailResponse.setLastSuccessfulSentId(acIds);
                    emailResponse.setSentSuccess(sent);
                }
            }
        }
        return emailResponse;
    }
    
    private Boolean writeEmailRecordForNc(Nonconform ncRecord, String templateDescription, String comments, boolean escalation, AcIds acIds) throws Exception {
        Boolean response = false;
        if (ncRecord != null && acIds != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default NC Escalation Template" : "Default NC Notification Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(ncRecord.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(ncRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "NC", businessUnitList);
            populateTemplateFieldsForNC(notificationTemplate, ncRecord, comments, emailOptions);
            Date today = dateUtils.getCurrentDBDate();
            List<String> toEmails = new ArrayList<>();
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

            response = sendEmailAndInsertLogEmail(emailMsg,
                    today,
                    getNCEmailErrorTextHeader(ncRecord, templateDescription),
                    getNCEmailSuccessfulMessage(ncRecord, templateDescription),
                    emailOptions);
        }
        return response;
    }

    public void writeEmailRecordForNc(Nonconform ncRecord, String templateDescription, String comments, boolean escalation) throws Exception {
        if (ncRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default NC Escalation Template" : "Default NC Notification Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(ncRecord.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(ncRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "NC", businessUnitList);
            populateTemplateFieldsForNC(notificationTemplate, ncRecord, comments, emailOptions);

            AcIds acIds = businessUnitDAO.getAcIds(ncRecord.getNcWhoResp());
            if (acIds != null) {
                Date today = dateUtils.getCurrentDBDate();
                List<String> toEmails = new ArrayList<>();
                toEmails.add(acIds.getEmail());
                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

                sendEmailAndInsertLogEmail(emailMsg,
                        today,
                        getNCEmailErrorTextHeader(ncRecord, templateDescription),
                        getNCEmailSuccessfulMessage(ncRecord, templateDescription),
                        emailOptions);
            }
        }
    }
    
    public void populateTemplateFieldsForNC(GNotificationTemplate template, Nonconform ncRecord, String comments, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForNC(template.getContentText(), ncRecord, false, comments, emailOptions));
        template.setSubject(populateFieldsForNC(template.getSubject(), ncRecord, true, comments, emailOptions));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForNC(String text, Nonconform ncRecord, boolean forSubject, String comments, TEmailOptions emailOptions) {
        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.nonconformance.ncidentification&ncsn=<ncsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", emailOptions.smtpHttpEmailOverrideServer);
                recordLink = recordLink.replace("<ncsn>", String.valueOf(ncRecord.getNcsn()));
                recordLink = recordLink.replace("<businessUnit>", ncRecord.getBusinessUnit());
                text = text.replace(generateKeyForFields("Record Link"), recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields("NC Number"), ncRecord.getNcnumber());
        text = text.replace(generateKeyForFields("NC Type"), ncRecord.getNcType());
        text = text.replace(generateKeyForFields("NC Status"), ncRecord.getNcStatus());
        text = text.replace(generateKeyForFields("Date Created"), sanitizeString(getDateString(ncRecord.getNcDateCreat())));
        text = text.replace(generateKeyForFields("Supplier Number"), sanitizeString(ncRecord.getNcSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(ncRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(ncRecord.getNcSupplier(), ncRecord.getBusinessUnit(), businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields("Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(ncRecord.getNcPn()));
        text = text.replace(generateKeyForFields("Work Order"), sanitizeString(ncRecord.getWorkOrder()));
        text = text.replace(generateKeyForFields("Receiver Number"), sanitizeString(ncRecord.getNcRecNum()));
        text = text.replace(generateKeyForFields("PO Number"), sanitizeString(ncRecord.getNcPo()));
        text = text.replace(generateKeyForFields("Project"), sanitizeString(ncRecord.getNcProject()));
        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("NC_QTY_NC"), "" + ncRecord.getNcQtyNc());
            text = text.replace(generateKeyForFields("NONCONFORM.NC_WHO_RESP"), sanitizeString(ncRecord.getNcWhoResp()));
            text = text.replace(generateKeyForFields("NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL"), getLoginIdDetailsString(ncRecord.getNcWhoResp()));
            text = text.replace(generateKeyForFields("NONCONFORM.DATE_MODIFIED"), getDateString(ncRecord.getDateModified()));
            text = text.replace(generateKeyForFields("NONCONFORM.BUSINESS_UNIT"), ncRecord.getBusinessUnit());
            text = text.replace(generateKeyForFields("NONCONFORM.NC_SUMMARY"), sanitizeString(ncRecord.getNcSummary()));
            text = text.replace(generateKeyForFields("NONCONFORM.WHO_MODIFIED"), sanitizeString(ncRecord.getWhoModified()));
            text = text.replace(generateKeyForFields("WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL"), getLoginIdDetailsString(ncRecord.getWhoModified()));

            if (comments == null || comments.isEmpty()) {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "without comment");
            } else {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "with comment: " + comments);
            }
        }
        return text;
    }

    private String getLoginIdDetailsString(String loginId) {
        AcIds acId = businessUnitDAO.getAcIds(loginId);
        String detailsString = "";
        if (acId != null) {
            if (acId.getFirstname() != null && !acId.getFirstname().isEmpty()) {
                detailsString = acId.getFirstname();
            }
            if (acId.getLastname() != null && !acId.getLastname().isEmpty()) {
                if (!detailsString.isEmpty()) {
                    detailsString = detailsString + " ";
                }
                detailsString += acId.getLastname();
            }
            if (acId.getEmail() != null && !acId.getEmail().isEmpty()) {
                if (!detailsString.isEmpty()) {
                    detailsString = detailsString + " - ";
                }
                detailsString += acId.getEmail();
            }
        }
        return detailsString;
    }

    private String generateKeyForFields(String field) {
        return "&lt;" + field + "&gt;"; // <field>
    }

    private String getDateString(Date date) {
        if (date != null) {
            SimpleDateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
            String formattedDate = dateFormat.format(date);
            return formattedDate;
        }
        return "";
    }

    private String sanitizeString(String str) {
        return str == null ? "" : str;
    }

    public void writeEmailRecordForCa(Correct caRecord, String templateDescription, boolean escalation) throws Exception {
        if (caRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default CA Escalation Template" : "Default CA Notification Template";
            }
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(caRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(caRecord.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "CA", businessUnitList);
            populateTemplateFieldsForCA(notificationTemplate, caRecord, emailOptions);

            AcIds acIds = businessUnitDAO.getAcIds(caRecord.getCaWhoResp());
            if(acIds != null) {
                Date today = dateUtils.getCurrentDBDate();
                List<String> toEmails = new ArrayList<>();
                toEmails.add(acIds.getEmail());
                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

                sendEmailAndInsertLogEmail(emailMsg,
                        today,
                        getEmailErrorTextHeader(templateDescription, "Corrective Action", caRecord.getCanumber(), caRecord.getCaWhoResp()),
                        getEmailSuccessfulMessage(templateDescription, "Corrective Action", caRecord.getCanumber(), caRecord.getCaWhoResp()),
                        emailOptions);
            }
        }
    }

    public void populateTemplateFieldsForCA(GNotificationTemplate template, Correct caRecord, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForCA(template.getContentText(), caRecord, false, emailOptions));
        template.setSubject(populateFieldsForCA(template.getSubject(), caRecord, true, emailOptions));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForCA(String text, Correct caRecord, boolean forSubject, TEmailOptions emailOptions) {
//         TODO: Record link Need to add when Shakil vhaia says

        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.correctiveaction.caidentification&casn=<casn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", emailOptions.smtpHttpEmailOverrideServer);
                recordLink = recordLink.replace("<casn>", String.valueOf(caRecord.getCasn()));
                recordLink = recordLink.replace("<businessUnit>", caRecord.getBusinessUnit());
                text = text.replace(generateKeyForFields("Record Link"), recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields("CA Number"), caRecord.getCanumber());
        text = text.replace(generateKeyForFields("CA Type"), caRecord.getCaType());
        text = text.replace(generateKeyForFields("CA Status"), caRecord.getCaStatus());
        text = text.replace(generateKeyForFields("Date Created"), sanitizeString(getDateString(caRecord.getCaDateCreat())));
        text = text.replace(generateKeyForFields("Supplier Number"), sanitizeString(caRecord.getCaSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(caRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(caRecord.getCaSupplier(), caRecord.getBusinessUnit(), businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields("Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(caRecord.getCaPn()));
        text = text.replace(generateKeyForFields("Work Order"), sanitizeString(caRecord.getWorkOrder()));
        text = text.replace(generateKeyForFields("PO Number"), sanitizeString(caRecord.getCaPo()));
        text = text.replace(generateKeyForFields("Project"), sanitizeString(caRecord.getCaProject()));
        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("CORRECT.CA_WHO_RESP"), sanitizeString(caRecord.getCaWhoResp()));
            text = text.replace(generateKeyForFields("AC_IDS.FIRSTNAME, LASTNAME, EMAIL"), getLoginIdDetailsString(caRecord.getCaWhoResp()));
            text = text.replace(generateKeyForFields("CORRECT.DATE_MODIFIED"), getDateString(caRecord.getDateModified()));
            text = text.replace(generateKeyForFields("CORRECT.BUSINESS_UNIT"), caRecord.getBusinessUnit());
        }
        return text;
    }

    public String getEmailErrorTextHeader(String templateDescription, String recordType, String recordNumber, String user) {
        String errorMsg = "Error Processing <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> Notification Template <NT>\n"
                + "\n";
        errorMsg = errorMsg.replace("<RT>", recordType);
        errorMsg = errorMsg.replace("<RN>", recordNumber);
        errorMsg = errorMsg.replace("<USER>", user);
        errorMsg = errorMsg.replace("<NT>", templateDescription);
        return errorMsg;
    }

    public String getEmailSuccessfulMessage(String templateDescription, String recordType, String recordNumber, String user) {
        String msg = "Successfully Sent <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> Notification Template <NT>";
        msg = msg.replace("<RT>", recordType);
        msg = msg.replace("<RN>", recordNumber);
        msg = msg.replace("<USER>", user);
        msg = msg.replace("<NT>", templateDescription);
        return msg;
    }
    
    public void writeEmailRecordForCh(ChIdentification chRecord, String templateDescription, boolean escalation) throws Exception {
        if (chRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default CH Escalation Template" : "Default CH Notification Template";
            } 
            
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(chRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if(agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(chRecord.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "CH", businessUnitList);
            populateTemplateFieldsForCH(notificationTemplate, chRecord, emailOptions);

            AcIds acIds = businessUnitDAO.getAcIds(chRecord.getChWhoResp());
            if(acIds != null) {
                Date today = dateUtils.getCurrentDBDate();
                List<String> toEmails = new ArrayList<>();
                toEmails.add(acIds.getEmail());
                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

                sendEmailAndInsertLogEmail(emailMsg,
                        today,
                        getEmailErrorTextHeader(templateDescription, "Complaint Handling", chRecord.getChnumber(), chRecord.getChWhoResp()),
                        getEmailSuccessfulMessage(templateDescription, "Complaint Handling", chRecord.getChnumber(), chRecord.getChWhoResp()),
                        emailOptions);
            }
        }
    }
    
    public void populateTemplateFieldsForCH(GNotificationTemplate template, ChIdentification chRecord, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForCH(template.getContentText(), chRecord, false, emailOptions));
        template.setSubject(populateFieldsForCH(template.getSubject(), chRecord, true, emailOptions));
        // to handle default notifications
        if("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }
    
    public String populateFieldsForCH(String text, ChIdentification chRecord, boolean forSubject, TEmailOptions emailOptions) {
//         TODO: Record link Need to add when Shakil vhaia says
        if(text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()){
                String recordLink = " <baseUrl>?state=app.complainthandling.chidentification&chsn=<chsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", emailOptions.smtpHttpEmailOverrideServer);
                recordLink = recordLink.replace("<chsn>", String.valueOf(chRecord.getChsn()));
                recordLink = recordLink.replace("<businessUnit>",chRecord.getBusinessUnit());
                text = text.replace(generateKeyForFields("Record Link"), recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        
        List<ChProduct> chProducts = complaintHandlingDAO.getChProducts(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<String> partNumberList = new ArrayList<>();
        for (ChProduct chProduct : chProducts) 
         { 
             if(chProduct.getPartNumber() != null && !chProduct.getPartNumber().isEmpty()){
                 partNumberList.add(chProduct.getPartNumber());
             }           
         }
        String partNumber = String.join(", ", partNumberList);
        
        List<ChProductStd> chProductsStandard = complaintHandlingDAO.getChProductsStandard(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<String> rmaNumberList = new ArrayList<>();
        for (ChProductStd chProductStd : chProductsStandard) 
         { 
             if(chProductStd.getReturnAuthNumber() != null && !chProductStd.getReturnAuthNumber().isEmpty()){
                 rmaNumberList.add(chProductStd.getReturnAuthNumber());
             }           
         }
        String rmaNumber = String.join(", ", rmaNumberList);
        
        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(partNumberList.toString()));
        text = text.replace(generateKeyForFields("CH Number"), chRecord.getChnumber());
        text = text.replace(generateKeyForFields("CH Type"), chRecord.getChType());
        text = text.replace(generateKeyForFields("CH Status"), chRecord.getChStatus());
        text = text.replace(generateKeyForFields("Date Created"), sanitizeString(getDateString(chRecord.getChDateCreat())));
        text = text.replace(generateKeyForFields("Customer Number"), sanitizeString(chRecord.getCustomerNumber()));
        text = text.replace(generateKeyForFields("Customer Name"), sanitizeString(chRecord.getCustomerName()));
        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(partNumber));
        text = text.replace(generateKeyForFields("RMA Number"), sanitizeString(rmaNumber));
        
        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CANUMBER"), chRecord.getChnumber());
            text = text.replace(generateKeyForFields("Ch Number"), chRecord.getChnumber());
            text = text.replace(generateKeyForFields("Ch Status"), chRecord.getChStatus());
            text = text.replace(generateKeyForFields("CUSTOMER_NUMBER"), sanitizeString(chRecord.getCustomerNumber()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CH_WHO_RESP"), sanitizeString(chRecord.getChWhoResp()));
            text = text.replace(generateKeyForFields("CH_WHO_RESP"), sanitizeString(chRecord.getChWhoResp()));
            text = text.replace(generateKeyForFields("AC_IDS.FIRSTNAME, LASTNAME, EMAIL"), getLoginIdDetailsString(chRecord.getChWhoResp()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.BUSINESS_UNIT"), chRecord.getBusinessUnit());
            text = text.replace(generateKeyForFields("CH IDENTIFICATION BUSINESS UNIT"), chRecord.getBusinessUnit());
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.DATE_MODIFIED"), getDateString(chRecord.getDateModified()));
        }
        return text;
    }
       
     public void writeEmailRecordForDm(DmDocument dmRecord, String templateDescription, boolean escalation) throws Exception {
        if (dmRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default DM Escalation Template" : "Default DM Notification Template";
            }
            
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(dmRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if(agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(dmRecord.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "DM", businessUnitList);
            populateTemplateFieldsForDM(notificationTemplate, dmRecord, emailOptions);

            AcIds acIds = businessUnitDAO.getAcIds(dmRecord.getWhoResp());
            if(acIds != null) {
                Date today = dateUtils.getCurrentDBDate();
                List<String> toEmails = new ArrayList<>();
                toEmails.add(acIds.getEmail());
                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

                sendEmailAndInsertLogEmail(emailMsg,
                        today,
                        getEmailErrorTextHeader(templateDescription, "Document Management", String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()),
                        getEmailSuccessfulMessage(templateDescription, "Document Management", String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()),
                        emailOptions);
            }
        }
    }
     
     public void populateTemplateFieldsForDM(GNotificationTemplate template, DmDocument dmRecord, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForDM(template.getContentText(), dmRecord, false, emailOptions));
        template.setSubject(populateFieldsForDM(template.getSubject(), dmRecord, true, emailOptions));
        // to handle default notifications
        if("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }
     
      public String populateFieldsForDM(String text, DmDocument dmRecord, boolean forSubject, TEmailOptions emailOptions) {
       if(text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()){
                String recordLink = " <baseUrl>?state=app.documentmanagement.dmprocess.dmlist&dmsn=<dmsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", emailOptions.smtpHttpEmailOverrideServer);
                recordLink = recordLink.replace("<dmsn>", String.valueOf(dmRecord.getDmsn()));
                recordLink = recordLink.replace("<businessUnit>",dmRecord.getBusinessUnit());
                text = text.replace(generateKeyForFields("Record Link"), recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields("DM Number"), String.valueOf(dmRecord.getDmsn()));
        text = text.replace(generateKeyForFields("DM Type"), dmRecord.getDmTypeCode());
        text = text.replace(generateKeyForFields("DM Status"), dmRecord.getDmStatus());
        text = text.replace(generateKeyForFields("DM Title"), sanitizeString(dmRecord.getDocTitle()));

        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("DM_DOCUMENT.DMSN"), String.valueOf(dmRecord.getDmsn()));
            text = text.replace(generateKeyForFields("DM_DOCUMENT.WHO_RESP"), sanitizeString(dmRecord.getWhoResp()));
            text = text.replace(generateKeyForFields("DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL"), getLoginIdDetailsString(dmRecord.getWhoResp()));
            text = text.replace(generateKeyForFields("DM_DOCUMENT.DATE_MODIFIED"), getDateString(dmRecord.getDateModified()));
            text = text.replace(generateKeyForFields("DM_DOCUMENT.BUSINESS_UNIT"), dmRecord.getBusinessUnit());
            text = text.replace(generateKeyForFields("DM_DOCUMENT.OWNER"), sanitizeString(dmRecord.getOwner()));
            text = text.replace(generateKeyForFields("DM_OWNER.FIRSTNAME_LASTNAME_EMAIL"), getLoginIdDetailsString(dmRecord.getOwner()));
            text = text.replace(generateKeyForFields("DM_DOCUMENT.DM_WHO_RESP"), sanitizeString(dmRecord.getWhoResp()));
        }
        return text;
    }
    
    public EmailResponseDTO writeEmailRecordForNcTaskPlanning(Nonconform ncRecord, String templateDescription, String comments, boolean escalation, boolean sendToSupervisor, String ncTaskPlanAssignTo) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(ncTaskPlanAssignTo, ncRecord.getBusinessUnit());
            if(acIdsBums != null){
                acIds = businessUnitDAO.getAcIds(acIdsBums.getSupervisor());
            }
        } else {
            acIds = businessUnitDAO.getAcIds(ncTaskPlanAssignTo);
        }
        response = writeEmailRecordForNc(ncRecord, templateDescription, comments, escalation, acIds);
        if(response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        List<String> buList = new ArrayList();
        buList.add(ncRecord.getBusinessUnit());
        List<GApprGroupsToLoginRel> approvalToLoginRel = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(ncTaskPlanAssignTo, buList);
        if(approvalToLoginRel != null && approvalToLoginRel.size() >  0) {
            for(GApprGroupsToLoginRel relRecord : approvalToLoginRel) {
                acIds = businessUnitDAO.getAcIds(relRecord.getLoginid());
                boolean sent = writeEmailRecordForNc(ncRecord, templateDescription, comments, escalation, acIds);
                if(sent) {
                    emailResponse.setLastSuccessfulSentId(acIds);
                    emailResponse.setSentSuccess(sent);
                }
            }
        }
        return emailResponse;
    }
    
    public EmailResponseDTO writeEmailRecordForCa(Correct caRecord, String templateDescription, boolean escalation, boolean sendToSupervisor) throws Exception {
        Boolean response = false;
        AcIds acIds = null;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(caRecord.getCaWhoResp(), caRecord.getBusinessUnit()); 
            if(acIdsBums != null){
                acIds = businessUnitDAO.getAcIds(acIdsBums.getSupervisor());
            }
        } else {
            acIds = businessUnitDAO.getAcIds(caRecord.getCaWhoResp());
        }
        response = writeEmailRecordForCa(caRecord, templateDescription, escalation, acIds);
        if(response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        
        List<String> buList = new ArrayList();
        buList.add(caRecord.getBusinessUnit());
        List<GApprGroupsToLoginRel> approvalToLoginRel = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(caRecord.getCaWhoResp(),buList);
        if(approvalToLoginRel != null && approvalToLoginRel.size() >  0) {
            for(GApprGroupsToLoginRel relRecord : approvalToLoginRel) {
                acIds = businessUnitDAO.getAcIds(relRecord.getLoginid());
                boolean sent = writeEmailRecordForCa(caRecord, templateDescription, escalation, acIds);
                if(sent) {
                    emailResponse.setLastSuccessfulSentId(acIds);
                    emailResponse.setSentSuccess(sent);
                }
            }
        }
        return emailResponse;
    }
    
    public Boolean writeEmailRecordForCa(Correct caRecord, String templateDescription, boolean escalation, AcIds acIds) throws Exception {
        Boolean response = false;
        if (caRecord != null && acIds != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default CA Escalation Template" : "Default CA Notification Template";
            }
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(caRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(caRecord.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "CA", businessUnitList);
            populateTemplateFieldsForCA(notificationTemplate, caRecord, emailOptions);

            Date today = dateUtils.getCurrentDBDate();
            List<String> toEmails = new ArrayList<>();
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

            response = sendEmailAndInsertLogEmail(emailMsg,
                    today,
                    getEmailErrorTextHeader(templateDescription, "Corrective Action", caRecord.getCanumber(), caRecord.getCaWhoResp()),
                    getEmailSuccessfulMessage(templateDescription, "Corrective Action", caRecord.getCanumber(), caRecord.getCaWhoResp()),
                    emailOptions);
        }
        return response;
    }

    public EmailResponseDTO writeEmailRecordForCh(ChIdentification chRecord, String templateDescription, String comments, boolean escalation, boolean sendToSupervisor) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(chRecord.getChWhoResp(), chRecord.getBusinessUnit());
            if(acIdsBums != null){
                acIds = businessUnitDAO.getAcIds(acIdsBums.getSupervisor());
            }
        } else {
            acIds = businessUnitDAO.getAcIds(chRecord.getChWhoResp());
        }
        response = writeEmailRecordForCh(chRecord, templateDescription, escalation, acIds);
        if(response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        List<String> buList = new ArrayList();
        buList.add(chRecord.getBusinessUnit());
        List<GApprGroupsToLoginRel> approvalToLoginRel = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(chRecord.getChWhoResp(),buList);
        if(approvalToLoginRel != null && approvalToLoginRel.size() >  0) {
            for(GApprGroupsToLoginRel relRecord : approvalToLoginRel) {
                acIds = businessUnitDAO.getAcIds(relRecord.getLoginid());
                boolean sent = writeEmailRecordForCh(chRecord, templateDescription, escalation, acIds);
                if(sent) {
                    emailResponse.setLastSuccessfulSentId(acIds);
                    emailResponse.setSentSuccess(sent);
                }
            }
        }
        return emailResponse;
    }
    
    
    public Boolean writeEmailRecordForCh(ChIdentification chRecord, String templateDescription, boolean escalation, AcIds acIds) throws Exception {
            Boolean response = false;
            if (chRecord != null && acIds != null) {
                if (templateDescription == null || templateDescription.isEmpty()) {
                    templateDescription = escalation ? "Default CH Escalation Template" : "Default CH Notification Template";
                } 

                AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(chRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
                TEmailOptions emailOptions = new TEmailOptions();
                if(agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                    emailOptions = agentInfo.getAgentOptions().tEmailOptions;
                }

                List<String> businessUnitList = new ArrayList<>();
                businessUnitList.add(chRecord.getBusinessUnit());
                GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "CH", businessUnitList);
                populateTemplateFieldsForCH(notificationTemplate, chRecord, emailOptions);
                Date today = dateUtils.getCurrentDBDate();
                List<String> toEmails = new ArrayList<>();
                toEmails.add(acIds.getEmail());
                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

                response = sendEmailAndInsertLogEmail(emailMsg,
                        today,
                        getEmailErrorTextHeader(templateDescription, "Complaint Handling", chRecord.getChnumber(), chRecord.getChWhoResp()),
                        getEmailSuccessfulMessage(templateDescription, "Complaint Handling", chRecord.getChnumber(), chRecord.getChWhoResp()),
                        emailOptions);
                return response;
            }
            
            return response;
    }

    public EmailResponseDTO writeEmailRecordForDm(DmDocument dmRecord, String templateDescription, boolean escalation, boolean sendToSupervisor) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(dmRecord.getWhoResp(), dmRecord.getBusinessUnit()); 
            if(acIdsBums != null){
                acIds = businessUnitDAO.getAcIds(acIdsBums.getSupervisor());
            }
        } else {
            acIds = businessUnitDAO.getAcIds(dmRecord.getWhoResp());
        }
        response = writeEmailRecordForDm(dmRecord, templateDescription, escalation, acIds);
        if(response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        List<String> buList = new ArrayList();
        buList.add(dmRecord.getBusinessUnit());
        List<GApprGroupsToLoginRel> approvalToLoginRel = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(dmRecord.getWhoResp(), buList);
        if(approvalToLoginRel != null && approvalToLoginRel.size() >  0) {
            for(GApprGroupsToLoginRel relRecord : approvalToLoginRel) {
                acIds = businessUnitDAO.getAcIds(relRecord.getLoginid());
                boolean sent = writeEmailRecordForDm(dmRecord, templateDescription, escalation, acIds);
                if(sent) {
                    emailResponse.setLastSuccessfulSentId(acIds);
                    emailResponse.setSentSuccess(sent);
                }
            }
        }
        return emailResponse;
    }
    
    public Boolean writeEmailRecordForDm(DmDocument dmRecord, String templateDescription, boolean escalation, AcIds acIds) throws Exception {
        Boolean response = false;
        if (dmRecord != null && acIds != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default DM Escalation Template" : "Default DM Notification Template";
            }
            
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(dmRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if(agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(dmRecord.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "DM", businessUnitList);
            populateTemplateFieldsForDM(notificationTemplate, dmRecord, emailOptions);

            Date today = dateUtils.getCurrentDBDate();
            List<String> toEmails = new ArrayList<>();
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

            response = sendEmailAndInsertLogEmail(emailMsg,
                    today,
                    getEmailErrorTextHeader(templateDescription, "Document Management", String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()),
                    getEmailSuccessfulMessage(templateDescription, "Document Management", String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()),
                    emailOptions);
        }
        return response;
    }
    
    public void sendEmailNotificationForTransactedComponent(GItemMaster itemMaster, String templateDescription, AcIds buyer,
            UpdateLotTransactionRecordRequestDTO lotTransactionDetails, UpdateSnTransactionRecordRequestDTO snTransactionDetails) throws Exception {
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(userInfo.getBusinessUnit());
            GNotificationTemplate notificationTemplate = null;
            if(!StringHelper.isNullorEmpty(templateDescription)) {
                notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "TCM", businessUnitList);
            }
            notificationTemplate = notificationTemplate != null ? populateTemplateFieldsForTcmNotification(notificationTemplate, lotTransactionDetails, snTransactionDetails) : null;
            List<String> toEmails = new ArrayList();
            toEmails.add(buyer.getEmail());
            GEmailMsgWeb emailMsg = new GEmailMsgWeb();
            if(notificationTemplate == null) {
                //Forming email log message
                emailMsg.setRecipientCode(buyer.getLoginid());
                emailMsg.setRecipientType("U");
                emailMsg.setRecipntEmailAddr(String.join(";", toEmails));
                String messageType = "";
                messageType = messageType + "TCM";
                emailMsg.setMessageType(messageType);
                emailMsg.setMessageText("");
                emailMsg.setComments("");
                emailMsg.setEnteredDate(dateUtils.getCurrentDBDate());
                emailMsg.setSentDate(null);
                emailMsg.setrStatus("A");
                emailMsg.setBusinessUnit(userInfo.getBusinessUnit());
                emailMsg.setMessageText2(null);
                emailMsg.setReportType(null);
                emailMsg.setPrimaryLogins(buyer.getLoginid());
                emailMsg.setCcLogins(null);
                emailMsg.setCcEmailAddr(null);
                emailMsg.setMessageMtsn(0);
                emailMsg.setRecipntEmailAddr2(null);
                emailMsg.setCcEmailAddr2(null);
                emailMsg.setDocumentSn(null);
                emailMsg.setSiteCode(null);
                String errorMessage = "No TCM 'Material Over Consumption Notification Template' exists in IM Setup. Unable to send Over-Consumption Notification";
                emailMsg.setrStatus("E");
                emailMsg.setSentDate(dateUtils.getCurrentDBDate());
                emailMsg.setBothMessageText(errorMessage);  
                
            } else  {
                emailMsg = createEmailMsgWeb(notificationTemplate, buyer, toEmails, dateUtils.getCurrentDBDate(), false);
                try {
                    sendEmailNotificationUsingTemplate(notificationTemplate, buyer);
                    //Forming success message
                    EmailNotificationSuccessOrErrorMessageDTO successMsgDTO = new EmailNotificationSuccessOrErrorMessageDTO();
                    successMsgDTO.setSuccessMsg("Successfully Sent TCM Material Over Consumption Notification for Work Order: <WO>, Component: <CMP>, Buyer: Buyer <LOGIN>");
                    successMsgDTO.setWorkOrder(lotTransactionDetails != null ?
                            lotTransactionDetails.getWorkOrder() : 
                            (snTransactionDetails != null ? 
                                    snTransactionDetails.getWorkOrder() : null));
                    successMsgDTO.setPartNumber(lotTransactionDetails != null ?
                            (lotTransactionDetails.getTransactionRecord() != null ?
                                    lotTransactionDetails.getTransactionRecord().getPartNumber() : null) : 
                            (snTransactionDetails != null ? 
                                    (snTransactionDetails.getTransactionRecord() != null ?
                                    snTransactionDetails.getTransactionRecord().getPartNumber() : null)
                                    : null));
                    successMsgDTO.setLoginId(buyer.getLoginid());
                    String successMessage = formEmailNotificationSuccessOrErrorMsg(successMsgDTO, true);
                    emailMsg.setrStatus("D");
                    emailMsg.setSentDate(dateUtils.getCurrentDBDate());
                    emailMsg.setBothMessageText(successMessage);
                } catch (Exception e) {
                    if(e.getMessage().equals("HAS_NO_EMAIL_ADDRESS")) {
                        EmailNotificationSuccessOrErrorMessageDTO errorMsgDTO = new EmailNotificationSuccessOrErrorMessageDTO();
                        errorMsgDTO.setErrorMsg("Buyer <LOGIN> does not have an associated Email Address");
                        errorMsgDTO.setLoginId(buyer.getLoginid());
                        String errorMessage = formEmailNotificationSuccessOrErrorMsg(errorMsgDTO, false);
                        emailMsg.setrStatus("E");
                        emailMsg.setSentDate(dateUtils.getCurrentDBDate());
                        emailMsg.setBothMessageText(errorMessage);
                    } else {
                        logger.error("Email not sent",e);
                    }
                }
            }
            //Inserting Log
            try {
                emailMsgWebDAO.insertEmailMsgWebRecord(emailMsg);
            } catch (Exception e) {
                System.err.println(e.getMessage());
            }
    }
    
    public void sendEmailNotificationUsingTemplate(GNotificationTemplate notificationTemplate, AcIds loginId) throws Exception {
        String email = loginId.getEmail();
        if(!StringHelper.isNullorEmpty(email)) {
            try {
                String smtpHost = PropertyUtil.getSystemPropertiesValue("SMTP_HOST");
                String smtpPort = PropertyUtil.getSystemPropertiesValue("SMTP_PORT");
                String smtpUserName = notificationTemplate.getFromEmail().equals("SMTP_USERNAME") ?
                        PropertyUtil.getSystemPropertiesValue("SMTP_USERNAME") : notificationTemplate.getFromEmail();
                String smtpPassword = PropertyUtil.getSystemPropertiesValue("SMTP_PASSWORD");
                Properties props = new Properties();
                props.put("mail.smtp.host", smtpHost); //SMTP Host
                props.put("mail.smtp.port", smtpPort); //SMTP Port

                //create Authenticator object to pass in Session.getInstance argument
                Authenticator auth = new Authenticator() {
                    //override the getPasswordAuthentication method
                    protected PasswordAuthentication getPasswordAuthentication() {
                        return new PasswordAuthentication(smtpUserName, smtpPassword);
                            }
                    };
                Session session = Session.getInstance(props, auth);
                NotificationService.sendHTMLEmail(session, smtpUserName, smtpUserName, email, notificationTemplate.getSubject(), notificationTemplate.getContentText(), dateUtils.getCurrentDBDate());
            } catch (Exception e) {
                throw e;
            }
        } else {
            Exception e = new Exception("HAS_NO_EMAIL_ADDRESS");
            throw e;
        }
    }
    
    public GNotificationTemplate populateTemplateFieldsForTcmNotification(GNotificationTemplate notificationTemplate,
            UpdateLotTransactionRecordRequestDTO lotTransactionDetails, UpdateSnTransactionRecordRequestDTO snTransactionDetails) {
        String text = notificationTemplate.getContentText();
        String planningGroup = "";
        String workOrder = "";
        String project = "";
        String subinventory = "";
        String lotCode = "";
        String totalRequiredQuantity = "";
        String issuedQuantity = "";
        if(lotTransactionDetails != null) {
            planningGroup = lotTransactionDetails.getTransactionRecord().getPlanningGroup() != null ?
                    lotTransactionDetails.getTransactionRecord().getPlanningGroup() : planningGroup;
            project = lotTransactionDetails.getProject() != null ?
                    lotTransactionDetails.getProject() : project;
            workOrder = lotTransactionDetails.getWorkOrder() != null ?
                    lotTransactionDetails.getWorkOrder() : workOrder;
            subinventory = lotTransactionDetails.getTransactionRecord().getSubinventory() != null ?
                    lotTransactionDetails.getTransactionRecord().getSubinventory() : subinventory;
            lotCode = lotTransactionDetails.getTransactionRecord().getLotNumber() != null ?
                    lotTransactionDetails.getTransactionRecord().getLotNumber() : lotCode;
            totalRequiredQuantity = lotTransactionDetails.getTotalRequiredQuantity() != null ?
                    lotTransactionDetails.getTotalRequiredQuantity().toString() : totalRequiredQuantity;
            issuedQuantity = lotTransactionDetails.getIssuedQuantity() != null ?
                    lotTransactionDetails.getIssuedQuantity().toString() : issuedQuantity;
        } else if(snTransactionDetails != null) {
            planningGroup = snTransactionDetails.getTransactionRecord().getPlanningGroup() != null ?
                    snTransactionDetails.getTransactionRecord().getPlanningGroup() : planningGroup;
            workOrder = snTransactionDetails.getWorkOrder() != null ? snTransactionDetails.getWorkOrder() : workOrder;
            project = snTransactionDetails.getProject() != null ?
                    snTransactionDetails.getProject() : project;
            subinventory = snTransactionDetails.getTransactionRecord().getSubinventory() != null ?
                    snTransactionDetails.getTransactionRecord().getSubinventory() : subinventory;
            lotCode = snTransactionDetails.getTransactionRecord().getLotNumber() != null ?
                    snTransactionDetails.getTransactionRecord().getLotNumber() : lotCode;
            totalRequiredQuantity = snTransactionDetails.getTotalRequiredQuantity() != null ?
                    snTransactionDetails.getTotalRequiredQuantity().toString() : totalRequiredQuantity;
            issuedQuantity = snTransactionDetails.getIssuedQuantity() != null ?
                    snTransactionDetails.getIssuedQuantity().toString() : issuedQuantity;
        }
        if(text.contains(generateKeyForFields("Planning Group"))) {
            text = text.replace(generateKeyForFields("Planning Group"), planningGroup);
        }
        if(text.contains(generateKeyForFields("Work Order"))) {
            text = text.replace(generateKeyForFields("Work Order"), workOrder);
        }
        if(text.contains(generateKeyForFields("Project"))) {
            text = text.replace(generateKeyForFields("Project"), project);
        }
        if(text.contains(generateKeyForFields("Lot Code"))) {
            text = text.replace(generateKeyForFields("Lot Code"), lotCode);
        }
        if(text.contains(generateKeyForFields("Subinventory"))) {
            text = text.replace(generateKeyForFields("Subinventory"), subinventory);
        } 
        if(text.contains(generateKeyForFields("Total Required Quantity"))) {
            text = text.replace(generateKeyForFields("Total Required Quantity"), totalRequiredQuantity);
        }
        if(text.contains(generateKeyForFields("Issued Quantity"))) {
            text = text.replace(generateKeyForFields("Issued Quantity"), issuedQuantity);
        }
        notificationTemplate.setContentText(text);
        return notificationTemplate;
    }
    
    public String formEmailNotificationSuccessOrErrorMsg(EmailNotificationSuccessOrErrorMessageDTO successOrErrorMsgDTO, boolean isSuccess) {
        String message = isSuccess ?  successOrErrorMsgDTO.getSuccessMsg() : successOrErrorMsgDTO.getErrorMsg();
        if(successOrErrorMsgDTO.getWorkOrder() != null) {
            message = message.replace("<WO>", successOrErrorMsgDTO.getWorkOrder());
        }
        if(successOrErrorMsgDTO.getPartNumber() != null) {
            message = message.replace("<CMP>", successOrErrorMsgDTO.getPartNumber());
        }
        if(successOrErrorMsgDTO.getLoginId() != null) {
            message = message.replace("<LOGIN>", successOrErrorMsgDTO.getLoginId());
        }
        return message;  
    }
    
     public void writeEmailRecordForAm(AmRecord amRecord, String templateDescription, String comments, boolean escalation) throws Exception {
        if (amRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = "Default AM Notification Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(amRecord.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(amRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "AM", businessUnitList);
            populateTemplateFieldsForAM(notificationTemplate, amRecord, comments, emailOptions);

            AcIds acIds = businessUnitDAO.getAcIds(amRecord.getWhoModified());
            if (acIds != null) {
                Date today = dateUtils.getCurrentDBDate();
                List<String> toEmails = new ArrayList<>();
                toEmails.add(acIds.getEmail());
                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

                sendEmailAndInsertLogEmail(emailMsg,
                        today,
                        getEmailErrorTextHeader(templateDescription, "Audit Management", Long.toString(amRecord.getAmsn()), amRecord.getWhoModified()),
                        getEmailSuccessfulMessage(templateDescription, "Audit Management", Long.toString(amRecord.getAmsn()), amRecord.getWhoModified()),
                        emailOptions);
            }
        }
    }
     
     public void populateTemplateFieldsForAM(GNotificationTemplate template, AmRecord amRecord, String comments, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForAM(template.getContentText(), amRecord, false, comments, emailOptions));
        template.setSubject(populateFieldsForAM(template.getSubject(), amRecord, true, comments, emailOptions));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForAM(String text, AmRecord amRecord, boolean forSubject, String comments, TEmailOptions emailOptions) {
        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.auditprocess.auditidentification&amsn=<amsn>&businessUnit=<businessUnit> ";
                
                recordLink = recordLink.replace("<baseUrl>", emailOptions.smtpHttpEmailOverrideServer);
                recordLink = recordLink.replace("<amsn>", String.valueOf(amRecord.getAmsn()));
                recordLink = recordLink.replace("<businessUnit>", amRecord.getBusinessUnit());
                text = text.replace(generateKeyForFields("Record Link"), recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields("Audit Type"), amRecord.getAuditType());
        text = text.replace(generateKeyForFields("Date Due"), sanitizeString(getDateString(amRecord.getScheduledDate())));
        text = text.replace(generateKeyForFields("Assigned To"), sanitizeString(amRecord.getAssignedTo()));
        text = text.replace(generateKeyForFields("To Be Audited"), sanitizeString(amRecord.getToBeAudited()));
        text = text.replace(generateKeyForFields("Supplier Name"), sanitizeString(amRecord.getSupplierName()));
        text = text.replace(generateKeyForFields("Project"), sanitizeString(amRecord.getProject()));
        text = text.replace(generateKeyForFields("Customer"), sanitizeString(amRecord.getCustomerName()));
        text = text.replace(generateKeyForFields("FRACAS Identifier"), sanitizeString(amRecord.getFracasIdentifier()));
        text = text.replace(generateKeyForFields("Audit Status"), sanitizeString(amRecord.getAuditStatus()));
        text = text.replace(generateKeyForFields("Sequence Number"), sanitizeString(Long.toString(amRecord.getAmsn())));
        text = text.replace(generateKeyForFields("Audit Due Date"), sanitizeString(getDateString(amRecord.getScheduledDate())));
        text = text.replace(generateKeyForFields("Summary"), sanitizeString(amRecord.getSummary()));
        return text;
    }
    
}
