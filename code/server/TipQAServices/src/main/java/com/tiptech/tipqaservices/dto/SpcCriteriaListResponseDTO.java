// LINT_TAG 40A37279FD92FCACE495C4242EC3429256507A84A67D0235806382CFCB1B1AD5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SpcCriteriaListResponseDTO extends BaseDTO {
    private List<SpcCriteria> spcCriteriaList;

    public List<SpcCriteria> getSpcCriteriaList() {
        return spcCriteriaList;
    }

    public void setSpcCriteriaList(List<SpcCriteria> spcCriteriaList) {
        this.spcCriteriaList = spcCriteriaList;
    }
}
