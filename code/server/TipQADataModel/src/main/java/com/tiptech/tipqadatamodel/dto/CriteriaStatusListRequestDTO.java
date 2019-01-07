// LINT_TAG 5824E06205BB67A655430508231D998E685D3AC15CB16C76B933893B1DCCF2D9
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
public class CriteriaStatusListRequestDTO extends BaseRequestDTO{
    private GOperationStatus criteriaStatus;

    public GOperationStatus getCriteriaStatus() {
        return criteriaStatus;
    }

    public void setCriteriaStatus(GOperationStatus criteriaStatus) {
        this.criteriaStatus = criteriaStatus;
    }
}
