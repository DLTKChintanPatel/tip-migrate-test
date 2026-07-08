// LINT_TAG A591668D2EDA9B230615535DB7F533CA28A0DBAEEC41E3B4A6E28CF1EC6ACD5
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BufferedDataSource;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaservices.dto.SendEmailInfoDTO;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.exception.ExceptionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.activation.DataHandler;
import jakarta.activation.DataSource;

import jakarta.mail.Message;
import jakarta.mail.Multipart;
import jakarta.mail.SendFailedException;
import jakarta.mail.Transport;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeBodyPart;
import jakarta.mail.internet.MimeMessage;
import jakarta.mail.internet.MimeMultipart;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.util.Date;
import java.util.concurrent.Callable;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Service(value = "EmailSendingService")
public class EmailSendingService implements Callable<Boolean> {
    
    @Autowired
    NotificationService notificationService;

    @Autowired
    NotificationTemplateService notificationTemplateService;

    @Autowired
    EmailMsgWebDAO emailMsgWebDAO;

    @Autowired
    private FeatureFlagService featureFlagService;

    final static Logger logger = LogManager.getLogger(EmailSendingService.class);

    private SendEmailInfoDTO emailInfoDto;
    private Session hibernateSession;
    private jakarta.mail.Session emailSession;

    /*
     * Spring Framework lesson — why this is NOT @Autowired:
     *
     * EmailSendingService is annotated @Service but every call site creates it
     * with `new EmailSendingService(...)`. When you use `new`, the object is
     * created by Java directly — Spring's container never sees it, never injects
     * into it. @Autowired on a field only works when Spring creates the object.
     *
     * Solution: treat OAuthTokenService like the other dependencies here
     * (NotificationService, EmailMsgWebDAO) — pass it via constructor from
     * NotificationService, which IS Spring-managed and HAS @Autowired working.
     */
    private OAuthTokenService oAuthTokenService;
    
    public EmailSendingService() {
        
    }

    //only hibernate session
    public EmailSendingService(SendEmailInfoDTO emailInfoDto, Session hibernateSession,
                               NotificationService notificationService, NotificationTemplateService notificationTemplateService,
                               EmailMsgWebDAO emailMsgWebDAO, OAuthTokenService oAuthTokenService) {
        this.emailInfoDto = emailInfoDto;
        this.hibernateSession = hibernateSession;
        this.oAuthTokenService = oAuthTokenService;
        getEmailSession(this.emailInfoDto.getEmailOptions());
        initializeEmailSendingServiceOrDao(notificationService, notificationTemplateService, emailMsgWebDAO);
    }

    //No hibernate session, no email session
    public EmailSendingService(SendEmailInfoDTO emailInfoDto, NotificationService notificationService,
                               NotificationTemplateService notificationTemplateService,
                               EmailMsgWebDAO emailMsgWebDAO, OAuthTokenService oAuthTokenService) {
        this.emailInfoDto = emailInfoDto;
        this.hibernateSession = null;
        this.oAuthTokenService = oAuthTokenService;
        getEmailSession(this.emailInfoDto.getEmailOptions());
        initializeEmailSendingServiceOrDao(notificationService, notificationTemplateService, emailMsgWebDAO);
    }
    
    //Pass already created email session
    public EmailSendingService(SendEmailInfoDTO emailInfoDto, jakarta.mail.Session emailSession,
                               NotificationService notificationService, NotificationTemplateService notificationTemplateService,  EmailMsgWebDAO emailMsgWebDAO) {
        this.emailInfoDto = emailInfoDto;
        this.hibernateSession = null;
        this.emailSession = emailSession;
        initializeEmailSendingServiceOrDao(notificationService, notificationTemplateService, emailMsgWebDAO);
    }

    private void initializeEmailSendingServiceOrDao( NotificationService notificationService, NotificationTemplateService notificationTemplateService,
                                                    EmailMsgWebDAO emailMsgWebDAO ){
        this.notificationService = notificationService;
        this.notificationTemplateService = notificationTemplateService;
        this.emailMsgWebDAO = emailMsgWebDAO;
    }
    
