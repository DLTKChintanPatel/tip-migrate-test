// LINT_TAG 5BC1BDB8E516A95F719CA08A40AE298A26C894638689C33CBCDAEC41AA0926A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ChSubscriptionSaveRequestDTO extends BaseRequestDTO{
    
    private ChSubscriptionRelation relation;

    public ChSubscriptionRelation getRelation() {
        return relation;
    }

    public void setRelation(ChSubscriptionRelation relation) {
        this.relation = relation;
    }

}
