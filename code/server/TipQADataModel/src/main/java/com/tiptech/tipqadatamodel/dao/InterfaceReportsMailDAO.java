// LINT_TAG B243A825CF1D8E2F7224E3FA187E10D0F77448A9F329E0D4EFB027BD9572A782
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.EmailAttachmentDTO;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JRExporterParameter;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.export.JRPdfExporter;
import org.apache.commons.validator.EmailValidator;

import javax.activation.DataHandler;
import javax.mail.Authenticator;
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
import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Properties;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

public class InterfaceReportsMailDAO {

    private static final String defaultFrom = "donotreply@tipqa.com";

    public static Session createEmailSession(String smtpHost, String smtpPort, String smtpUserName, String smtpPassword, boolean userAuth, boolean useTls) {

        Properties props = new Properties();
        props.put("mail.smtp.host", smtpHost); //SMTP Host
        props.put("mail.smtp.port", smtpPort); //SMTP Port

        if (userAuth) {
            props.put("mail.smtp.auth", userAuth);
            props.put("mail.smtp.starttls.enable", useTls);
        }

        Authenticator auth = new Authenticator() {
            //override the getPasswordAuthentication method
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(smtpUserName, smtpPassword);
            }
        };
        Session session = Session.getInstance(props, userAuth ? auth : null);

        return session;
    }

    public static boolean sendMail(JasperPrint attachment, List<String> emailRecipients, Date currentDate, TEmailOptions emailOptions, String bodyText, String businessUnit) throws MessagingException, JRException {
        byte[] bytearray = exportReportToByteArray(attachment);
        // Create a multipar message
        Multipart multipart = new MimeMultipart();
        //Attach File for mail
        MimeBodyPart msgBodyPart = new MimeBodyPart();
        BufferedDataSource bds = new BufferedDataSource(bytearray, "RI Warning Report.pdf");
        msgBodyPart.setDataHandler(new DataHandler(bds));
        msgBodyPart.setFileName(bds.getName());
        multipart.addBodyPart(msgBodyPart);

        MimeBodyPart msgBodyText = new MimeBodyPart();
        if(bodyText != null) {
            msgBodyText.setText(bodyText);
        }
        multipart.addBodyPart(msgBodyText);
        Session session = createEmailSession(emailOptions.smtpServer,
                emailOptions.smtpPort == null ? "" : emailOptions.smtpPort.toString(),
                emailOptions.smtpUserName,
                emailOptions.decryptPassword(emailOptions.smtpPwd),
                Boolean.parseBoolean(emailOptions.smtpUserAuth),
                Boolean.parseBoolean(emailOptions.smtpUseTLS));

        for (String recipient : emailRecipients) {
            try {
                MimeMessage msg = new MimeMessage(session);
                msg.addHeader("format", "flowed");
                //        msg.addHeader("Content-Transfer-Encoding", "8bit");
                msg.setFrom(getUpdatedFromEmail(!isNullorEmpty(emailOptions.smtpUserName) ? emailOptions.smtpUserName : defaultFrom));
                msg.setSubject("Supplier Parts Without Planning", "UTF-8");

                // Set the complete message parts
                msg.setContent(multipart);
                msg.setSentDate(currentDate);
                msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(recipient, false));
                Transport.send(msg);
            } catch (SendFailedException ex) {
                if (ex.getClass() == SendFailedException.class) {
                    if (ex.getInvalidAddresses() != null && ex.getInvalidAddresses().length > 0) {
                        System.out.println(ex.getInvalidAddresses()[0].toString());
                    }
                    return false;
                }
            }
        }
        
        return true;
    }

    private static String getUpdatedFromEmail(String fromEmail) {
        EmailValidator emailValidator = EmailValidator.getInstance();
        if(!emailValidator.isValid(fromEmail)) {
            fromEmail = defaultFrom;
        }
        return fromEmail;
    }

    public static boolean sendMail(byte[] bytearray, String title, String emailRecipients, String ccRecipients,
                                   Date currentDate, TEmailOptions emailOptions, String bodyText, String businessUnit,
                                   String subject, String fromEmail) throws Exception {

        EmailAttachmentDTO emailAttachmentDTO = new EmailAttachmentDTO();
        emailAttachmentDTO.setBytearray(bytearray);
        emailAttachmentDTO.setTitle(title);
        List<EmailAttachmentDTO> emailAttachmentList = new ArrayList<>();
        emailAttachmentList.add(emailAttachmentDTO);

        return sendMail(emailAttachmentList, emailRecipients, ccRecipients, currentDate, emailOptions, bodyText,
                businessUnit, subject, fromEmail);
    }

    public static boolean sendMail(List<EmailAttachmentDTO> emailAttachmentList, String emailRecipients, String ccRecipients,
                                   Date currentDate, TEmailOptions emailOptions, String bodyText, String businessUnit,
                                   String subject, String fromEmail) throws Exception {
        //byte[] bytearray = exportReportToByteArray(attachment);
        // Create a multipar message
        Multipart multipart = new MimeMultipart();
        //Attach File for mail
        for (EmailAttachmentDTO emailAttachment : emailAttachmentList) {
            MimeBodyPart msgBodyPart = new MimeBodyPart();
            BufferedDataSource bds = new BufferedDataSource(emailAttachment.getBytearray(), emailAttachment.getTitle());
            msgBodyPart.setDataHandler(new DataHandler(bds));
            msgBodyPart.setFileName(bds.getName());
            multipart.addBodyPart(msgBodyPart);
        }

        if(bodyText != null) {
            MimeBodyPart msgBodyText = new MimeBodyPart();
            msgBodyText.setText(bodyText);
            multipart.addBodyPart(msgBodyText);
        }
        Session session = createEmailSession(emailOptions.smtpServer,
                emailOptions.smtpPort == null ? "" : emailOptions.smtpPort.toString(),
                emailOptions.smtpUserName,
                emailOptions.decryptPassword(emailOptions.smtpPwd),
                Boolean.parseBoolean(emailOptions.smtpUserAuth),
                Boolean.parseBoolean(emailOptions.smtpUseTLS));

        try {
            MimeMessage msg = new MimeMessage(session);
            msg.addHeader("format", "flowed");
            //        msg.addHeader("Content-Transfer-Encoding", "8bit");
            fromEmail = getUpdatedFromEmail(!isNullorEmpty(fromEmail) ? fromEmail : emailOptions.smtpUserName);
            msg.setFrom(new InternetAddress(fromEmail, fromEmail));
            msg.setSubject(subject, "UTF-8");

            // Set the complete message parts
            msg.setContent(multipart);
            msg.setSentDate(currentDate);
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
        } catch (Exception ex) {
            throw ex;
        }


        return true;
    }

    private static byte[] exportReportToByteArray(JasperPrint jasperPrint) throws JRException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        JRPdfExporter exporter = new JRPdfExporter();

        exporter.setParameter(JRExporterParameter.JASPER_PRINT, jasperPrint);
        exporter.setParameter(JRExporterParameter.OUTPUT_STREAM, baos);

        exporter.exportReport();

        return baos.toByteArray();
    }
}
