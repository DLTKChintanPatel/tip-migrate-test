// LINT_TAG 6822AA46EB93D167ADCC77680E3A0F23218BA6548613565D791E69359AF2E154
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSubscriptionIdent;
import java.util.List;

/**
 *
 * @author rs
 */
public class DmGetDocumentSubscriptionRelResponseDTO extends BaseDTO {
    private List<DmSubscriptionDTO> dmSubscriptionRel;
    private List<GSubscriptionIdent> subscriptionIdent;

    public List<GSubscriptionIdent> getSubscriptionIdent() {
        return subscriptionIdent;
    }

    public void setSubscriptionIdent(List<GSubscriptionIdent> subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
    }

    public List<DmSubscriptionDTO> getDmSubscriptionRel() {
        return dmSubscriptionRel;
    }

    public void setDmSubscriptionRel(List<DmSubscriptionDTO> dmSubscriptionRel) {
        this.dmSubscriptionRel = dmSubscriptionRel;
    }
}
