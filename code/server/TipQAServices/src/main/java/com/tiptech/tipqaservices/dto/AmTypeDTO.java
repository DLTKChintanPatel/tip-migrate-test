/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class AmTypeDTO {
    
    private String auditTypeCode;
    private long typeRev;
    private String typeDesc;
    private String reqPassFail;

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }
 
    public String getRequestPassFail() {
        return reqPassFail;
    }
 
    public void setRequestPassFail(String reqPassFail) {
        this.reqPassFail = reqPassFail;
    }
    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }
    
}
