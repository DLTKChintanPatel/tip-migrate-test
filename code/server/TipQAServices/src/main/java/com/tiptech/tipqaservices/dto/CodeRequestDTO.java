// LINT_TAG D4C0040DBFA7B1D732C624FA6FAE01465280BBA5E525C870F3B07DEC6A69A459
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.util.EnumTypes.STATUS_CODE_TYPE;

public class CodeRequestDTO {
    private String businessUnit;
    private String loginId;
    private STATUS_CODE_TYPE statusCodeType;
    private String allowQueryLbuCodeMaint;
    private String code;
    private String codeDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String appliesToSupplier;
    private String appliesToPart;
    private String appliesToCommodity;
    private String mrp;
    private Boolean queryLbu = false;

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public String getMrp() {
        return mrp;
    }

    public void setMrp(String mrp) {
        this.mrp = mrp;
    }

    public String getAppliesToSupplier() {
        return appliesToSupplier;
    }

    public void setAppliesToSupplier(String appliesToSupplier) {
        this.appliesToSupplier = appliesToSupplier;
    }

    public String getAppliesToPart() {
        return appliesToPart;
    }

    public void setAppliesToPart(String appliesToPart) {
        this.appliesToPart = appliesToPart;
    }

    public String getAppliesToCommodity() {
        return appliesToCommodity;
    }

    public void setAppliesToCommodity(String appliesToCommodity) {
        this.appliesToCommodity = appliesToCommodity;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getCodeDesc() {
        return codeDesc;
    }

    public void setCodeDesc(String codeDesc) {
        this.codeDesc = codeDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public STATUS_CODE_TYPE getStatusCodeType() {
        return statusCodeType;
    }

    public void setStatusCodeType(STATUS_CODE_TYPE statusCodeType) {
        this.statusCodeType = statusCodeType;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String allowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = allowQueryLbuCodeMaint;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Code request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CodeRequestDTO{" + "businessUnit=" + businessUnit + ", loginId=" + loginId + ", statusCodeType=" + statusCodeType + ", allowQueryLbuCodeMaint=" + allowQueryLbuCodeMaint + '}';
    }
    
}