    private void getEmailSession(TEmailOptions emailOptions) {
        if (emailOptions == null) {
            this.emailSession = null;
            return;
        }

        /*
         * Branch on authMethod. Using the constants from TEmailOptions avoids
         * magic strings scattered across the codebase.
         *
         * null authMethod → BASIC path (backward compatibility — all existing
         * rows in the DB have no authMethod key in their JSON, so they all
         * default to Basic Auth unchanged. AC-4 satisfied.)
         */
        if (TEmailOptions.AUTH_METHOD_OAUTH.equalsIgnoreCase(emailOptions.authMethod)) {
            try {
                String accessToken;
                if (TEmailOptions.OAUTH_PROVIDER_MICROSOFT.equalsIgnoreCase(emailOptions.oauthProvider)) {
                    accessToken = oAuthTokenService.getMicrosoft365Token(emailOptions);
                } else {
                    throw new UnsupportedOperationException(
                            "OAuth provider not yet supported: " + emailOptions.oauthProvider);
                }
                this.emailSession = NotificationService.createOAuthEmailSession(
                        emailOptions.smtpServer,
                        emailOptions.smtpPort == null ? "" : emailOptions.smtpPort.toString(),
                        emailOptions.smtpUserName,
                        accessToken
                );
                logger.info("OAuth email session created for server={}", emailOptions.smtpServer);
            } catch (Exception e) {
                // Do NOT fall back to Basic Auth silently — that would mask
                // misconfiguration and violate the OAuth-only requirement (AC-1).
                // Setting emailSession to null causes call() to return false,
                // which logs a send failure in the email event viewer.
                logger.error("Failed to create OAuth email session: {}", e.getMessage());
                this.emailSession = null;
            }
        } else {
            // Basic Auth — existing path, completely unchanged
            this.emailSession = NotificationService.createEmailSession(
                    emailOptions.smtpServer,
                    emailOptions.smtpPort == null ? "" : emailOptions.smtpPort.toString(),
                    emailOptions.smtpUserName,
                    emailOptions.decryptPassword(emailOptions.smtpPwd),
                    Boolean.parseBoolean(emailOptions.smtpUserAuth),
                    Boolean.parseBoolean(emailOptions.smtpUseTLS)
            );
            logger.info("Basic Auth email session created for server={}", emailOptions.smtpServer);
        }
    }

    
    @Override
    public Boolean call() throws Exception {
        
        if(this.emailSession == null || this.emailInfoDto == null) {
            return false;
        }

        this.printMachineNameInLog();
        
        if(this.emailInfoDto.isInterfaceReportEmail()) {
            return sendIntefaceReportMail(
                    this.emailSession, this.emailInfoDto.getBytearray(), 
                    this.emailInfoDto.getTitle(), this.emailInfoDto.getToEmail(),
                    this.emailInfoDto.getCcEmail(), this.emailInfoDto.getEmailOptions(),
                    this.emailInfoDto.getBody(), this.emailInfoDto.getSubject(), this.emailInfoDto.getFromEmail()
            );
        }
        
        if(this.emailInfoDto.isSendEmailWithoutEmailLog()) {
            return sendServerLogEmail(
                    this.emailSession, this.emailInfoDto.getBytearray(),
                    this.emailInfoDto.getTitle(), this.emailInfoDto.getToEmail(),
                    this.emailInfoDto.getCcEmail(), this.emailInfoDto.getEmailOptions(),
                    this.emailInfoDto.getBody(), this.emailInfoDto.getSubject(), this.emailInfoDto.getFromEmail(),
                    this.emailInfoDto.getUserName()
            );
        }

        if (this.emailInfoDto.isSendServerLogEmail()) {
            return this.sendServerLogEmail(
                    this.emailSession, this.emailInfoDto.getBytearray(),
                    this.emailInfoDto.getTitle(), this.emailInfoDto.getToEmail(),
                    this.emailInfoDto.getCcEmail(), this.emailInfoDto.getEmailOptions(),
                    this.emailInfoDto.getBody(), this.emailInfoDto.getSubject(), this.emailInfoDto.getFromEmail(),
                    this.emailInfoDto.getUserName()
            );
        }
        
        return sendEmailAndInsertLogEmail(
                this.emailSession, this.hibernateSession, this.emailInfoDto.getEmailMsgWeb(), this.emailInfoDto.getToday(), 
                this.emailInfoDto.getErrorMsgHeader(), this.emailInfoDto.getSuccessMessage(), 
                this.emailInfoDto.getEmailOptions(), this.emailInfoDto.isHtmlCotent(), this.emailInfoDto.isUpdateEmailMsg()
        );
    }

