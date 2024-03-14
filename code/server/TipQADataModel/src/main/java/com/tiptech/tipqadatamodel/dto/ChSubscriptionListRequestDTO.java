// LINT_TAG 579AB71C94A0CE554CD0E8A5B72CBBA16A52E9B384CC147E47D9893CD467F6CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class ChSubscriptionListRequestDTO extends BaseRequestDTO {
    
    private Long chsn;
    private String loginId;

    public Long getChsn() {
        return chsn;
    }

    public void setChsn(Long chsn) {
        this.chsn = chsn;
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
            String message = "CH Subscription request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
