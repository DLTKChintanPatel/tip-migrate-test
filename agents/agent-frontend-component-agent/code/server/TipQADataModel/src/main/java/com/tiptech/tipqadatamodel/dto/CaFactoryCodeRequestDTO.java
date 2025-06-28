// LINT_TAG CB44D171388F9E5E4DC5596050CEE853C01A17C432FF7829B9D2E1E9EA3E9B14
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
public class CaFactoryCodeRequestDTO extends BaseRequestDTO{
    private String caType;
    private long caTypeRev;
    private String loginId;
    

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getCaTypeRev() {
        return caTypeRev;
    }

    public void setCaTypeRev(long caTypeRev) {
        this.caTypeRev = caTypeRev;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Factory Code request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CaFactoryCodeRequestDTO{" + "caType=" + caType + ", caTypeRev=" + caTypeRev + ", loginId=" + loginId + '}';
    }
    
    
}
