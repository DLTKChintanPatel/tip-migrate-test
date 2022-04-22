// LINT_TAG A795E99BB2ED942BB994111CE7ACE7DC7685DEEFB8A9682139EA7CBC06AE8E13
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class ServerLogSendEmailDTO extends BaseRequestDTO {

    private String module;
    private List<String> moduleList;
    private String loggingLevel;
    private String requestType;
    private Integer logDuration;

    private String logMsg;
    private long msgId;
    private String recipientCode;
    private String recipientType;
    private String recipntEmailAddr;
    private String messageText;
    private String comments;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date enteredDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date sentDate;
    private String messageText2;
    private String reportType;
    private String primaryLogins;
    private String ccLogins;
    private String ccEmailAddr;
    private long messageMtsn;
    private String recipntEmailAddr2;
    private String ccEmailAddr2;
    private Long documentSn;
    private long gEmailMsgWebPk;
    private String siteCode;
    private String content;
    private String subject;
    private String fromEmail;
    private long attachmentGrp;
    private String attchementModuleType;

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getLoggingLevel() {
        return loggingLevel;
    }

    public void setLoggingLevel(String loggingLevel) {
        this.loggingLevel = loggingLevel;
    }

    public String getRequestType() {
        return requestType;
    }

    public void setRequestType(String requestType) {
        this.requestType = requestType;
    }

    public List<String> getModuleList() {
        return moduleList;
    }

    public void setModuleList(List<String> moduleList) {
        this.moduleList = moduleList;
    }

    public Integer getLogDuration() {
        return logDuration;
    }

    public void setLogDuration(Integer logDuration) {
        this.logDuration = logDuration;
    }


    public String getLogMsg() {
        return logMsg;
    }

    public void setLogMsg(String logMsg) {
        this.logMsg = logMsg;
    }

    public long getMsgId() {
        return msgId;
    }

    public void setMsgId(long msgId) {
        this.msgId = msgId;
    }

    public String getRecipientCode() {
        return recipientCode;
    }

    public void setRecipientCode(String recipientCode) {
        this.recipientCode = recipientCode;
    }

    public String getRecipientType() {
        return recipientType;
    }

    public void setRecipientType(String recipientType) {
        this.recipientType = recipientType;
    }

    public String getRecipntEmailAddr() {
        return recipntEmailAddr;
    }

    public void setRecipntEmailAddr(String recipntEmailAddr) {
        this.recipntEmailAddr = recipntEmailAddr;
    }

    public String getMessageText() {
        return messageText;
    }

    public void setMessageText(String messageText) {
        this.messageText = messageText;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public Date getEnteredDate() {
        return enteredDate;
    }

    public void setEnteredDate(Date enteredDate) {
        this.enteredDate = enteredDate;
    }

    public Date getSentDate() {
        return sentDate;
    }

    public void setSentDate(Date sentDate) {
        this.sentDate = sentDate;
    }

    public String getMessageText2() {
        return messageText2;
    }

    public void setMessageText2(String messageText2) {
        this.messageText2 = messageText2;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public String getPrimaryLogins() {
        return primaryLogins;
    }

    public void setPrimaryLogins(String primaryLogins) {
        this.primaryLogins = primaryLogins;
    }

    public String getCcLogins() {
        return ccLogins;
    }

    public void setCcLogins(String ccLogins) {
        this.ccLogins = ccLogins;
    }

    public String getCcEmailAddr() {
        return ccEmailAddr;
    }

    public void setCcEmailAddr(String ccEmailAddr) {
        this.ccEmailAddr = ccEmailAddr;
    }

    public long getMessageMtsn() {
        return messageMtsn;
    }

    public void setMessageMtsn(long messageMtsn) {
        this.messageMtsn = messageMtsn;
    }

    public String getRecipntEmailAddr2() {
        return recipntEmailAddr2;
    }

    public void setRecipntEmailAddr2(String recipntEmailAddr2) {
        this.recipntEmailAddr2 = recipntEmailAddr2;
    }

    public String getCcEmailAddr2() {
        return ccEmailAddr2;
    }

    public void setCcEmailAddr2(String ccEmailAddr2) {
        this.ccEmailAddr2 = ccEmailAddr2;
    }

    public Long getDocumentSn() {
        return documentSn;
    }

    public void setDocumentSn(Long documentSn) {
        this.documentSn = documentSn;
    }

    public long getgEmailMsgWebPk() {
        return gEmailMsgWebPk;
    }

    public void setgEmailMsgWebPk(long gEmailMsgWebPk) {
        this.gEmailMsgWebPk = gEmailMsgWebPk;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getFromEmail() {
        return fromEmail;
    }

    public void setFromEmail(String fromEmail) {
        this.fromEmail = fromEmail;
    }

    public void setBothMessageText(String text) {
        if(text != null && !text.isEmpty()) {
            if(text.length() > 255) {
                this.setMessageText(text.substring(0, 255));
                if(text.length() > 510) {
                    this.setMessageText2(text.substring(255, 509));
                } else {
                    this.setMessageText2(text.substring(255, text.length() - 1));
                }
            } else {
                this.setMessageText(text);
            }
        }
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getAttchementModuleType() {
        return attchementModuleType;
    }

    public void setAttchementModuleType(String attchementModuleType) {
        this.attchementModuleType = attchementModuleType;
    }
}
