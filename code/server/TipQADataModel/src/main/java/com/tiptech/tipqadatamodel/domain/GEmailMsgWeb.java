// LINT_TAG 2F137FB3EF16E157184AAC599C4F2CA941CCCC68F58779559BBC8FA30DD5ED0D
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_EMAIL_MSG_WEB")
public class GEmailMsgWeb extends DomainBase {

    @Column(name = "MSG_ID", nullable = false)
    private long msgId;
    @Column(name = "RECIPIENT_CODE", nullable = false, length = 30)
    private String recipientCode;
    @Column(name = "RECIPIENT_TYPE", nullable = false, length = 1)
    private String recipientType;
    @Column(name = "RECIPNT_EMAIL_ADDR", length = 255)
    private String recipntEmailAddr;
    @Column(name = "MESSAGE_TYPE", length = 20)
    private String messageType;
    @Column(name = "MESSAGE_TEXT", length = 255)
    private String messageText;
    @Column(name = "COMMENTS", length = 50)
    private String comments;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "ENTERED_DATE", length = 8)
    private Date enteredDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "SENT_DATE", length = 8)
    private Date sentDate;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "MESSAGE_TEXT_2", length = 255)
    private String messageText2;
    @Column(name = "REPORT_TYPE", length = 20)
    private String reportType;
    @Column(name = "PRIMARY_LOGINS", length = 255)
    private String primaryLogins;
    @Column(name = "CC_LOGINS", length = 1000)
    private String ccLogins;
    @Column(name = "CC_EMAIL_ADDR", length = 255)
    private String ccEmailAddr;
    @Column(name = "MESSAGE_MTSN", nullable = false)
    private long messageMtsn;
    @Column(name = "RECIPNT_EMAIL_ADDR2", length = 255)
    private String recipntEmailAddr2;
    @Column(name = "CC_EMAIL_ADDR2", length = 255)
    private String ccEmailAddr2;
    @Column(name = "DOCUMENT_SN")
    private Long documentSn;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_EMAIL_MSG_WEB_PK")
    private long gEmailMsgWebPk;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "CONTENT", length = 2147483647)
    private String content;
    @Column(name = "SUBJECT", length = 255)
    private String subject;
    @Column(name = "FROM_EMAIL", length = 100)
    private String fromEmail;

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

    public String getMessageType() {
        return messageType;
    }

    public void setMessageType(String messageType) {
        this.messageType = messageType;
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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
}