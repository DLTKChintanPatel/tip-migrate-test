// LINT_TAG C4539685B862CA33B70E30B36034B5D9E12C0C4BF8071D321E68FB1330270895
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcCriteriaDTO;

public class SpcCriteriaUpdateResponseDTO extends BaseDTO {
    private SpcCriteriaDTO spcCriteria;

    public SpcCriteriaDTO getSpcCriteria() {
        return spcCriteria;
    }

    public void setSpcCriteria(SpcCriteriaDTO spcCriteria) {
        this.spcCriteria = spcCriteria;
    }
}
