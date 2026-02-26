// LINT_TAG 4296F2C4D68937404A6B01D9308F6B964D8160251EA8E853E8783179DC9C9647
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class SaveAuditRequestDTO {
    
    private String loginId;
    private String businessUnit;
    private long amSn;
    private long inspMtsn;
    private String auditRemarksText;
    private long attachmentGrp;
    private boolean memoChanged;
    private String passFailCode;
    private String auditPerformedBy;
    // Issue 2407204: Optimistic Locking Version Control
    private Long version;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAmSn() {
        return amSn;
    }

    public void setAmSn(long amSn) {
        this.amSn = amSn;
    }

    public long getInspMtsn() {
        return inspMtsn;
    }

    public void setInspMtsn(long inspMtsn) {
        this.inspMtsn = inspMtsn;
    }

    public String getAuditRemarksText() {
        return auditRemarksText;
    }

    public void setAuditRemarksText(String auditRemarksText) {
        this.auditRemarksText = auditRemarksText;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public boolean isMemoChanged() {
        return memoChanged;
    }

    public void setMemoChanged(boolean memoChanged) {
        this.memoChanged = memoChanged;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if ((this.getBusinessUnit() == null) || (this.getLoginId() == null) || (isNull(getAmSn()) || (this.getAmSn() == 0))) {
            String message = "Save Audit request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() 
                    + ":\nLogin ID : " + getLoginId()
                    + ":\nAmSn : " + getAmSn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    public String getPassFailCode() {
        return passFailCode;
    }

    public void setPassFailCode(String passFailCode) {
        this.passFailCode = passFailCode;
    }

    public String getAuditPerformedBy() {
        return auditPerformedBy;
    }

    public void setAuditPerformedBy(String auditPerformedBy) {
        this.auditPerformedBy = auditPerformedBy;
    }

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }



    @Override
    public String toString() {
        return "SaveAuditRequestDTO{" + "loginId=" + loginId + ", businessUnit=" + businessUnit + ", amSn=" + amSn + ", inspMtsn=" + inspMtsn + ", auditRemarksText=" + auditRemarksText + ", attachmentGrp=" + attachmentGrp + ", memoChanged=" + memoChanged + '}';
    }
    
    
}
