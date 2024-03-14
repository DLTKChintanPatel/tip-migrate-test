// LINT_TAG 55CA35A253CDB9C29CDFC63878BBEDCE6821A644BA302473DAB289568D0DB6B3
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author habibur
 */
public class CriteriaStatusDeleteOrReactivateRequestDTO extends BaseRequestDTO{
    private GOperationStatus criteriaStatus;

    public GOperationStatus getCriteriaStatus() {
        return criteriaStatus;
    }

    public void setCriteriaStatus(GOperationStatus criteriaStatus) {
        this.criteriaStatus = criteriaStatus;
    }
}
