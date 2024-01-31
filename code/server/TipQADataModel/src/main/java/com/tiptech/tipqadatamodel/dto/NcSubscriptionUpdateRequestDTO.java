// LINT_TAG 3CFBE9B9A9EF4CAD7BFBD070538562D2CD0CE1A987E3F47B955673984CFEF9C4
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
public class NcSubscriptionUpdateRequestDTO extends BaseRequestDTO{
    private long ncSubscriptionRelationPk;
    private String loginId;
    private String subscriptionIdent;

    public long getNcSubscriptionRelationPk() {
        return ncSubscriptionRelationPk;
    }

    public void setNcSubscriptionRelationPk(long ncSubscriptionRelationPk) {
        this.ncSubscriptionRelationPk = ncSubscriptionRelationPk;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getSubscriptionIdent() {
        return subscriptionIdent;
    }

    public void setSubscriptionIdent(String subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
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
