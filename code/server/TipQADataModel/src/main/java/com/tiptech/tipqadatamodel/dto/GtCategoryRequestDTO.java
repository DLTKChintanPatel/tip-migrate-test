// LINT_TAG B87A1B555749002A4B6402785EA87A62BAF5DBD6FEA4C24AE544B6C8299B68E3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class GtCategoryRequestDTO extends BaseDTO {

    private String category;
    private String categoryDesc;
    private String rStatus;
    private String businessUnit;
    private boolean isNew;

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getCategoryDesc() {
        return categoryDesc;
    }

    public void setCategoryDesc(String categoryDesc) {
        this.categoryDesc = categoryDesc;
    }

    public String getRStatus() {
        return rStatus;
    }

    public void setRStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    @Override
    public String toString() {
        return "GtCategoryRequestDTO{" + "category=" + category + ", categoryDesc=" + categoryDesc + ", rStatus=" + rStatus + ", businessUnit=" + businessUnit + ", isNew=" + isNew + '}';
    }

}
