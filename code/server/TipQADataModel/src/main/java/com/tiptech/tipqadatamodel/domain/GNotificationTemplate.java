// LINT_TAG 8FAA7405C17B660DEE95E37F4A313F9A4822216DCECC29A1AE6061CF2EAF6042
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
