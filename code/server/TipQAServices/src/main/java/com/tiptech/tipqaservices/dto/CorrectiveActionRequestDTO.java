// LINT_TAG E6480E94CFBA44590D4A237E8FF46C9D2FDD082C2971C8EB4E598AE587C8C711
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class CorrectiveActionRequestDTO {

    private String businessUnit;
    private long casn;
    private long typeRev;
    private String caType;
    private String supplierNumber;
    private String siteCode;
    private boolean isCaViewOnly;
    private String loginId;

        public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean getIsCaViewOnly() {
        return isCaViewOnly;
    }

    public void setIsCaViewOnly(boolean isCaViewOnly) {
        this.isCaViewOnly = isCaViewOnly;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Corrective Action request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "CorrectiveActionRequestDTO{" + "businessUnit=" + businessUnit + ", casn=" + casn + ", typeRev=" + typeRev + ", caType=" + caType + ", supplierNumber=" + supplierNumber + ", siteCode=" + siteCode + ", isCaViewOnly=" + isCaViewOnly + ", loginId=" + loginId + '}';
    }
    
    

}
