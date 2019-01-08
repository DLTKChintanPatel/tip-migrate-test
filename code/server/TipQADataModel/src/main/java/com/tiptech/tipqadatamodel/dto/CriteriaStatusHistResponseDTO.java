// LINT_TAG ADF1F688D6B69147E613DD18A520E60D81F0C33F17F1B13A97D3A7CED1F5A255
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatusHist;
import java.util.List;

/**
 *
 * @author rs
 */
public class CriteriaStatusHistResponseDTO extends BaseDTO{
    private List<GOperationStatusHist> criteriaStatusHist;

    public List<GOperationStatusHist> getCriteriaStatusHist() {
        return criteriaStatusHist;
    }

    public void setCriteriaStatusHist(List<GOperationStatusHist> criteriaStatusHist) {
        this.criteriaStatusHist = criteriaStatusHist;
    }
}
