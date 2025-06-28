// LINT_TAG 628A06F422DE4A3B484DE159EA2E5DB9AE994051644A5C593397CF9F651E2570
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCriteria;

/**
 *
 * @author rs
 */
public class AuditSpecificCriteriaUpdateResponseDTO extends BaseDTO{
    private AmCriteria amCriteria;

    public AmCriteria getAmCriteria() {
        return amCriteria;
    }

    public void setAmCriteria(AmCriteria amCriteria) {
        this.amCriteria = amCriteria;
    }
}
