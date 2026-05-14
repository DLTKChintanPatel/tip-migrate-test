// LINT_TAG 66A3C146F9C022CAB7747F629616202709A252C2CCD7F5B741693198FE8B9D33
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.sql.SQLException;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Paul
 */
@Entity
@Table(name = "CONDITIONAL_FORMAT")
public class ConditionalFormat extends DomainBase {

    @EmbeddedId
    private ConditionalFormatId conditionalFormatCompId;
    @Transient
    private String ownerId;
    @Transient
    private String formatName;
    @Transient
    private String moduleType;
    @Column(name = "ENABLED", length = 1)
    private String enabled;
    @Column(name = "FILL_COLOR", length = 7)
    private String fillColor;
    @Column(name = "TEXT_COLOR", length = 7)
    private String textColor;
    @Column(name = "SEND_EMAIL", length = 1)
    private String sendEmail;
    @Column(name = "SEND_SMS", length = 1)
    private String sendSms;
    @Column(name = "RECIPIENTS", length = 2000)
    private String recipients;
    @Column(name = "CONDITIONAL_FORMAT_ID", nullable = false)
    private long conditionalFormatId;
    @Column(name = "NOTIFI_TEMPLT", length = 100)
    private String notifiTemplt;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CONDITIONS", columnDefinition = "CLOB", nullable = true)
    private Clob conditionsClob;

    @Transient
    private String conditions;

    public ConditionalFormat() {
        this.conditionalFormatCompId = new ConditionalFormatId();
    }

    public String getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(String ownerId) {
        this.ownerId = ownerId;
        this.conditionalFormatCompId.setOwnerId(ownerId);
    }

    public String getFormatName() {
        return formatName;
    }

    public void setFormatName(String formatName) {
        this.formatName = formatName;
        this.conditionalFormatCompId.setFormatName(formatName);
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
        this.conditionalFormatCompId.setModuleType(moduleType);
    }

    public String getEnabled() {
        return enabled;
    }

    public void setEnabled(String enabled) {
        this.enabled = enabled;
    }

    public String getFillColor() {
        return fillColor;
    }

    public void setFillColor(String fillColor) {
        this.fillColor = fillColor;
    }

    public String getTextColor() {
        return textColor;
    }

    public void setTextColor(String textColor) {
        this.textColor = textColor;
    }

    public String getSendEmail() {
        return sendEmail;
    }

    public void setSendEmail(String sendEmail) {
        this.sendEmail = sendEmail;
    }

    public String getSendSms() {
        return sendSms;
    }

    public void setSendSms(String sendSms) {
        this.sendSms = sendSms;
    }

    public String getRecipients() {
        return recipients;
    }

    public void setRecipients(String recipients) {
        this.recipients = recipients;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) throws SQLException {
        this.conditions = conditions;
        this.conditionsClob = stringToClob(conditions);
    }

    public Clob getConditionsClob() {
        return conditionsClob;
    }

    public void setConditionsClob(Clob conditionsClob) throws SQLException {
        this.conditionsClob = conditionsClob;
        this.conditions = clobToString(conditionsClob);
    }

    public Clob stringToClob(String str) throws SQLException {
        Clob clobObject = null;
        if (str != null) {
            clobObject = new javax.sql.rowset.serial.SerialClob(str.toCharArray());
        }
        return clobObject;
    }

    public String clobToString(Clob clobObject) throws SQLException {
        String str = "";
        if (clobObject != null) {
            str = clobObject.getSubString(1, (int) clobObject.length());
        }
        return str;
    }

    public void setConditionalFormatId(long conditionalFormatId) {
        this.conditionalFormatId = conditionalFormatId;
    }

    public long getConditionalFormatId() {
        return conditionalFormatId;
    }

    public String getNotifiTemplt() {
        return notifiTemplt;
    }

    public void setNotifiTemplt(String notifiTemplt) {
        this.notifiTemplt = notifiTemplt;
    }

    public ConditionalFormatId getConditionalFormatCompId() {
        return conditionalFormatCompId;
    }

    public void setConditionalFormatCompId(ConditionalFormatId conditionalFormatCompId) {
        this.conditionalFormatCompId = conditionalFormatCompId;
        this.ownerId = this.conditionalFormatCompId.getOwnerId();
        this.formatName = this.conditionalFormatCompId.getFormatName();
        this.moduleType = this.conditionalFormatCompId.getModuleType();
    }
}