// LINT_TAG 36BEE1E00D1BE6E93B0B096CE3E7141E21E512EB3FA8B5EFDECC40368F6CCE99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.GLocToBinLocRel;

/**
 *
 * @author rs
 */
public class LocCodeBinRelDTO extends GLocToBinLocRel {
    
    private String description;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

}
