// LINT_TAG 6DB36B706CE57F7F8A471A70AB117C1692D6BD317C8C0D166C5AE21753C974A1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class pwAdminRequestDTO extends BaseRequestDTO{
    private String loginId;
    private Boolean forDmViewerQuery;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Boolean getForDmViewerQuery() {
        return forDmViewerQuery;
    }

    public void setForDmViewerQuery(Boolean forDmViewerQuery) {
        this.forDmViewerQuery = forDmViewerQuery;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Admin request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "pwAdminRequestDTO{" + "loginId=" + loginId + '}';
    }
    
    
    
}