    public void printMachineNameInLog() {
        try {
            logger.debug("Initiating email from: " + InetAddress.getLocalHost().getHostName());
        } catch (UnknownHostException ex) {
            logger.error("Could not resolve Host name.", ex);
        }
    }

    public Boolean sendEmailAndInsertLogEmail(jakarta.mail.Session emailSession, Session session, GEmailMsgWeb emailMsg, Date today,
                                              String errorMsgHeader, String successMessage,
                                              TEmailOptions emailOptions, boolean isHtmlContent, boolean updateEmailMsg) {
        Boolean response = false;
        errorMsgHeader = isNullorEmpty(errorMsgHeader) ? "" : errorMsgHeader;
       
        String toList = getFormattedToListForEmailSending(emailMsg);
        String ccList = getFormattedCCListForEmailSending(emailMsg);
        
        try {
            sendEmail(emailSession, emailMsg.getFromEmail(), emailOptions.smtpUserName,
                    toList, ccList, emailMsg.getSubject(), emailMsg.getContent(), isHtmlContent);
            emailMsg.setBothMessageText(successMessage);
            if (featureFlagService.isEnabled(FeatureFlagKeys.RESEND_FAILED_EMAIL_ISSUE)) {
                emailMsg.setrStatus("D");
            }
            response = true;
        } catch (Exception ex) {
            ex.printStackTrace();
            emailMsg.setrStatus("E");
            String errorMessage = generateErrorMessageFromExceptionForGeneralEmailSending(ex.getMessage(), emailMsg);
            emailMsg.setBothMessageText(errorMsgHeader + errorMessage);
            response = false;
        } finally {
            // Bug 2700729: previously this finally block unconditionally set
            // rStatus = "D", silently overwriting the "E" assigned in the catch
            // branch. Result: every failed send was persisted as "D" (delivered),
            // and the Email Integration Event Viewer's Resend button — gated on
            // rStatus == "E" — could never enable for true failures. rStatus is
            // now set per-branch (D on success, E on exception); finally only
            // stamps the sent-date and persists the log row.
            emailMsg.setSentDate(today);
            insertEmailLog(session, emailMsg, updateEmailMsg);
        }
       
        return response;
    }
    
    private String getFormattedToListForEmailSending(GEmailMsgWeb emailMsg) {
        String toList = emailMsg.getRecipntEmailAddr();
        if (toList == null) {
            toList = "";
        } else {
            toList = toList.trim();
        }
        if (StringUtils.isNotEmpty(emailMsg.getRecipntEmailAddr2())) {
            toList = toList + (toList.endsWith(";") ? "" : ";") + emailMsg.getRecipntEmailAddr2().trim();
        }
        toList = toList.replaceAll(";", ",");
        return toList;
    }
    
    private String getFormattedCCListForEmailSending(GEmailMsgWeb emailMsg) {
        String ccList = emailMsg.getCcEmailAddr();
        if (ccList == null) {
            ccList = "";
        } else {
            ccList = ccList.trim();
        }
        if (StringUtils.isNotEmpty(emailMsg.getCcEmailAddr2())) {
            ccList = ccList + (ccList.endsWith(";") ? "" : ";") + emailMsg.getCcEmailAddr2().trim();
        }
        ccList = ccList.replaceAll(";", ",");
        return ccList;
    }
    
    private String generateErrorMessageFromExceptionForGeneralEmailSending(String exceptionMessage, GEmailMsgWeb emailMsg) {
        String errorMessage = "";
        if ("INVALID_EMAIL_ADDRESS".equals(exceptionMessage)) {
            errorMessage = "User <USER> does not have an valid Email Address".replace("<USER>",
                    notificationTemplateService.sanitizeString(emailMsg.getRecipientCode()));
        } else if ("Illegal address".equals(exceptionMessage)) {
            errorMessage = "User <USER> does not have an valid Email Address".replace("<USER>",
                    notificationTemplateService.sanitizeString(emailMsg.getRecipientCode()));
        } else {
            errorMessage = exceptionMessage;
        }
        return errorMessage;
    }
    
