// LINT_TAG 62D9D5295FE51236E8938C8F4A6DF2559CE497ABB278A51E3CF0768015E327BA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class GetCommodityCodesRequestDTO {
    private String commodityCode;
    private String description;
    private String businessUnit;
    private String parentBusinessUnit;
    private String allowQueryLbuCodeMaint;
    private boolean usingChildren;
    private Boolean queryLbu = false;
    private boolean includeInactive;

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getParentBusinessUnit() {
        return parentBusinessUnit;
    }

    public void setParentBusinessUnit(String parentBusinessUnit) {
        this.parentBusinessUnit = parentBusinessUnit;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String allowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = allowQueryLbuCodeMaint;
    }

    public boolean isUsingChildren() {
        return usingChildren;
    }

    public void setUsingChildren(boolean usingChildren) {
        this.usingChildren = usingChildren;
    }

    public boolean getIncludeInactive() {
        return includeInactive;
    }

    public void setIncludeInactive(boolean includeInactive) {
        this.includeInactive = includeInactive;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getBusinessUnit() == null) {
//            String message = "Get Commodity Codes request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
//            throw new IllegalArgumentException(message);
//        } 
        result = true;
        
        return result;
    }
    
}
