// LINT_TAG 418D5F5019DFC4A7DCC93361F4F0C4C76AD5EE854B2EBA04E39182D3EFBC3435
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
