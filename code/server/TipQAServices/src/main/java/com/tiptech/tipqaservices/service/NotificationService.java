// LINT_TAG C99C03E8F8DF4B4D65F7D2F48B14C993290723F69C8E79776EF5A287AFAAC10D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.GNotificationDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GNotification;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationResponseDTO;
import com.tiptech.tipqadatamodel.util.AESUtil;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.SendEmailInfoDTO;
import org.apache.commons.exec.LogOutputStream;
import org.apache.commons.validator.EmailValidator;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.jsmpp.InvalidResponseException;
import org.jsmpp.PDUException;
import org.jsmpp.bean.Alphabet;
import org.jsmpp.bean.BindType;
import org.jsmpp.bean.ESMClass;
import org.jsmpp.bean.GeneralDataCoding;
import org.jsmpp.bean.MessageClass;
import org.jsmpp.bean.NumberingPlanIndicator;
import org.jsmpp.bean.RegisteredDelivery;
import org.jsmpp.bean.SMSCDeliveryReceipt;
import org.jsmpp.bean.TypeOfNumber;
import org.jsmpp.extra.NegativeResponseException;
import org.jsmpp.extra.ResponseTimeoutException;
import org.jsmpp.session.BindParameter;
import org.jsmpp.session.SMPPSession;
import org.jsmpp.util.AbsoluteTimeFormatter;
import org.jsmpp.util.TimeFormatter;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import jakarta.mail.AuthenticationFailedException;
import jakarta.mail.Authenticator;
import jakarta.mail.MessagingException;
import jakarta.mail.PasswordAuthentication;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import java.io.IOException;
import java.io.PrintStream;
import java.sql.SQLException;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

@Service(value = "NotificationService")
@Scope("singleton")
public class NotificationService {
    
    final static Logger logger = LogManager.getLogger(NotificationService.class);
    private static final TimeFormatter TIME_FORMATTER = new AbsoluteTimeFormatter();
    
    private static final String defaultFrom = "donotreply@tipqa.com";
    
    @Autowired
    private GNotificationDAO gNotificationDao;
    
    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    BusinessUnitDAO businessUnitDao;
    
    @Autowired
    InterfaceDAO interfaceDAO;
    
    @Autowired
    UserInfo userInfo;
    
    @Autowired
    AccessControlDAO accessControlDAO;
    
    @Autowired
    GSetupDAO gSetupDAO;
    
    @Autowired
    private ConnectionStats connectionStats;
    
    @Autowired
    private ThreadExecutorService executorService;

    @Autowired
    NotificationService notificationService;

    @Autowired
    NotificationTemplateService notificationTemplateService;

    @Autowired
    EmailMsgWebDAO emailMsgWebDAO;

    @Autowired
    OAuthTokenService oAuthTokenService;
    
    public final long RETRY_LIMIT = 3;
    
    Map<String , Future<SendNotificationResponseDTO>> futures = new HashMap<>();
    
    public void sendNotificationForSessionOut(String userName, String businessUnit) {
        try {
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            if(!StringHelper.isNullorEmpty(gSetup.getInactiveUserNotify())) {
                AcIds acIds = accessControlDAO.getLoginId(gSetup.getInactiveUserNotify());
                if(acIds != null && !StringHelper.isNullorEmpty(acIds.getEmail())) {
                    String emailSubject = "Session Timed out for user : " + userName;
                    String emailBody = "The session has been timed our for User: " + userName + ", BU: " + businessUnit + ", At: " + dateUtils.getCurrentUTCDate();
                    sendEmail(emailSubject, emailBody, acIds.getEmail(), businessUnit);
                }
            }
        } catch (Exception ex) {
            ex.printStackTrace();
            logger.error(ex);
        }
    }

