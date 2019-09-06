// LINT_TAG D57A5B724229D78FF688B782F646B97A77735968A1D6B2CC3E0E07AC30EFBD1D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.util.EnumTypes.STATUS_CODE_TYPE;

public class CodeRequestDTO {
    private String businessUnit;
    private String loginId;
    private STATUS_CODE_TYPE statusCodeType;
    private String allowQueryLbuCodeMaint;
    private String code;
    private String codeDesc;
    private String rStatus;

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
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
