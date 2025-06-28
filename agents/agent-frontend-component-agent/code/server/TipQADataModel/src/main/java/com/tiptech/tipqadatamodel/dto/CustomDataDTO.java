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
public class CustomDataDTO {

    private String name;
    private String displayName;
    private Object customValue;

    public CustomDataDTO() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    public Object getCustomValue() {
        return customValue;
    }

    public void setCustomValue(Object customValue) {
        this.customValue = customValue;
    }

}
