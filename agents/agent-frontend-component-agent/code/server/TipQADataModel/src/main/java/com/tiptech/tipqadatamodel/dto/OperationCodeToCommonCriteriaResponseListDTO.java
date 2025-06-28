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
public class OperationCodeToCommonCriteriaResponseListDTO extends BaseDTO {
    private List<OperationCodeToCommonCriteriaResponseDTO> criteriaList;

    public List<OperationCodeToCommonCriteriaResponseDTO> getCriteriaList() {
        return criteriaList;
    }

    public void setCriteriaList(List<OperationCodeToCommonCriteriaResponseDTO> criteriaList) {
        this.criteriaList = criteriaList;
    }
    
}
