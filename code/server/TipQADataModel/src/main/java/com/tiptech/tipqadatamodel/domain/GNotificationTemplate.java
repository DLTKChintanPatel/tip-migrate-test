// LINT_TAG CE4AAD44339C3989D71F647659B95A54A95E27DA9EF4C93FA1734D0B6A67EDC5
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
@Table(name = "G_NOTIFICATION_TEMPLATE")
public class GNotificationTemplate extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_NOTIFICATION_TEMPLATE_PK")
    private long gNotificationTemplatePk;
    @Column(name = "DESCRIPTION", nullable = false, length = 100)
    private String description;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "MODULE_TYPE", nullable = false, length = 20)
    private String moduleType;
    @Column(name = "SUBJECT", length = 255)
    private String subject;
    @Column(name = "FROM_EMAIL", nullable = false, length = 100)
    private String fromEmail;
    @Column(name = "REVISED_BY", length = 20)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED")
    private Date dateRevised;
    @Column(name = "CONTENT", length = 2147483647)
    private String content;
    
    //non-db fields
    @Transient
    private String contentText;

    public long getgNotificationTemplatePk() {
        return gNotificationTemplatePk;
    }

    public void setgNotificationTemplatePk(long gNotificationTemplatePk) {
        this.gNotificationTemplatePk = gNotificationTemplatePk;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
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

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getContentText() {
        return contentText;
    }

    public void setContentText(String contentText) {
        this.contentText = contentText;
    }

}