    public GNotificationCreateUpdateResponseDTO createOrUpdateNotification( GNotificationCreateUpdateRequestDTO request ) throws SQLException, Exception {
        GNotificationCreateUpdateResponseDTO response = new GNotificationCreateUpdateResponseDTO();
        
        //Create updateRelation G_NOTIFICATION table
        GNotification gNotification = null;
        if( request.isIsCreating() ) {
            gNotification = new GNotification();
            BeanUtils.copyProperties(request, gNotification);
        }
        
        if( gNotification == null ) {
            response.setMessage("NOTIFICATION_RECORD_NOT_FOUND");
            logger.error("GNotification record not found.");
        } else {
            gNotificationDao.createOrUpdateGNotification(gNotification);
            response.setSuccess(true);
        }
         
        if(response.isSuccess()) {
            //Schedule thread 
            Date scheduledTime = request.getScheduledDatetime();
            SendNotificationRequestDTO sendNotificationRequest = new SendNotificationRequestDTO();
            BeanUtils.copyProperties(request, sendNotificationRequest);
            sendNotificationRequest.setGNotificationPk(gNotification.getGNotificationPk());
            this.scheduleNotificationThread(sendNotificationRequest, scheduledTime);   
        }

        return response;
    }
    
    private void scheduleNotificationThread(SendNotificationRequestDTO sendNotificationRequest, Date scheduledTime) throws SQLException, Exception {
        ScheduledExecutorService executor = scheduledTaskExecutorService.getInstance();
        NotificationServiceCallable notificationServiceCallable = new NotificationServiceCallable(sendNotificationRequest, this);
        Date timeNow = dateUtils.getCurrentUTCDate();
        
        if(scheduledTime != null && scheduledTime.compareTo(timeNow) >= 0) {
            long diffInMillies = Math.abs(scheduledTime.getTime() - timeNow.getTime());
            //Use GNotificationPk as key so that we can retrieve Future object later
            futures.put(String.valueOf(sendNotificationRequest.getGNotificationPk()), executor.schedule(notificationServiceCallable, diffInMillies, TimeUnit.MILLISECONDS));
        } else {
            logger.error("Scheduled Time can not be null or can not be date from past.");
        }
    }
    
    public GNotificationCreateUpdateResponseDTO deleteNotification( GNotificationCreateUpdateRequestDTO request ) throws Exception {
        GNotificationCreateUpdateResponseDTO response = new GNotificationCreateUpdateResponseDTO();
        if( request.isIsDeleting() ) {
            //Deactivate record in G_NOTIFICATION
            List<GNotification> gNotifications = gNotificationDao.getSavedNotificationRecord(request.getModuleSn(), request.getModuleName(), request.getBusinessUnit());
            if(gNotifications != null && gNotifications.size() > 0) {
                for(GNotification gNotification: gNotifications) {
                    gNotification.setRStatus(request.getRStatus());
                    gNotification.setComments(request.getComments());
                    gNotificationDao.createOrUpdateGNotification(gNotification);
                    response.setSuccess(true);
                    //Terminate running thread
                    Future<SendNotificationResponseDTO> notificationFuture = futures.get(String.valueOf(gNotification.getGNotificationPk()));
                    if(notificationFuture != null) {
                        notificationFuture.cancel(true);
                        futures.remove(String.valueOf(gNotification.getGNotificationPk()));
                    }
                }
            }
        }
        return response;
    }
    
    public void sendEmail(String emailSubject, String emailBody, String toEmail, String businessUnit) throws Exception {
        try {
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(businessUnit, "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if(agentInfo != null && agentInfo.getAgentOptions() != null
                    && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(emailOptions, toEmail, emailOptions.smtpUserName, emailOptions.smtpUserName, emailSubject,
                    emailBody, "", dateUtils.getCurrentUTCDate(), true, false, true);
            // Pass oAuthTokenService so EmailSendingService can acquire OAuth tokens.
            // NotificationService is Spring-managed so @Autowired oAuthTokenService
            // is available here — we hand it down to EmailSendingService which is
            // created via `new` and cannot use @Autowired itself.
            EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService, notificationTemplateService, emailMsgWebDAO, oAuthTokenService);
            ExecutorService executor = executorService.getInstance();
            executor.submit(emailSendingService);
        } catch (Exception e) {
            throw e;
        }
    }
    
