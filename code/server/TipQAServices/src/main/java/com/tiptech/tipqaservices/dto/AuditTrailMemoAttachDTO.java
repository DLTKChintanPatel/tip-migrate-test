/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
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
