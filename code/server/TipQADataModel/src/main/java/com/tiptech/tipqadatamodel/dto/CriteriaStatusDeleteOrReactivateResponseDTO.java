// LINT_TAG 8B5BEBFAD81F5F9D5DADC450D789646F6BA7DAE502F93819A0C5B1F01C9F39B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;

/**
 *
 * @author habibur
 */
public class CriteriaStatusDeleteOrReactivateResponseDTO extends BaseDTO{
    private GOperationStatus criteriaStatus;

    public GOperationStatus getCriteriaStatus() {
        return criteriaStatus;
    }

    public void setCriteriaStatus(GOperationStatus criteriaStatus) {
        this.criteriaStatus = criteriaStatus;
    }
}
