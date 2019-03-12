// LINT_TAG 5C6E5CBAD2B83EBAB00DC605D174F8ED113D4C27CD624332765CD09BD207B47A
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
