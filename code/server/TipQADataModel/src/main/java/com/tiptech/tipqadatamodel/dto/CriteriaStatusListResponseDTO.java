// LINT_TAG 8D1E3734D6CC769DD7CBBFDC3363B569B472FCB5BBB914156B4EF2F4BD17DE20
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import java.util.List;

/**
 *
 * @author rs
 */
public class CriteriaStatusListResponseDTO extends BaseDTO{
    private List<GOperationStatus> criteriaStatusList;

    public List<GOperationStatus> getCriteriaStatusList() {
        return criteriaStatusList;
    }

    public void setCriteriaStatusList(List<GOperationStatus> criteriaStatusList) {
        this.criteriaStatusList = criteriaStatusList;
    }
}
