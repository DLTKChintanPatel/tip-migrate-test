// LINT_TAG C7CFACF0B00F71EC7AB037454BB8E8C5FAA03C9D6ABCD27D80BD8E4BCB7EB87E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class ReportResponseDTO extends BaseDTO{

    private byte[] attachment;
    private String filename;

    public ReportResponseDTO() {
    }

    public ReportResponseDTO(byte[] attachment, String filename) {
        this.attachment = attachment;
        this.filename = filename;
    }

    public byte[] getAttachment() {
        return attachment;
    }

    public void setAttachment(byte[] attachment) {
        this.attachment = attachment;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename.replaceAll("\\\\", "_");
        this.filename = this.filename.replaceAll("/", "_");
        //this.filename = filename;
    }
}
