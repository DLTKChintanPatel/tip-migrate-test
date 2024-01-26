// LINT_TAG 7817B265B25CFEF78480F756DE6B554E33E117A60B378AD04A80EE6A960071CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author aef
 */
public class PartGroupToCommonCriteriaListResponseDTO extends BaseDTO{
    private List<PartGroupToCommonCriteriaResponseDTO> criteriaList;

    public List<PartGroupToCommonCriteriaResponseDTO> getCriteriaList() {
        return criteriaList;
    }

    public void setCriteriaList(List<PartGroupToCommonCriteriaResponseDTO> criteriaList) {
        this.criteriaList = criteriaList;
    }

    

}
