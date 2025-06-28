// LINT_TAG 60725FA1970B43A56727D551683DC4A650079DE1A1D948592D3845ECC58A8D2E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;

import java.util.Date;

public class SendEmailInfoDTO {
    private GEmailMsgWeb emailMsgWeb; 
    private TEmailOptions emailOptions;
    private String errorMsgHeader;
    private String successMessage;
    private Date today;
    private boolean isHtmlCotent;
    private byte[] bytearray;
    private boolean interfaceReportEmail;
    private String title;
    //Fields for sending email without email web message when there is no log intended
    private String toEmail;
    private String fromEmail;
    private String userName;
    private String subject;
    private String body;
    private String ccEmail;
    private boolean sendEmailWithoutEmailLog;
    //If user wants to update a log instead of inserting a new one
    private boolean updateEmailMsg;
    // If user wants to send server log email
    private boolean sendServerLogEmail;


    //Default constructor
    public SendEmailInfoDTO() {

    }


    //Constructor to send email with log insertion
    public SendEmailInfoDTO(GEmailMsgWeb emailMsgWeb, TEmailOptions emailOptions, String errorMsgHeader, String successMessage, Date today, 
                            boolean isHtmlCotent, boolean interfaceReportEmail, boolean sendEmailWithoutEmailLog, boolean updateEmailMsg) {
        this.emailMsgWeb = emailMsgWeb;
        this.emailOptions = emailOptions;
        this.errorMsgHeader = errorMsgHeader;
        this.successMessage = successMessage;
        this.today = today;
        this.isHtmlCotent = isHtmlCotent;
        this.interfaceReportEmail = interfaceReportEmail;
        this.sendEmailWithoutEmailLog = sendEmailWithoutEmailLog;
        this.updateEmailMsg = updateEmailMsg;
    }

    //constructor to send email without log insertion
    public SendEmailInfoDTO(TEmailOptions emailOptions, String toEmail, String fromEmail, String userName, String subject, String body, String ccEmail, 
                            Date today, boolean isHtmlCotent, boolean interfaceReportEmail, boolean sendEmailWithoutEmailLog) {
        this.emailOptions = emailOptions;
        this.today = today;
        this.isHtmlCotent = isHtmlCotent;
        this.interfaceReportEmail = interfaceReportEmail;
        this.toEmail = toEmail;
        this.fromEmail = fromEmail;
        this.userName = userName;
        this.subject = subject;
        this.body = body;
        this.ccEmail = ccEmail;
        this.sendEmailWithoutEmailLog = sendEmailWithoutEmailLog;
    }


    //constructor to send email from interface report with bytearraay
    public SendEmailInfoDTO(TEmailOptions emailOptions, Date today, byte[] bytearray, boolean interfaceReportEmail, String title, String toEmail,
                            String fromEmail, String userName, String subject, String body, boolean sendEmailWithoutEmailLog, String ccEmail) {
        this.emailOptions = emailOptions;
        this.today = today;
        this.bytearray = bytearray;
        this.interfaceReportEmail = interfaceReportEmail;
        this.title = title;
        this.toEmail = toEmail;
        this.fromEmail = fromEmail;
        this.userName = userName;
        this.subject = subject;
        this.body = body;
        this.sendEmailWithoutEmailLog = sendEmailWithoutEmailLog;
        this.ccEmail = ccEmail;
    }

