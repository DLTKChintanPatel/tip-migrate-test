// LINT_TAG 171FDBB4E5C661C17876244F6D3645274691F72DF15F28B7CAA892F44E03F38B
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
