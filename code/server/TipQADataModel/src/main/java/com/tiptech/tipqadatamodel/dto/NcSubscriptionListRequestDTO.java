// LINT_TAG FF066BE8C3AFBEB0FB576236A06864F1B70B2D80A97CA7BC7FEA24BE599743B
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
public class NcSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long ncsn;
    private String loginId;

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginid(String loginId) {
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
