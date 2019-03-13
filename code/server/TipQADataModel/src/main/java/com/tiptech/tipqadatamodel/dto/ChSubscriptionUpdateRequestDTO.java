// LINT_TAG 574D9C4382C165363204DDCD3863998959512F9CAD8D6733100872E7D7130F24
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
