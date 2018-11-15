// LINT_TAG 76C1E0890253E499FD87BBE08DF6BB3CA7158CE5BCDE3499E6914BE32AC29C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmType;

/**
 *
 * @author rs
 */
public class AmTypeUpdateSaveResponseDTO extends BaseDTO{
    private AmType amType;

    public AmType getAmType() {
        return amType;
    }

    public void setAmType(AmType amType) {
        this.amType = amType;
    }
}
