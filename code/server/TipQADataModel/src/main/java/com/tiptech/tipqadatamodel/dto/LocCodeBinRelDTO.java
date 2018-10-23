// LINT_TAG A7414D7C849724FAB7AB97E3BA22EE4D473FF515427FC0225E623DDC6F824972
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
