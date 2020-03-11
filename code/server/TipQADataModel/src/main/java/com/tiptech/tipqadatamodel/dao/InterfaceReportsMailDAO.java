// LINT_TAG 187211B83B51F22B60DFE2D3E9E0DE87FAD88B8D8D5285F69180AECDB2164AC7
package com.tiptech.tipqadatamodel.dao;

import java.io.ByteArrayOutputStream;
import java.io.UnsupportedEncodingException;
import java.util.Date;
import java.util.List;
import javax.mail.Session;
import java.util.Properties;
import javax.activation.DataHandler;
import javax.mail.Authenticator;
import javax.mail.Message;
import javax.mail.MessagingException;
import javax.mail.Multipart;
import javax.mail.PasswordAuthentication;
import javax.mail.SendFailedException;
import javax.mail.Transport;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeBodyPart;
import javax.mail.internet.MimeMessage;
import javax.mail.internet.MimeMultipart;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JRExporterParameter;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.export.JRPdfExporter;

public class InterfaceReportsMailDAO {

    public static boolean sendMail(JasperPrint attachment, List<String> emailRecipients, Date currentDate) throws MessagingException, UnsupportedEncodingException, JRException {
        String smtpHost = "smtp.office365.com"; // TODO: should be set from Email Crons options
        String smtpPort = "587";
        final String smtpUserName = "triumph@tiptech.com";
        final String smtpPassword = "Tiptech123&";
        Properties props = new Properties();
        props.put("mail.smtp.auth", true);
        props.put("mail.smtp.starttls.enable", true);
        props.put("mail.smtp.host", smtpHost); //SMTP Host
        props.put("mail.smtp.port", smtpPort); //SMTP Port

        //create Authenticator object to pass in Session.getInstance argument
        Authenticator auth = new Authenticator() {
            //override the getPasswordAuthentication method
            @Override
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(smtpUserName, smtpPassword);
            }
        };
            
        byte[] bytearray = exportReportToByteArray(attachment);
        // Create a multipar message
        Multipart multipart = new MimeMultipart();
        //Attach File for mail
        MimeBodyPart msgBodyPart = new MimeBodyPart();
        BufferedDataSource bds = new BufferedDataSource(bytearray, "RI Warning Report.pdf");
        msgBodyPart.setDataHandler(new DataHandler(bds));
        msgBodyPart.setFileName(bds.getName());
        multipart.addBodyPart(msgBodyPart);
        
        Session session = Session.getInstance(props, auth);
        for (String recipient : emailRecipients) {
            try {
                MimeMessage msg = new MimeMessage(session);
                msg.addHeader("format", "flowed");
                //        msg.addHeader("Content-Transfer-Encoding", "8bit");
                msg.setFrom(new InternetAddress(smtpUserName, "triumph@tiptech.com"));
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

    private static byte[] exportReportToByteArray(JasperPrint jasperPrint) throws JRException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        JRPdfExporter exporter = new JRPdfExporter();

        exporter.setParameter(JRExporterParameter.JASPER_PRINT, jasperPrint);
        exporter.setParameter(JRExporterParameter.OUTPUT_STREAM, baos);

        exporter.exportReport();

        return baos.toByteArray();
    }
}