    public void insertEmailLog(Session hibernateSession, GEmailMsgWeb emailMsg, boolean updateEmailMsg) {
        try {
            if(hibernateSession != null) {
                if(updateEmailMsg && emailMsg.getMsgId() != 0) {
                    emailMsgWebDAO.updateEmailMsgWebRecord(hibernateSession, emailMsg);
                } else {
                    emailMsgWebDAO.insertEmailMsgWebRecord(hibernateSession, emailMsg);
                }
            } else {
                if(updateEmailMsg && emailMsg.getMsgId() != 0) {
                    emailMsgWebDAO.updateEmailMsgWebRecord(emailMsg);
                } else {
                    emailMsgWebDAO.insertEmailMsgWebRecord(emailMsg);
                }
            }
        } catch (Exception e) {
            System.err.println(e.getMessage());
        }
    }

    private boolean validateSmtpConnection(jakarta.mail.Session session) {

        // OAuth sessions use XOAUTH2 SASL — credentials are in the Authenticator,
        // not in session properties. Skip Basic Auth pre-flight validation entirely.
        if ("XOAUTH2".equalsIgnoreCase(session.getProperty("mail.smtp.sasl.mechanisms"))) {
            return false;
        }

        String connectionStatus = NotificationService.testSmtpConnection(
                session.getProperty("mail.smtp.host"),
                session.getProperty("mail.smtp.port"),
                session.getProperty("mail.smtp.user"),
                session.getProperty("mail.smtp.password"),
                "true".equalsIgnoreCase(session.getProperty("mail.smtp.auth")),
                "true".equalsIgnoreCase(session.getProperty("mail.smtp.starttls.enable")));

        if (!"CONNECTION_SUCCESS".equals(connectionStatus)) {
            try {
                Date now = new Date();
                String smtpInfo = session.getProperty("mail.smtp.host") + ":" + session.getProperty("mail.smtp.port");
                GEmailMsgWeb emailMsg = new GEmailMsgWeb();
                emailMsg.setMessageType("SMTP");
                emailMsg.setMessageText("SMTP Validation Failed: " + PropertyUtil.getString(connectionStatus));
                emailMsg.setrStatus("E");
                emailMsg.setEnteredDate(now);
                emailMsg.setSentDate(now);
                emailMsg.setBusinessUnit(this.emailInfoDto.getEmailMsgWeb().getBusinessUnit());
                emailMsg.setRecipientCode("SMTP_VALIDATION");
                emailMsg.setRecipientType("U");
                emailMsg.setMessageMtsn(0);
                emailMsg.setSubject("SMTP Validation Failure");
                emailMsg.setFromEmail(smtpInfo);

                emailMsgWebDAO.insertEmailMsgWebRecord(emailMsg);
            } catch (Exception e) {
                logger.error("Failed to log SMTP validation failure to Event View: {}", e.getMessage());
            }
            return true;
        }
        return false;
    }

