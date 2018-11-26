// LINT_TAG 118DEF97EB83809BBD489EAE64E47944D9386B0C75B846A6061282DFBFD17B18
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
