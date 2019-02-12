// LINT_TAG 81DA64C0EB7F1F511255FE94827EE004C651FCE97B559DD409A5F0A13DFEB000
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class CaSubscriptionSaveRequestDTO extends BaseRequestDTO {

    private CaSubscriptionRelation relation;

    public CaSubscriptionRelation getRelation() {
        return relation;
    }

    public void setRelation(CaSubscriptionRelation relation) {
        this.relation = relation;
    }

}
