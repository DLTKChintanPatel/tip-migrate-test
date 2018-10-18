// LINT_TAG A3730CF8F167ECF0367A87C986A0026626A7CE4A8ADF16E2B9ABB970B0095ACA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GFactoryCode;

/**
 *
 * @author rs
 */
public class FactoryCodeUpdateResponseDTO extends BaseDTO{
    private GFactoryCode factoryRecord;

    public GFactoryCode getFactoryRecord() {
        return factoryRecord;
    }

    public void setFactoryRecord(GFactoryCode factoryRecord) {
        this.factoryRecord = factoryRecord;
    }
}
