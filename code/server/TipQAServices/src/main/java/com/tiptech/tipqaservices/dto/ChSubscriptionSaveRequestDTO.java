// LINT_TAG BCF84D0C18C8FADCD6011618F456EE1216EB1C50D891D2295E0B1967E9EC0AAE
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
