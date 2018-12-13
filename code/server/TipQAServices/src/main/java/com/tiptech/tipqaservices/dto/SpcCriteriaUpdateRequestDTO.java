// LINT_TAG 7F0FBAE3D1A095C2F672D941CCCBC1CA1B20974ACF4946AE1865AF7B2102E390
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcCriteriaDTO;

public class SpcCriteriaUpdateRequestDTO extends BaseRequestDTO {
    private SpcCriteriaDTO spcCriteria;
    private boolean isNew;

    public SpcCriteriaDTO getSpcCriteria() {
        return spcCriteria;
    }

    public void setSpcCriteria(SpcCriteriaDTO spcCriteria) {
        this.spcCriteria = spcCriteria;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
