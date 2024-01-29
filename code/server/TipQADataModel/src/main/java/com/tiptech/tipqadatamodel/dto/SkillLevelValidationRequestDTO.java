// LINT_TAG A83A37939B0EC15A8CFD58525F63E424BF0ECE24C3BC1E469C980745D2301A35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class SkillLevelValidationRequestDTO extends BaseRequestDTO{
    private String value;
    private Long valueSn;
    private String valueType;

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public Long getValueSn() {
        return valueSn;
    }

    public void setValueSn(Long valueSn) {
        this.valueSn = valueSn;
    }

    public String getValueType() {
        return valueType;
    }

    public void setValueType(String valueType) {
        this.valueType = valueType;
    }
}
