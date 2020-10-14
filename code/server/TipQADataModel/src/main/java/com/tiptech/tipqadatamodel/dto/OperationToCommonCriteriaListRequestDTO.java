// LINT_TAG 24FE4280570EC8FD6548FCA2C33312C4B4C88A1B0CF9B29DD3F262E44CF6619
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
public class OperationToCommonCriteriaListRequestDTO extends BaseDTO{
    private String businessUnit;
    private List<OperationToCommonCriteriaRequestDTO> opToCritList;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<OperationToCommonCriteriaRequestDTO> getOpToCritList() {
        return opToCritList;
    }

    public void setOpToCritList(List<OperationToCommonCriteriaRequestDTO> opToCritList) {
        this.opToCritList = opToCritList;
    }
    
}
