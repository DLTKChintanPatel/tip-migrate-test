// LINT_TAG AD78919728408CF91F86338A1AF77B27750A7DCC60400DC00C59E887B1793FCE
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GNotificationTemplate extends DomainBase {

    private long gNotificationTemplatePk;
    private String description;
    private String businessUnit;
    private String moduleType;
    private String subject;
    private String fromEmail;
    private String revisedBy;
    private Date dateRevised;
    private String content;
    
    //non-db fields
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
