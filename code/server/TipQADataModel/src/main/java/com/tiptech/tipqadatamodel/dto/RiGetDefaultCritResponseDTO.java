// LINT_TAG 87C32FFFD71B9CF2ACB66C6F1F14ED631951FBEE730555C7B9465D9DA49FAD00
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;

/**
 *
 * @author rs
 */
public class RiGetDefaultCritResponseDTO extends BaseDTO{
    private RiCriteria criteria;

    public RiCriteria getCriteria() {
        return criteria;
    }

    public void setCriteria(RiCriteria criteria) {
        this.criteria = criteria;
    }
}
