// LINT_TAG CB7F45673E1EF4BD673E5880DC42E7BDFE4C5F631CBF845A1E6C75A598415B1B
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
    private String status;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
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
        return "GtCategoryRequestDTO{" + "category=" + category + ", categoryDesc=" + categoryDesc + ", status=" + status + ", businessUnit=" + businessUnit + ", isNew=" + isNew + '}';
    }

    
}
