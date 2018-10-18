// LINT_TAG A0209B365D583500698C0E18A98763545CCC9CEEAC59C6607D70EF3AACB5DB85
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
