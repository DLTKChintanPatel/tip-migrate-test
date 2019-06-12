// LINT_TAG FB7D6E34A2F7C21B030BCF8E1D8697C9C47E30A9F260B53934A524DCE29F3503
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author SriHarsha
 */
public class GtProgramToLoginResponseDTO extends BaseDTO {
    private String programCode;
     private String loginid;
     private String businessUnit;
     private String origBusinessUnit;
     private boolean isNew;
     private String firstname;
     private String lastname;
     private long gtProgramToLoginPk;

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }
     

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public long getGtProgramToLoginPk() {
        return gtProgramToLoginPk;
    }

    public void setGtProgramToLoginPk(long gtProgramToLoginPk) {
        this.gtProgramToLoginPk = gtProgramToLoginPk;
    }
    
    
     
}
