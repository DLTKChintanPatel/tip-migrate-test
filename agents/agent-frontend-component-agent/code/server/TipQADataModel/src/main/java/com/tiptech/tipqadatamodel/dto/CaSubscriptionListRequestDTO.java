// LINT_TAG 1816F3751F1A307631518507F9C11BE4EF31685827F1F2288F7D01E2E494E74E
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
public class CaSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long casn;
    private String loginId;

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Nc Subscription request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
