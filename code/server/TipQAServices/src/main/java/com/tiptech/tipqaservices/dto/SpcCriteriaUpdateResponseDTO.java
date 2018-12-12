// LINT_TAG 44654537FA13D29EE39A636C58ACFBC3EBB656A94931FCC763E7F3DD0C42CC1B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SpcCriteriaUpdateResponseDTO extends BaseDTO {
    private SpcCriteria spcCriteria;

    public SpcCriteria getSpcCriteria() {
        return spcCriteria;
    }

    public void setSpcCriteria(SpcCriteria spcCriteria) {
        this.spcCriteria = spcCriteria;
    }
}