    public SendNotificationResponseDTO sendNotification( SendNotificationRequestDTO request ) throws SQLException, Exception {
        SendNotificationResponseDTO response = new SendNotificationResponseDTO();
        AcIds loginIdObj = businessUnitDao.getAcIds(request.getRecipientTo());
        String email = loginIdObj.getEmail();
        String phoneNumber = loginIdObj.getPhone();
        switch(request.getNotificationType()) {
            case "E":
                if(!StringHelper.isNullorEmpty(email)) {
                    try {
                        String smtpHost = PropertyUtil.getSystemPropertiesValue("SMTP_HOST");
                        String smtpPort = PropertyUtil.getSystemPropertiesValue("SMTP_PORT");
                        String smtpUserName = PropertyUtil.getSystemPropertiesValue("SMTP_USERNAME");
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
                        sendEmail(session, smtpUserName, smtpUserName, email, "TIPQA Alert", request.getMessageText(), dateUtils.getCurrentUTCDate());
                        response.setSuccess(true);
                    } catch (Exception e) {
                        logger.error("Email not sent", e);
                    }
                } else {
                    response.setMessage("Email not on file");
                    response.setSuccess(false);
                    response.setRetryAgain(false);
                }
                break;
            case "T":
                if(!StringHelper.isNullorEmpty(phoneNumber)) {
                    SMPPSession session = new SMPPSession();
                    try{
                        String smppHost = PropertyUtil.getSystemPropertiesValue("SMPP_HOST");
                        String smppPort = PropertyUtil.getSystemPropertiesValue("SMPP_PORT");
                        String smppUserName = PropertyUtil.getSystemPropertiesValue("SMPP_USERNAME");
                        String smppPassword = PropertyUtil.getSystemPropertiesValue("SMPP_PASSWORD");
                        session.connectAndBind(smppHost, Integer.parseInt(smppPort), new BindParameter(BindType.BIND_TX, smppUserName, smppPassword, "cp", TypeOfNumber.UNKNOWN, NumberingPlanIndicator.UNKNOWN, null));
                        try {
                        session.submitShortMessage("CMT",
                            TypeOfNumber.INTERNATIONAL, NumberingPlanIndicator.UNKNOWN, "1616",
                            TypeOfNumber.INTERNATIONAL, NumberingPlanIndicator.UNKNOWN, phoneNumber,
                            new ESMClass(), (byte)0, (byte)1,  TIME_FORMATTER.format(dateUtils.getCurrentUTCDate()), null,
                            new RegisteredDelivery(SMSCDeliveryReceipt.DEFAULT), (byte)0, new GeneralDataCoding(Alphabet.ALPHA_DEFAULT, MessageClass.CLASS1, false), (byte)0,
                            request.getMessageText().getBytes());
                            response.setSuccess(true);
                        } catch( PDUException e ) {
                            logger.error("Invalid PDU parameter", e);
                        } catch( ResponseTimeoutException e ) {
                            logger.error("Response timeout", e);
                        } catch (InvalidResponseException e ) {
                            logger.error("Receive invalid response", e);
                        } catch( NegativeResponseException e ) {
                            logger.error("Receive negative response, e");
                        } catch( IOException e ) {
                            logger.error("IO error occured", e);
                        }
                        } catch(IOException e) {
                            logger.error("Failed connect and bind to host", e);
                        }
                } else {
                    response.setMessage("Phone number not on file");
                    response.setSuccess(false);
                    response.setRetryAgain(false);
                }
                break;
            default:
                break;
        }
        
        Date timeNow = dateUtils.getCurrentUTCDate();
        GNotification gNotificationRecord = gNotificationDao.getSavedNotificationRecord(request.getGNotificationPk());
        //If success, then  deactivate the record in G_NOTIFICATION
        //Else, reschedule the nofication again and increment the RETRIED_COUNT in G_NOTIFICATION
        if( response.isSuccess() ) {
            gNotificationRecord.setSentDatetime(timeNow);
            gNotificationRecord.setRStatus("I");
            gNotificationDao.createOrUpdateGNotification(gNotificationRecord);
            if(futures.containsKey(String.valueOf(gNotificationRecord.getGNotificationPk()))) {
                futures.remove(String.valueOf(gNotificationRecord.getGNotificationPk()));
            }
        } else {
            if(response.isRetryAgain() && gNotificationRecord.getRetriedCount() < RETRY_LIMIT) {
                //Retry is needed if there is any connection error with SMTP/SMPP server
                gNotificationRecord.setRetriedCount(gNotificationRecord.getRetriedCount() + 1);
                Date delayedTime = new Date(timeNow.getTime() + (1 * 60000));   //Retry after one minute
                gNotificationRecord.setScheduledDatetime(delayedTime);
                gNotificationDao.createOrUpdateGNotification(gNotificationRecord);
                //Schedule another thread to be executed after one minute
                this.scheduleNotificationThread(request, delayedTime);   
            } else {    
                //Do not need to retry if SMTP/SMPP configuration not found or Email/phone not found
                gNotificationRecord.setRStatus("A");
                gNotificationRecord.setComments(response.getMessage());
                gNotificationDao.createOrUpdateGNotification(gNotificationRecord);
            }
        }
        return response;
    }
    
