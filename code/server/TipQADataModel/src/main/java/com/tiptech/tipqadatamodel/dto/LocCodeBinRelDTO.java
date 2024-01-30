// LINT_TAG 2F1607FB32AACF7FDB891E29577B86CE2EB31BBD4CC3644E15BB6347A2770A92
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
