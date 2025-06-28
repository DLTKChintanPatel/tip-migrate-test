/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;


public class SnCustDataCalcHistDataMapper {
    
    @JsonProperty
    private String identifier;
    
    @JsonProperty
    private Long displayOrder;
    
    @JsonProperty
    private String finalChekbox;    //Don't correct this typo
    
    @JsonProperty
    private String retrievalMethod;
    
    @JsonProperty
    private String valueDesc;
    
    @JsonProperty
    private String formula;
    
    @JsonProperty
    private String measure;

    public SnCustDataCalcHistDataMapper() {
    }

    public String getIdentifier() {
        return identifier;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getFinalChekbox() {
        return finalChekbox;
    }

    public void setFinalChekbox(String finalChekbox) {
        this.finalChekbox = finalChekbox;
    }

    public String getRetrievalMethod() {
        return retrievalMethod;
    }

    public void setRetrievalMethod(String retrievalMethod) {
        this.retrievalMethod = retrievalMethod;
    }

    public String getValueDesc() {
        return valueDesc;
    }

    public void setValueDesc(String valueDesc) {
        this.valueDesc = valueDesc;
    }

    public String getFormula() {
        return formula;
    }

    public void setFormula(String formula) {
        this.formula = formula;
    }

    public String getMeasure() {
        return measure;
    }

    public void setMeasure(String measure) {
        this.measure = measure;
    }

    @Override
    public String toString() {
        return "SnCustDataCalcHistDataMapper{" + "identifier=" + identifier + ", displayOrder=" + displayOrder + ", finalChekbox=" + finalChekbox + ", retrievalMethod=" + retrievalMethod + ", valueDesc=" + valueDesc + ", formula=" + formula + ", measure=" + measure + '}';
    }
    
}
