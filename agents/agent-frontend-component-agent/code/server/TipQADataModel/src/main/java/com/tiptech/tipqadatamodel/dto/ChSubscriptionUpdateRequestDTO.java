// LINT_TAG 11AF64F42EB026338028FBB5F7EB2DAFED63CC0542103A1D170266F3A480F5C9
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
    private long chsn;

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

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }
}
