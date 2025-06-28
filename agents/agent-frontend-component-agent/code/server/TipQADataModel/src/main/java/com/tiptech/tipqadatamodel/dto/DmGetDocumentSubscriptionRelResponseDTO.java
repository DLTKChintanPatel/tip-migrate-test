// LINT_TAG 39DA3B266567035FD5550C54E3528BBCCEAB554EB67DBA1E7B1CDFEDDF713921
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
