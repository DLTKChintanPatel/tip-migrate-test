/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class ChildBUDTO {
    private String childBU;

    public String getChildBU() {
        return childBU;
    }

    public void setChildBU(String childBU) {
        this.childBU = childBU;
    }

    public void updateObject(Object[] sub_record) {
        this.childBU = (String)sub_record[0];
         //To change body of generated methods, choose Tools | Templates.
    }
    
}
