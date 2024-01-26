// LINT_TAG 96F21FF7FDF54C1341E0ADA25EF1CA246CD80A143BF5584B82F8F3DAD5E464F3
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
