// LINT_TAG 10D5FECC51997A71B88C5EF621D7CDAF21C66A55A5B147F13CB6C0A8C3910708
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class ChSubscriptionUpdateRequestDTO extends BaseRequestDTO{
    
    private long chSubscriptionRelationPk;
    private String loginId;
    private String subscriptionIdent;

    public long getChSubscriptionRelationPk() {
        return chSubscriptionRelationPk;
    }

    public void setChSubscriptionRelationPk(long chSubscriptionRelationPk) {
        this.chSubscriptionRelationPk = chSubscriptionRelationPk;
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

}