    public void sendEmail(jakarta.mail.Session emailSession, String fromEmail, String userName, String toEmail, String ccEmail, String subject, String body,
                          boolean isHtmlContent) throws Exception {
        try {
            if (validateSmtpConnection(emailSession)) {return;}

            MimeMessage msg = createBasicMimeMessageWithoutContentAndRecipient(emailSession, fromEmail, userName, subject);
            
            if(isHtmlContent) {
                msg.setContent(
                        body,
                        "text/html");
            } else {
                msg.setText(body);
            }
            
            if(toEmail != null && toEmail.trim().length() > 0) {
                msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmail, false));
                if (StringUtils.isNotBlank(ccEmail)) {
                    msg.setRecipients(Message.RecipientType.CC, InternetAddress.parse(ccEmail, false));
                }
                Transport.send(msg);
            }
        } catch (SendFailedException ex) {
            ex.printStackTrace();
            logger.error(ex);
            if( ex.getClass() == SendFailedException.class && ex.getInvalidAddresses() != null && ex.getInvalidAddresses().length > 0) {
                throw new Exception("INVALID_EMAIL_ADDRESS : "+ ExceptionUtils.getRootCauseMessage(ex));
            }
            throw ex;
        }
    }

    public boolean sendIntefaceReportMail(jakarta.mail.Session emailSession, byte[] bytearray, String title,
                                          String emailRecipients, String ccRecipients,
                                          TEmailOptions emailOptions, String bodyText, String subject,
                                          String fromEmail) throws Exception {
        return sendEmailWithAttachment(emailSession, bytearray, title, emailRecipients, ccRecipients,
                emailOptions, bodyText, subject, fromEmail, fromEmail, false);
    }

    public boolean sendServerLogEmail(jakarta.mail.Session emailSession, byte[] bytearray, String title,
                                          String emailRecipients, String ccRecipients,
                                          TEmailOptions emailOptions, String bodyText, String subject,
                                          String fromEmail, String userName) throws Exception {
        return sendEmailWithAttachment(emailSession, bytearray, title, emailRecipients, ccRecipients,
                emailOptions, bodyText, subject, fromEmail, userName, true);
    }

    public boolean sendEmailWithAttachment(jakarta.mail.Session emailSession, byte[] bytearray, String title,
                                           String emailRecipients, String ccRecipients,
                                           TEmailOptions emailOptions, String bodyText, String subject,
                                           String fromEmail, String userName, boolean isHtmlContent) throws Exception {

        boolean emailSentSuccessfully = false;
        try {
            if (validateSmtpConnection(emailSession)) {return false;}
            Multipart multipart = getMultipartBodyContent(bytearray, title, bodyText, isHtmlContent);
            fromEmail = !isNullorEmpty(fromEmail) ? fromEmail : emailOptions.smtpUserName;
            MimeMessage msg = createBasicMimeMessageWithoutContentAndRecipient(
                    emailSession,
                    fromEmail,
                    userName,
                    subject
            );
            
            msg.setContent(multipart);
            
            for (String to : emailRecipients.split("[\\s,;]+")) {
                msg.addRecipients(Message.RecipientType.TO, InternetAddress.parse(to));
            }
            if (!isNullorEmpty(ccRecipients)) {
                for (String cc : ccRecipients.split("[\\s,;]+")) {
                    msg.addRecipients(Message.RecipientType.CC, InternetAddress.parse(cc));
                }
            }
            //msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(emailRecipients, false));
            //msg.setRecipients((Message.RecipientType.CC, emailRecipients);
            Transport.send(msg);
            emailSentSuccessfully = true;
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            throw ex;
        }
        return emailSentSuccessfully;
    }
    
    private Multipart getMultipartBodyContent(byte[] byteArray, String title, String bodyText, boolean isHtmlContent) throws Exception {
        Multipart multipart = new MimeMultipart();
        //Attach File for mail
        MimeBodyPart msgBodyPart = new MimeBodyPart();
        BufferedDataSource bds = new BufferedDataSource(byteArray, title);
        msgBodyPart.setDataHandler(new DataHandler(bds));
        msgBodyPart.setFileName(bds.getName());
        multipart.addBodyPart(msgBodyPart);
        if(bodyText != null) {
            MimeBodyPart msgBodyText = new MimeBodyPart();
            if(isHtmlContent) {
                msgBodyText.setContent(
                        bodyText,
                        "text/html");
            } else {
                msgBodyText.setText(bodyText);
            }
            multipart.addBodyPart(msgBodyText);
        }
        return multipart;
    }
    
    public MimeMessage createBasicMimeMessageWithoutContentAndRecipient(jakarta.mail.Session emailSession, String fromEmail, String username, String subject) throws Exception {
        MimeMessage msg = new MimeMessage(emailSession);
        msg.addHeader("format", "flowed");
        fromEmail = notificationService.getUpdatedFromEmail(fromEmail);
        msg.setFrom(isNullorEmpty(username) ? new InternetAddress(fromEmail) : new InternetAddress(fromEmail, username));
        msg.setSubject(subject, "UTF-8");
        //msg.setSentDate(today);
        return msg;
    }
}
