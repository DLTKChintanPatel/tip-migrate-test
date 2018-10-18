// LINT_TAG 289B420DA29AB482DD942F9123B29A60880BAFA2B3A39EDF1A32DA80C15D6832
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
