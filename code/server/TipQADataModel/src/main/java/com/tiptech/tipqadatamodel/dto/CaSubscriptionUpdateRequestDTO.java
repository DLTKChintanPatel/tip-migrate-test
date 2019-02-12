// LINT_TAG 4EFA525695A8314BD2A1F7A13139FB00FEBA6F622D7D07E6B9DA784AD64CA3FB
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
public class CaSubscriptionUpdateRequestDTO extends BaseRequestDTO{
    private long caSubscriptionRelationPk;
    private String loginId;
    private String subscriptionIdent;

    public long getCaSubscriptionRelationPk() {
        return caSubscriptionRelationPk;
    }

    public void setCaSubscriptionRelationPk(long caSubscriptionRelationPk) {
        this.caSubscriptionRelationPk = caSubscriptionRelationPk;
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
            String message = "Ca Subscription request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