    private void sendEmail(Session session, String fromEmail, String userName, String toEmail, String subject, String body, Date sentDate){
//        msg.addHeader("Content-Transfer-Encoding", "8bit");
        SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(null, toEmail, fromEmail, userName, subject, body, null, sentDate, false, 
                false, true);
        EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, session, notificationService, notificationTemplateService, emailMsgWebDAO);
        ExecutorService executor = executorService.getInstance();
        executor.submit(emailSendingService);
    }

    public static Session createEmailSession(String smtpHost, String smtpPort, String smtpUserName, String smtpPassword) {
        return createEmailSession(smtpHost, smtpPort, smtpUserName, smtpPassword, true, true);
    }
    public static Session createEmailSession(String smtpHost, String smtpPort, String smtpUserName, String smtpPassword, boolean userAuth, boolean useTls) {

        Properties props = new Properties();
        props.put("mail.smtp.host", smtpHost); //SMTP Host
        props.put("mail.smtp.port", smtpPort); //SMTP Port
        props.put("mail.smtp.auth", userAuth);
        props.put("mail.smtp.starttls.enable", useTls);

        LogOutputStream logOutputStream = new LogOutputStream() {
            @Override
            protected void processLine(String line, int level) {
                logger.debug(line);
            }
        };

        Authenticator auth = new Authenticator() {
            //override the getPasswordAuthentication method
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(smtpUserName, smtpPassword);
            }
        };
        Session session = Session.getInstance(props, userAuth ? auth : null);
        session.setDebug(true);
        session.setDebugOut(new PrintStream(logOutputStream));

        return session;
    }
    
    public static String testSmtpConnection(String smtpHost, String smtpPort, String smtpUserName, String smtpPassword) {
        return testSmtpConnection(smtpHost, smtpPort, smtpUserName, smtpPassword, true, true);
    }
    
    public static String testSmtpConnection(String smtpHost, String smtpPort, String smtpUserName, String smtpPassword, boolean userAuth, boolean useTls) {
        Session session = createEmailSession(smtpHost, smtpPort, smtpUserName, smtpPassword, userAuth, useTls);
        String statusMessage = "CONNECTION_SUCCESS";
        try {
            Transport transport = session.getTransport("smtp");
            transport.connect(smtpHost, Integer.parseInt(smtpPort), smtpUserName, smtpPassword);
            transport.close();
        } catch (AuthenticationFailedException e) {
            if (userAuth) {
                statusMessage = "PLEASE_ENTER_A_VALID_USERNAME_PASSWORD_COMBINATION";
            }
            logger.error("SMTP Authentication failed: {}", e.getMessage());
        } catch (MessagingException ex) {
            statusMessage = ex.getMessage();
            logger.error("SMTP Connection failed: {}", ex.getMessage());
        }
        return statusMessage;
    }
    
    /**
     * Creates a Jakarta Mail Session configured for OAuth XOAUTH2 SASL authentication.
     *
     * Spring Framework lesson — why this is static:
     *   The existing createEmailSession() is static so it can be called from
     *   EmailSendingService constructors where no Spring-managed instance is available
     *   (EmailSendingService is created via `new`, not by Spring).
     *   We follow the same pattern here for consistency.
     *
     * Key SMTP properties for OAuth/XOAUTH2:
     *   mail.smtp.sasl.enable=true       — enables SASL authentication mechanism
     *   mail.smtp.sasl.mechanisms=XOAUTH2 — tells Jakarta Mail to use XOAUTH2
     *   auth.login.disable / auth.plain.disable — prevents fallback to weaker auth
     *
     * @param smtpHost    e.g. "smtp.office365.com"
     * @param smtpPort    e.g. "587"
     * @param smtpUserName the mailbox email address (also the SMTP username)
     * @param accessToken  raw Bearer token from Azure AD
     * @return configured Jakarta Mail Session
     */
    public static Session createOAuthEmailSession(String smtpHost, String smtpPort,
                                                   String smtpUserName, String accessToken) {
        Properties props = new Properties();
        props.put("mail.smtp.host", smtpHost);
        props.put("mail.smtp.port", smtpPort);
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        props.put("mail.smtp.sasl.enable", "true");
        props.put("mail.smtp.sasl.mechanisms", "XOAUTH2");
        props.put("mail.smtp.auth.login.disable", "true");
        props.put("mail.smtp.auth.plain.disable", "true");

        /*
         * The Authenticator provides credentials when Jakarta Mail connects.
         * For XOAUTH2, the "password" it provides is the raw Bearer access token.
         * Jakarta Mail's XOAUTH2 SASL provider internally builds the
         * base64("user=<email>\001auth=Bearer <token>\001\001") string.
         */
        Authenticator auth = new Authenticator() {
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(smtpUserName, accessToken);
            }
        };

        LogOutputStream logOutputStream = new LogOutputStream() {
            @Override
            protected void processLine(String line, int level) {
                logger.debug(line);
            }
        };

        Session session = Session.getInstance(props, auth);
        session.setDebug(true);
        session.setDebugOut(new PrintStream(logOutputStream));
        return session;
    }

    /**
     * Tests an OAuth SMTP connection end-to-end:
     *   1. Acquires a token from Azure AD using the credentials in the request
     *   2. Opens a real SMTP Transport connection to verify the token works
     *
     * Spring Framework lesson — why this is an INSTANCE method (not static):
     *   It needs oAuthTokenService which is an @Autowired Spring bean.
     *   Static methods cannot access instance fields, so static methods cannot
     *   use @Autowired dependencies. This is a fundamental Spring rule:
     *   Spring injects into instances, not into static contexts.
     *
     * @param request contains oauthClientId, oauthClientSecret (plain text),
     *                oauthTenantId, oauthProvider, smtpServer, smtpPort, smtpUsername
     * @return "CONNECTION_SUCCESS" or a descriptive error string
     */
    public String testOAuthSmtpConnection(com.tiptech.tipqaservices.dto.SmtpConnectionTestRequestDTO request) {
        logger.warn("[testOAuthSmtpConnection] ENTER — smtpServer={} port={} smtpUsername={} provider={} clientId={} tenantId={} secretLen={}",
                request.getSmtpServer(), request.getSmtpPort(), request.getSmtpUsername(),
                request.getOauthProvider(), request.getOauthClientId(), request.getOauthTenantId(),
                request.getOauthClientSecret() != null ? request.getOauthClientSecret().length() : 0);
        try {
            // Build a TEmailOptions from the request so OAuthTokenService can use it
            com.tiptech.tipqadatamodel.domain.TEmailOptions emailOptions =
                    new com.tiptech.tipqadatamodel.domain.TEmailOptions();
            emailOptions.smtpServer       = request.getSmtpServer();
            emailOptions.smtpPort         = request.getSmtpPort();
            emailOptions.smtpUserName     = request.getSmtpUsername();
            emailOptions.oauthProvider    = request.getOauthProvider();
            emailOptions.oauthClientId    = request.getOauthClientId();
            emailOptions.oauthTenantId    = request.getOauthTenantId();
            // AES-encrypt the plain-text secret so fetchMicrosoft365Token can AES-decrypt it,
            // matching how it is now stored in DB (AES-encrypted, all ASCII — no charset issues).
            emailOptions.oauthClientSecret = new AESUtil().encrypt("passphrase", request.getOauthClientSecret());
            logger.warn("[testOAuthSmtpConnection] TEmailOptions built — secret AES-encrypted, encryptedLen={}",
                    emailOptions.oauthClientSecret != null ? emailOptions.oauthClientSecret.length() : 0);

            // Always fetch a fresh token — never use a cached one.
            //
            // Why: getMicrosoft365Token() shares a cache with the background cron
            // email agent. A two-step "evict then get" approach has a race window
            // where the cron agent can re-populate the cache with valid credentials
            // between the eviction and the cache lookup. The test would then return
            // the agent's freshly-cached valid token even when the user provided an
            // invalid client secret — producing a false "Connection Success".
            //
            // fetchTokenForTest() contacts Azure AD directly on every call and never
            // reads from or writes to the shared cache, eliminating the race entirely.
            logger.warn("[testOAuthSmtpConnection] STEP 1 — calling fetchTokenForTest (cache bypassed) for clientId={} tenantId={}",
                    emailOptions.oauthClientId, emailOptions.oauthTenantId);
            String accessToken = oAuthTokenService.fetchTokenForTest(emailOptions);
            logger.warn("[testOAuthSmtpConnection] STEP 1 DONE — fresh token acquired (len={})", accessToken.length());

            // Step 2: open a real SMTP Transport connection with the token
            logger.warn("[testOAuthSmtpConnection] STEP 2 — creating OAuth SMTP session and connecting to {}:{}",
                    request.getSmtpServer(), request.getSmtpPort());
            Session session = createOAuthEmailSession(
                    request.getSmtpServer(),
                    Long.toString(request.getSmtpPort()),
                    request.getSmtpUsername(),
                    accessToken
            );
            Transport transport = session.getTransport("smtp");
            transport.connect(
                    request.getSmtpServer(),
                    request.getSmtpPort().intValue(),
                    request.getSmtpUsername(),
                    accessToken
            );
            transport.close();
            logger.warn("[testOAuthSmtpConnection] STEP 2 DONE — SMTP transport connected and closed successfully");
            logger.warn("[testOAuthSmtpConnection] EXIT — result=CONNECTION_SUCCESS");
            return "CONNECTION_SUCCESS";

        } catch (AuthenticationFailedException e) {
            logger.error("[testOAuthSmtpConnection] FAILED — SMTP AuthenticationFailedException: {}", e.getMessage());
            return "OAUTH_AUTHENTICATION_FAILED";
        } catch (java.io.IOException e) {
            logger.error("[testOAuthSmtpConnection] FAILED — IOException (Azure AD token request): {}", e.getMessage());
            return e.getMessage();
        } catch (MessagingException e) {
            logger.error("[testOAuthSmtpConnection] FAILED — MessagingException (SMTP connect): {}", e.getMessage());
            return e.getMessage();
        } catch (Exception e) {
            logger.error("[testOAuthSmtpConnection] FAILED — Unexpected {}: {}", e.getClass().getSimpleName(), e.getMessage());
            return e.getMessage();
        }
    }

    /**
     * @param session jakarta.mail.Session, if null will load the default configuration
     * @param fromEmail alias for from email
     * @param userName SMTP user name
     * @param toEmail the email recipients email address
     * @param ccEmail the email CC recipients email address
     * @param subject email subject
     * @param htmlBody the content of the email
     * @param sentDate date of sending email
     * @throws Exception when error occurred
     */

    public static String getUpdatedFromEmail(String fromEmail) {
        EmailValidator emailValidator = EmailValidator.getInstance();
        if(!emailValidator.isValid(fromEmail)) {
            fromEmail = defaultFrom;
        }
        return fromEmail;
    }
   
    public void reinitializeNotifications() throws SQLException, Exception {
        Date timeNow = dateUtils.getCurrentUTCDate();
        List<GNotification> gNotifications = gNotificationDao.getSavedNotificationRecord(timeNow);
        if(gNotifications != null && gNotifications.size() > 0) {
            for(GNotification gNotification : gNotifications) {
                if(futures.containsKey(gNotification.getGNotificationPk())) {
                    continue;
                }
                SendNotificationRequestDTO sendNotificationRequestDTO = new SendNotificationRequestDTO();
                BeanUtils.copyProperties(gNotification, sendNotificationRequestDTO);
                this.scheduleNotificationThread(sendNotificationRequestDTO, gNotification.getScheduledDatetime());
            }
        }
        
        List<GNotification> scheduledFailedGNotifications = gNotificationDao.getScheduleFailedNotificationRecord(timeNow);
        for(GNotification gNotification: scheduledFailedGNotifications) {
            gNotification.setRStatus("I");
            gNotification.setComments("Failed to send notification. Updated by system.");
            gNotificationDao.createOrUpdateGNotification(gNotification);
        }
    }
    
    @PostConstruct
    public void initNotifications() throws SQLException, Exception {
        logger.debug("Database Connection Properties: " + connectionStats.getConnectionStats());
        this.reinitializeNotifications();
    }
}
