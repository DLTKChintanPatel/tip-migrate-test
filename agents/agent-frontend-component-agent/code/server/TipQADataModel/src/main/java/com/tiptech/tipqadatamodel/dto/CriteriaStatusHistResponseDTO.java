// LINT_TAG FF1BD6D9AC047342909502BC764CFF74669531D84B7484F0DAE035EE47B34336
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
