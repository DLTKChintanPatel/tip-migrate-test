/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;


public class SrQicWeights implements java.io.Serializable{
    
    private String qicCode;
    private Long qicWeight;
    private String businessUnit;
    private String srCategory;

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
    }

    public Long getQicWeight() {
        return qicWeight == null ? 0 : qicWeight;
    }

    public void setQicWeight(Long qicWeight) {
        this.qicWeight = qicWeight;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }
}