    //Second default constructor with all elements
    public SendEmailInfoDTO(GEmailMsgWeb emailMsgWeb, TEmailOptions emailOptions, String errorMsgHeader, String successMessage, Date today, 
                            boolean isHtmlCotent, byte[] bytearray, boolean interfaceReportEmail, String title, String toEmail,
                            String fromEmail, String userName,  String subject, String body, boolean sendEmailWithoutEmailLog, String ccEmail, boolean updateEmailMsg) {
        this.emailMsgWeb = emailMsgWeb;
        this.emailOptions = emailOptions;
        this.errorMsgHeader = errorMsgHeader;
        this.successMessage = successMessage;
        this.today = today;
        this.isHtmlCotent = isHtmlCotent;
        this.bytearray = bytearray;
        this.interfaceReportEmail = interfaceReportEmail;
        this.title = title;
        this.toEmail = toEmail;
        this.fromEmail = fromEmail;
        this.userName = userName;
        this.subject = subject;
        this.body = body;
        this.sendEmailWithoutEmailLog = sendEmailWithoutEmailLog;
        this.ccEmail = ccEmail;
        this.updateEmailMsg = updateEmailMsg;
    }

    public SendEmailInfoDTO(TEmailOptions emailOptions, Date today, byte[] bytearray, boolean sendServerLogEmail, String title, String toEmail,
                            String fromEmail, String userName, String subject, String body, String ccEmail) {
        this.emailOptions = emailOptions;
        this.today = today;
        this.bytearray = bytearray;
        this.sendServerLogEmail = sendServerLogEmail;
        this.title = title;
        this.toEmail = toEmail;
        this.fromEmail = fromEmail;
        this.userName = userName;
        this.subject = subject;
        this.body = body;
        this.ccEmail = ccEmail;
    }
    

    public GEmailMsgWeb getEmailMsgWeb() {
        return emailMsgWeb;
    }

    public void setEmailMsgWeb(GEmailMsgWeb emailMsgWeb) {
        this.emailMsgWeb = emailMsgWeb;
    }

    public TEmailOptions getEmailOptions() {
        return emailOptions;
    }

    public void setEmailOptions(TEmailOptions emailOptions) {
        this.emailOptions = emailOptions;
    }

    public String getErrorMsgHeader() {
        return errorMsgHeader;
    }

    public void setErrorMsgHeader(String errorMsgHeader) {
        this.errorMsgHeader = errorMsgHeader;
    }

    public String getSuccessMessage() {
        return successMessage;
    }

    public void setSuccessMessage(String successMessage) {
        this.successMessage = successMessage;
    }

    public Date getToday() {
        return today;
    }

    public void setToday(Date today) {
        this.today = today;
    }

    public boolean isHtmlCotent() {
        return isHtmlCotent;
    }

    public void setHtmlCotent(boolean htmlCotent) {
        isHtmlCotent = htmlCotent;
    }

    public byte[] getBytearray() {
        return bytearray;
    }

    public void setBytearray(byte[] bytearray) {
        this.bytearray = bytearray;
    }

    public boolean isInterfaceReportEmail() {
        return interfaceReportEmail;
    }

    public void setInterfaceReportEmail(boolean interfaceReportEmail) {
        this.interfaceReportEmail = interfaceReportEmail;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }



    public String getToEmail() {
        return toEmail;
    }

    public void setToEmail(String toEmail) {
        this.toEmail = toEmail;
    }

    public String getFromEmail() {
        return fromEmail;
    }

    public void setFromEmail(String fromEmail) {
        this.fromEmail = fromEmail;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
    }

    public boolean isSendEmailWithoutEmailLog() {
        return sendEmailWithoutEmailLog;
    }

    public void setSendEmailWithoutEmailLog(boolean sendEmailWithoutEmailLog) {
        this.sendEmailWithoutEmailLog = sendEmailWithoutEmailLog;
    }

    public String getCcEmail() {
        return ccEmail;
    }

    public void setCcEmail(String ccEmail) {
        this.ccEmail = ccEmail;
    }

    public boolean isUpdateEmailMsg() {
        return updateEmailMsg;
    }

    public void setUpdateEmailMsg(boolean updateEmailMsg) {
        this.updateEmailMsg = updateEmailMsg;
    }

    public boolean isSendServerLogEmail() {
        return sendServerLogEmail;
    }

    public void setSendServerLogEmail(boolean sendServerLogEmail) {
        this.sendServerLogEmail = sendServerLogEmail;
    }
}
