// LINT_TAG C2CD7E079DABC9BDC47414D913091CA65D94442D164B2AA955A3C179914C6719
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class AmTypeDTO {
    
    private String auditTypeCode;
    private String businessUnit;
    private long typeRev;
    private String typeDesc;
    private String typeAdmin;
    private String reqPassFail;

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
     
    public String getReqPassFail() {
        return reqPassFail;
    }
    
    public String getRequestPassFail() {
        return reqPassFail;
    }

    public void setReqPassFail(String reqPassFail) {
        this.reqPassFail = reqPassFail;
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

    public String getTypeAdmin() {
        return typeAdmin;
    }

    public void setTypeAdmin(String typeAdmin) {
        this.typeAdmin = typeAdmin;
    }

    @Override
    public String toString() {
        return "AmTypeDTO{" + "auditTypeCode=" + auditTypeCode + ", businessUnit=" + businessUnit + ", typeRev=" + typeRev + ", typeDesc=" + typeDesc + ", typeAdmin=" + typeAdmin + ", reqPassFail=" + reqPassFail + '}';
    }
    
    
    
}
