// LINT_TAG 2B104B5DB822923CFE8C3E562DC0FD373F04002D8134E8FBC4AC05BF7ED9FA41
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class ImSetup extends DomainBase {

    private String allowShelfLifeExpirationEntry;
    private String businessUnit;
    private Long commentsAttachmentGrp;
    private Long commentsMtsn;
    private String locateCodeValidate;
    private String reqToolNum;
    private long revision;
    private String revisedBy;
    private Date revisionDate;
    private String toolNumValidate;
    private String matlOverConsNotifTemplate;
    private Long imSetupPk;
    private String autoGenLabel;

    public ImSetup() {
    }

    public String getAllowShelfLifeExpirationEntry() {
        return allowShelfLifeExpirationEntry;
    }

    public void setAllowShelfLifeExpirationEntry(String allowShelfLifeExpirationEntry) {
        this.allowShelfLifeExpirationEntry = allowShelfLifeExpirationEntry;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getCommentsAttachmentGrp() {
        return commentsAttachmentGrp;
    }

    public void setCommentsAttachmentGrp(Long commentsAttachmentGrp) {
        this.commentsAttachmentGrp = commentsAttachmentGrp;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public String getLocateCodeValidate() {
        return locateCodeValidate;
    }

    public void setLocateCodeValidate(String locateCodeValidate) {
        this.locateCodeValidate = locateCodeValidate;
    }

    public String getReqToolNum() {
        return reqToolNum;
    }

    public void setReqToolNum(String reqToolNum) {
        this.reqToolNum = reqToolNum;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getToolNumValidate() {
        return toolNumValidate;
    }

    public void setToolNumValidate(String toolNumValidate) {
        this.toolNumValidate = toolNumValidate;
    }

    public Long getImSetupPk() {
        return imSetupPk;
    }

    public void setImSetupPk(Long imSetupPk) {
        this.imSetupPk = imSetupPk;
    }

    public void setMatlOverConsNotifTemplate(String matlOverConsNotifTemplate) {
        this.matlOverConsNotifTemplate = matlOverConsNotifTemplate;
    }

    public String getMatlOverConsNotifTemplate() {
        return matlOverConsNotifTemplate;
    }

    public String getAutoGenLabel() {
        return autoGenLabel;
    }

    public void setAutoGenLabel(String autoGenLabel) {
        this.autoGenLabel = autoGenLabel;
    }
    
    
}