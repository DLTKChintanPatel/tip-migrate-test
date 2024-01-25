// LINT_TAG 5DEFCDA581F9B5EB67FE4CDDC60FCBB0FF4149186B13BF4D27797F6FD4CD401D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCommCrit;

/**
 *
 * @author rs
 */
public class AuditCommonCriteriaUpdateResponseDTO extends BaseDTO{
    private AmCommCrit auditCommonCriteria;

    public AmCommCrit getAuditCommonCriteria() {
        return auditCommonCriteria;
    }

    public void setAuditCommonCriteria(AmCommCrit auditCommonCriteria) {
        this.auditCommonCriteria = auditCommonCriteria;
    }
}
