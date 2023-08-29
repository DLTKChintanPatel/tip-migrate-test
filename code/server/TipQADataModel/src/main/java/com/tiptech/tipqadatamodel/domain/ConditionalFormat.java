// LINT_TAG 66A3C146F9C022CAB7747F629616202709A252C2CCD7F5B741693198FE8B9D33
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.sql.SQLException;

/**
 *
 * @author Paul
 */
public class ConditionalFormat extends DomainBase {

    private ConditionalFormatId conditionalFormatCompId;
    private String ownerId;
    private String formatName;
    private String moduleType;
    private String enabled;
    private String fillColor;
    private String textColor;
    private String sendEmail;
    private String sendSms;
    private String recipients;
    private long conditionalFormatId;
    private String notifiTemplt;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CONDITIONS", columnDefinition = "CLOB", nullable = true)
    private Clob conditionsClob;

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
