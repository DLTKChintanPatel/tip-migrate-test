// LINT_TAG B143E2F267DAF27117D21DBBA757FCEE4731886C758B303B5B0EAB31F236B82A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;

/**
 *
 * @author rs
 */
public class CriteriaStatusUpdateResponseDTO extends BaseDTO{
    private GOperationStatus criteriaStatus;

    public GOperationStatus getCriteriaStatus() {
        return criteriaStatus;
    }

    public void setCriteriaStatus(GOperationStatus criteriaStatus) {
        this.criteriaStatus = criteriaStatus;
    }
}
