// LINT_TAG D8810420BFE765A1813CF54C2F220660A9E0434311EF196B1DAAC6A0F2301F55
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Enosis
 */
public class EmailWithAttachmentSendDTO extends BaseRequestDTO {
    
    private AttachmentRequestDTO attachmentInfo;
    private BaseReportDTO emailInfo;

    public AttachmentRequestDTO getAttachmentInfo() {
        return attachmentInfo;
    }

    public void setAttachmentInfo(AttachmentRequestDTO attachmentInfo) {
        this.attachmentInfo = attachmentInfo;
    }

    public BaseReportDTO getEmailInfo() {
        return emailInfo;
    }

    public void setEmailInfo(BaseReportDTO emailInfo) {
        this.emailInfo = emailInfo;
    }
}
