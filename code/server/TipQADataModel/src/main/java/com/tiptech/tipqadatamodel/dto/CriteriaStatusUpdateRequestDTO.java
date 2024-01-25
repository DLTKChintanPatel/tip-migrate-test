// LINT_TAG 997000579E3900AD032346EF7D6C3B6CDBC3F7E194AB783929FC19C3ABB2C0EC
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
