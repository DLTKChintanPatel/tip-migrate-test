// LINT_TAG 142AAF1C4E27FF415DD9592E950F45F4373B9DE0195A8EE7EDA1F07D2976628A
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
