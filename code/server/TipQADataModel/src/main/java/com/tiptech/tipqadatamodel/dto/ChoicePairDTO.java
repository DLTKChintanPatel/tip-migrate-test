// LINT_TAG 3DB14B1B899C6D5B9BFC9A71CC843D84F60E377C78436D8B8A84461B151B81BA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class ChoicePairDTO {

    private String value;
    private String displayKey;

    public ChoicePairDTO() {
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    @Override
    public String toString() {
        return "ChoicePairDTO{" + "value=" + value + ", displayKey=" + displayKey + '}';
    }

}
