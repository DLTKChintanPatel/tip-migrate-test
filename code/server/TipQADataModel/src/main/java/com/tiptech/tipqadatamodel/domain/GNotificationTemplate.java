// LINT_TAG CB2E315EA653576F4891F7B74BC2D07B608982920201265EF83D521EF199DB1C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import java.sql.Clob;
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
    @JsonIgnore
    private Clob content;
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

    public Clob getContent() {
        return content;
    }

    public void setContent(Clob content) {
        this.content = content;
    }

    public String getContentText() {
        return contentText;
    }

    public void setContentText(String contentText) {
        this.contentText = contentText;
    }

}
