/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class SnCustDataCalcHistMapper {

    @JsonProperty
    private List<SnCustDataCalcHistDataMapper> customGrid;

    public SnCustDataCalcHistMapper() {
    }

    public List<SnCustDataCalcHistDataMapper> getCustomGrid() {
        return customGrid;
    }

    public void setCustomGrid(List<SnCustDataCalcHistDataMapper> customGrid) {
        this.customGrid = customGrid;
    }

    @Override
    public String toString() {
        return "SnCustDataCalcHistMapper{" + "customGrid=" + customGrid + '}';
    }
    
}
