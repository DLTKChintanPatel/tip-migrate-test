// LINT_TAG 8942799D5E5F0AD521B4B50F2B3C9BB7803D5887ABA85ED89D3289044008DB3A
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
