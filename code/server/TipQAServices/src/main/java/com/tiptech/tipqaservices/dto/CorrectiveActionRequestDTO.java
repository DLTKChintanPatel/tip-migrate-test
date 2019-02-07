// LINT_TAG EA9FA1CF0C1497F5657C392864D58AA7408A9702F4EB66B0EEF739700BD9BE00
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
    private Boolean isCaViewOnly;
    private String loginId;

    public CorrectiveActionRequestDTO() {
    }

    public CorrectiveActionRequestDTO(String businessUnit, long casn, long typeRev, String caType, String supplierNumber, String siteCode, Boolean isCaViewOnly, String loginId) {
        this.businessUnit = businessUnit;
        this.casn = casn;
        this.typeRev = typeRev;
        this.caType = caType;
        this.supplierNumber = supplierNumber;
        this.siteCode = siteCode;
        this.isCaViewOnly = isCaViewOnly;
        this.loginId = loginId;
    }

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

    public Boolean getIsCaViewOnly() {
        return isCaViewOnly;
    }

    public void setIsCaViewOnly(Boolean isCaViewOnly) {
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
