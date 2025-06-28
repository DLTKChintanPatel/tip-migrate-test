/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;

/**
 *
 * @author prashant
 */
public class QueryTypeDTO extends BaseDTO implements Serializable{
    private String qType;
    private String displayName;

    public QueryTypeDTO(String qType, String displayKey) {
        this.qType = qType;
        this.displayName = displayKey;
    }
    
    public String getqType() {
        return qType;
    }

    public void setqType(String qType) {
        this.qType = qType;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }
    
    
}
