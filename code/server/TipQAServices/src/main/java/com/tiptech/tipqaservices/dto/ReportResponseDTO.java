// LINT_TAG 6288B61A0597B48B925CE9861EF8D7D4841C8443EC5A9CC6C4AA7DD38BF279CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.Arrays;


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

    @Override
    public String toString() {
        return "ReportResponseDTO{" +
                "attachment=" + Arrays.toString(attachment) +
                ", filename='" + filename + '\'' +
                '}';
    }
}
