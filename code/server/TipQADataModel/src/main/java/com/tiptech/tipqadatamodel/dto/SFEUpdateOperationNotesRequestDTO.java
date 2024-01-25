// LINT_TAG 63C4CE09DDDA0CCD77EB3AA0099374EDAA77E0D79148482A0A876A85BB63ACFA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class SFEUpdateOperationNotesRequestDTO  extends BaseRequestDTO{
    public Long stepSn;
    public String text;
    public long stepOrderAttachmentGrp;

    public Long getStepSn() {
        return stepSn;
    }

    public void setStepSn(Long stepSn) {
        this.stepSn = stepSn;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public long getStepOrderAttachmentGrp() {
        return stepOrderAttachmentGrp;
    }

    public void setStepOrderAttachmentGrp(long stepOrderAttachmentGrp) {
        this.stepOrderAttachmentGrp = stepOrderAttachmentGrp;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getStepSn() == null && this.getBusinessUnit() == null && this.getText() == null) {
            String message = "Query request expects a value for the following : \nReceived the values :\nConditions : ";
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
