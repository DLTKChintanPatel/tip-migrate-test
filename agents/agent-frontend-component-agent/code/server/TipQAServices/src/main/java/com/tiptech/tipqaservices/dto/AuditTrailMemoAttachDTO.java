// LINT_TAG FE462F54AF5F3AEC65D017FFBEECB880388FFFCC0653D0CEE8636F80518129DB
package com.tiptech.tipqaservices.dto;

public class AuditTrailMemoAttachDTO {
    private String caption;
    private String memoMtsn;
    private String attachmentGrp;

    public AuditTrailMemoAttachDTO(String caption, String memoMtsn, String attachmentGrp) {
        this.caption = caption;
        this.memoMtsn = memoMtsn;
        this.attachmentGrp = attachmentGrp;
    }
    
    public String getCaption() {
        return caption;
    }

    public void setCaption(String caption) {
        this.caption = caption;
    }

    public String getMemoMtsn() {
        return memoMtsn;
    }

    public void setMemoMtsn(String memoMtsn) {
        this.memoMtsn = memoMtsn;
    }

    public String getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(String attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }    
}
