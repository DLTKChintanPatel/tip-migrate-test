/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CriteriaUsageListResponseDTO extends BaseDTO{
    private List<CriteriaUsageDTO> criteriaUsageList;

    public CriteriaUsageListResponseDTO() {
    }

    public CriteriaUsageListResponseDTO(List<CriteriaUsageDTO> criteriaUsageList) {
        this.criteriaUsageList = criteriaUsageList;
    }

    public List<CriteriaUsageDTO> getCriteriaUsageList() {
        return criteriaUsageList;
    }

    public void setCriteriaUsageList(List<CriteriaUsageDTO> criteriaUsageList) {
        this.criteriaUsageList = criteriaUsageList;
    }
       
}
