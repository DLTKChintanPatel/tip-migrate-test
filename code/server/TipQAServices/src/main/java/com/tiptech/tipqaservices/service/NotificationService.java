// LINT_TAG 57C555F54201190365830A5C4D5824571C1432A77F04B4B7BDB26E135E23EC2E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GNotificationDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GNotification;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationResponseDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.activation.DataHandler;
import javax.activation.DataSource;
import javax.annotation.PostConstruct;
import javax.mail.AuthenticationFailedException;
import javax.mail.Authenticator;
import javax.mail.BodyPart;
import javax.mail.Message;
import javax.mail.MessagingException;
import javax.mail.Multipart;
import javax.mail.PasswordAuthentication;
import javax.mail.SendFailedException;
import javax.mail.Session;
import javax.mail.Transport;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeBodyPart;
import javax.mail.internet.MimeMessage;
import javax.mail.internet.MimeMultipart;
import org.apache.commons.lang.exception.ExceptionUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.tuple.Pair;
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
    private ConnectionStats connectionStats;
    
    public final long RETRY_LIMIT = 3;
    
    Map<String , Future<SendNotificationResponseDTO>> futures = new HashMap<>();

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
        Date timeNow = dateUtils.getCurrentDBDate();
        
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
                        sendEmail(session, smtpUserName, smtpUserName, email, "TIPQA Alert", request.getMessageText(), dateUtils.getCurrentDBDate());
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
                            new ESMClass(), (byte)0, (byte)1,  TIME_FORMATTER.format(new Date()), null,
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
        
        Date timeNow = dateUtils.getCurrentDBDate();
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
    
    public SendNotificationResponseDTO sendEmailNotification(SendNotificationRequestDTO request) {
        SendNotificationResponseDTO response = new SendNotificationResponseDTO();
        AcIds loginIdObj = businessUnitDao.getAcIds(request.getRecipientTo());
        String email = loginIdObj.getEmail();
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
                sendEmail(session, smtpUserName, smtpUserName, email, "TIPQA Alert", request.getMessageText(), dateUtils.getCurrentDBDate());
                response.setSuccess(true);
            } catch (Exception e) {
                logger.error("Email not sent", e);
            }
        } else {
            response.setMessage("Email not on file");
        }
        return response;
    }
    
    private static void sendEmail(Session session, String fromEmail, String userName, String toEmail, String subject, String body, Date sentDate){
        try {
            MimeMessage msg = new MimeMessage(session);
            msg.addHeader("format", "flowed");
            msg.addHeader("Content-Transfer-Encoding", "8bit");
            if (StringUtils.isBlank(fromEmail)) {
                fromEmail = defaultFrom;
            }
            msg.setFrom(new InternetAddress(fromEmail, userName));
            msg.setSubject(subject, "UTF-8");
            msg.setText(body);
            msg.setSentDate(sentDate);
            msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmail, false));
            Transport.send(msg);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    public static void sendMultiPart(Session session, String fromEmail, String fromUser, String toEmail, String toUser, String subject, String body, Date sentDate, DataSource source, String fileName) throws Exception {
        MimeMessage msg = new MimeMessage(session);
        if (StringUtils.isBlank(fromEmail)) {
            fromEmail = defaultFrom;
        }
        msg.setFrom(new InternetAddress(fromEmail, fromUser));
        msg.setSubject(subject, "UTF-8");
        msg.setSentDate(sentDate);
        InternetAddress[] addresses = InternetAddress.parse(toEmail, false);
        if (addresses.length == 1) {
            addresses[0].setPersonal(toUser);
        }
        msg.setRecipients(Message.RecipientType.TO, addresses);
        
        BodyPart messageBodyPart1 = new MimeBodyPart();
        messageBodyPart1.setContent(body, "text/html");
        
        MimeBodyPart messageBodyPart2 = new MimeBodyPart();
        messageBodyPart2.setDataHandler(new DataHandler(source));
        messageBodyPart2.setFileName(fileName);
        
        Multipart multipart = new MimeMultipart();
        multipart.addBodyPart(messageBodyPart1);
        multipart.addBodyPart(messageBodyPart2);

        msg.setContent(multipart);
        
        msg.saveChanges();
        
        Transport.send(msg);
    }
    
    public static void sendMultiPart(Session session, String fromEmail, String fromUser, String toEmail, String toUser, String subject, String body, Date sentDate, List<Pair<DataSource, String>> attachments) throws Exception {
        MimeMessage msg = new MimeMessage(session);
        if (StringUtils.isBlank(fromEmail)) {
            fromEmail = defaultFrom;
        }
        msg.setFrom(new InternetAddress(fromEmail, fromUser));
        msg.setSubject(subject, "UTF-8");
        msg.setSentDate(sentDate);
        InternetAddress[] addresses = InternetAddress.parse(toEmail, false);
        if (addresses.length == 1) {
            addresses[0].setPersonal(toUser);
        }
        msg.setRecipients(Message.RecipientType.TO, addresses);
        
        BodyPart messageBodyPart1 = new MimeBodyPart();
        messageBodyPart1.setContent(body, "text/html");

        Multipart multipart = new MimeMultipart();
        multipart.addBodyPart(messageBodyPart1);
        
        for(Pair<DataSource, String> attachment : attachments) {
            MimeBodyPart messageBodyPart2 = new MimeBodyPart();
            messageBodyPart2.setDataHandler(new DataHandler(attachment.getLeft()));
            messageBodyPart2.setFileName(attachment.getRight());
            multipart.addBodyPart(messageBodyPart2);
        }

        msg.setContent(multipart);
        
        msg.saveChanges();
        
        Transport.send(msg);
    }
    
    /**
     * @return javax Email session
     */
    public static Session getDefaultEmailSession() {
        return createEmailSession(PropertyUtil.getSystemPropertiesValue("SMTP_HOST"),
                PropertyUtil.getSystemPropertiesValue("SMTP_PORT"),
                PropertyUtil.getSystemPropertiesValue("SMTP_USERNAME"),
                PropertyUtil.getSystemPropertiesValue("SMTP_PASSWORD"));
    }
    
    public static Session createEmailSession(String smtpHost, String smtpPort, String smtpUserName, String smtpPassword) {
        return createEmailSession(smtpHost, smtpPort, smtpUserName, smtpPassword, true, true);
    }
    public static Session createEmailSession(String smtpHost, String smtpPort, String smtpUserName, String smtpPassword, boolean userAuth, boolean useTls) {
       Properties props = new Properties();
        // need to test first
        props.put("mail.smtp.auth", userAuth);
        props.put("mail.smtp.starttls.enable", useTls);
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
            statusMessage = "PLEASE_ENTER_A_VALID_USERNAME_PASSWORD_COMBINATION";
        } catch (MessagingException ex) {
            statusMessage = ex.toString();
        }
        return statusMessage;
    }
    
    /** 
     * @param session javax.mail.Session, if null will load the default configuration
     * @param fromEmail alias for from email
     * @param userName SMTP user name
     * @param toEmail the email recipients email address
     * @param subject email subject
     * @param htmlBody the content of the email
     * @param sentDate date of sending email
     * @throws Exception when error occurred
     */
    public static void sendHTMLEmail(Session session, String fromEmail, String userName, String toEmail, String subject, String htmlBody, Date sentDate) throws Exception {
        try {
            if(session == null) {
                session = getDefaultEmailSession();
            }
            MimeMessage msg = new MimeMessage(session);
            msg.addHeader("format", "flowed");
//            msg.addHeader("Content-Transfer-Encoding", "8bit");
            if (StringUtils.isBlank(fromEmail)) {
                fromEmail = defaultFrom;
            }
            msg.setFrom(new InternetAddress(fromEmail));
            msg.setSubject(subject, "UTF-8");
            msg.setContent(
                  htmlBody,
                 "text/html");
            msg.setSentDate(sentDate);
            msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmail, false));
            Transport.send(msg);
        } catch (SendFailedException ex) {
            ex.printStackTrace();
            if( ex.getClass() == SendFailedException.class && ex.getInvalidAddresses() != null && ex.getInvalidAddresses().length > 0) {
                if(ExceptionUtils.getRootCauseMessage(ex) != null && ExceptionUtils.getRootCauseMessage(ex).indexOf("Spamhaus") != -1){
                    throw new Exception (ExceptionUtils.getRootCauseMessage(ex));
                }else{
                    throw new Exception("INVALID_EMAIL_ADDRESS");
                }               
            }
            throw ex;
        }
    }
    
    public static void sendHTMLEmail(Session session, String fromEmail, String userName, String toEmail, String ccEmail, String subject, String htmlBody, Date sentDate) throws Exception {
        try {
            if(session == null) {
                session = getDefaultEmailSession();
            }
            session.getProperties().put("mail.smtp.starttls.enable", "true");
            MimeMessage msg = new MimeMessage(session);
            msg.addHeader("format", "flowed");
//            msg.addHeader("Content-Transfer-Encoding", "8bit");
            if (StringUtils.isBlank(fromEmail)) {
                fromEmail = defaultFrom;
            }
            msg.setFrom(new InternetAddress(fromEmail));
            msg.setSubject(subject, "UTF-8");
            msg.setContent(
                  htmlBody,
                 "text/html");
            msg.setSentDate(sentDate);
            msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmail, false));
            if (StringUtils.isNotBlank(ccEmail)) {
                msg.setRecipients(Message.RecipientType.CC, InternetAddress.parse(ccEmail, false));
            }
            Transport.send(msg);
        } catch (SendFailedException ex) {
            ex.printStackTrace();
            if( ex.getClass() == SendFailedException.class && ex.getInvalidAddresses() != null && ex.getInvalidAddresses().length > 0) {
                if(ExceptionUtils.getRootCauseMessage(ex) != null && ExceptionUtils.getRootCauseMessage(ex).indexOf("Spamhaus") != -1){
                    throw new Exception (ExceptionUtils.getRootCauseMessage(ex));
                }else{
                    throw new Exception("INVALID_EMAIL_ADDRESS");
                }               
            }
            throw ex;
        }
    }
    
    public void reinitializeNotifications() throws SQLException, Exception {
        Date timeNow = dateUtils.getCurrentDBDate();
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
