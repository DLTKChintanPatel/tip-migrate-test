// LINT_TAG B4C8EC4FC2DE472A6401578131521AC657FEE9968471D67F596D1FD007837E43
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcCriteriaUpdateRequestDTO extends BaseRequestDTO {
    private SpcCriteria spcCriteria;
    private boolean isNew;

    public SpcCriteria getSpcCriteria() {
        return spcCriteria;
    }

    public void setSpcCriteria(SpcCriteria spcCriteria) {
        this.spcCriteria = spcCriteria;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
