// LINT_TAG 1C394EB782895AF2D44A64E64DA5DB9C583BE1296B4D4E5F71D16E94440823CB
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
