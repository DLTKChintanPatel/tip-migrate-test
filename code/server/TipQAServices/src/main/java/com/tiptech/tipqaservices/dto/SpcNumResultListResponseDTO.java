// LINT_TAG DCDD92F45D4141F8BB3E76E218263F0AAE28039F1BF6A50FEA56EA28806EF4D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SpcNumResultListResponseDTO extends BaseDTO {
    private List<SpcNumResult> spcNumResultList;

    public List<SpcNumResult> getSpcNumResultList() {
        return spcNumResultList;
    }

    public void setSpcNumResultList(List<SpcNumResult> spcNumResultList) {
        this.spcNumResultList = spcNumResultList;
    }
}
