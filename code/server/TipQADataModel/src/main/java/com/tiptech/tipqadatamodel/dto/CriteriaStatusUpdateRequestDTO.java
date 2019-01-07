// LINT_TAG 5758176C68F6B95470B2749E4991C48D8DF678D9641C806ACC4F6DB9A38A122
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
public class CriteriaStatusUpdateRequestDTO extends BaseRequestDTO{
    private GOperationStatus criteriaStatus;
    private boolean isNew;

    public GOperationStatus getCriteriaStatus() {
        return criteriaStatus;
    }

    public void setCriteriaStatus(GOperationStatus criteriaStatus) {
        this.criteriaStatus = criteriaStatus;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
