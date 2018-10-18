// LINT_TAG EDF98BF7717340381A9EC3C7BC663B3DEA15061A6655EF8B2FA2B1B61A7D4591
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtType;
import java.util.List;

/**
 *
 * @author rs
 */
public class getToolForBuCreateRequestDTO extends BaseDTO{
    
    private List<GtType> toolType;

    public List<GtType> getToolType() {
        return toolType;
    }

    public void setToolType(List<GtType> toolType) {
        this.toolType = toolType;
    }
}
