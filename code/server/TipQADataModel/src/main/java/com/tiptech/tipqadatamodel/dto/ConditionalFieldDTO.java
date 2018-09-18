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
public class ConditionalFieldDTO {

    private String id;
    private String displayKey;
    private String opGroupName;

    public ConditionalFieldDTO() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public String getOpGroupName() {
        return opGroupName;
    }

    public void setOpGroupName(String opGroupName) {
        this.opGroupName = opGroupName;
    }

}
