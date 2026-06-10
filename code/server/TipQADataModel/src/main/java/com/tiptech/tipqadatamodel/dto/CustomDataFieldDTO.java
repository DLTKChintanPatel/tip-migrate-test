// LINT_TAG 649D75D8816C0D18A40177FFD19D5F41D54D223B7F96E0A83C11F7537B9108B6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class CustomDataFieldDTO {

    private String elementId;
    private String displayName;
    private String dataType;

    public CustomDataFieldDTO() {
    }

    public CustomDataFieldDTO(String elementId, String displayName) {
        this.elementId = elementId;
        this.displayName = displayName;
    }

    public CustomDataFieldDTO(String elementId, String displayName, String dataType) {
        this.elementId = elementId;
        this.displayName = displayName;
        this.dataType = dataType;
    }

    public String getElementId() {
        return elementId;
    }

    public void setElementId(String elementId) {
        this.elementId = elementId;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    public String getDataType() {
        return dataType;
    }

    public void setDataType(String dataType) {
        this.dataType = dataType;
    }

}
