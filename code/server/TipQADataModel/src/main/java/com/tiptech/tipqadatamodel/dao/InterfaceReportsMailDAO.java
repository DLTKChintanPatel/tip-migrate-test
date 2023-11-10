// LINT_TAG 7D58355B30C95BED44FE75158583E5FFDB2FC81F81B3308A33E16205C463E797
package com.tiptech.tipqadatamodel.dao;

import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JRExporterParameter;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.export.JRPdfExporter;

import jakarta.mail.Authenticator;
import jakarta.mail.PasswordAuthentication;
import jakarta.mail.Session;
import java.io.ByteArrayOutputStream;
import java.util.Properties;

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

    public static byte[] exportReportToByteArray(JasperPrint jasperPrint) throws JRException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        JRPdfExporter exporter = new JRPdfExporter();

        exporter.setParameter(JRExporterParameter.JASPER_PRINT, jasperPrint);
        exporter.setParameter(JRExporterParameter.OUTPUT_STREAM, baos);

        exporter.exportReport();

        return baos.toByteArray();
    }
    
    public static String getDefaultFrom() {
        return defaultFrom;
    }
}
