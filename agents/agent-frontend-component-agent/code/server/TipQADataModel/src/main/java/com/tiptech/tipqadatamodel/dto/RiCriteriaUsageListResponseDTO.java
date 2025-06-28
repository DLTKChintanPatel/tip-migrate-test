// LINT_TAG 3E6CB2BE3D9A525CBE783729F97B72F1BE6BC9D3B9C3A8F5FBB2C8CEA6F4A89C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class RiCriteriaUsageListResponseDTO extends BaseDTO{
    private List<RiCriteriaUsageDTO> criteriaUsageList;

    public List<RiCriteriaUsageDTO> getCriteriaUsageList() {
        return criteriaUsageList;
    }

    public void setCriteriaUsageList(List<RiCriteriaUsageDTO> criteriaUsageList) {
        this.criteriaUsageList = criteriaUsageList;
    }
}
