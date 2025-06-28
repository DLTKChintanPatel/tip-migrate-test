// LINT_TAG 7928B3C4B0BCECA00F9116BCC2E13F7C4259119AC7FBA909A0FDB3C491FBAA69
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author badri
 */
public class DMAttachmentRequestDTO extends AttachmentRequestDTO {

    private String masterBusinessUnit;
    private String loginId;
    private String filename;

    
    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

}
