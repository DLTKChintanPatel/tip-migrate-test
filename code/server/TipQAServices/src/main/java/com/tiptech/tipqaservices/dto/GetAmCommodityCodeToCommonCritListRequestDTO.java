// LINT_TAG 28346205ED54906831590183CD8D21439CB6D096E3EC2BB944E4EED20AA7B632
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
public class GetAmCommodityCodeToCommonCritListRequestDTO {
    private String commRef;
    private String businessUnit;
    private String parentBusinessUnit;
    private String allowQueryLbuCodeMaint;
    private boolean activatedCriterias;
    private boolean getAllRecords;
    private Boolean queryLbu = false;

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public String getCommRef() {
        return commRef;
    }

    public void setCommRef(String commRef) {
        this.commRef = commRef;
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

    public boolean isActivatedCriterias() {
        return activatedCriterias;
    }

    public void setActivatedCriterias(boolean activatedCriterias) {
        this.activatedCriterias = activatedCriterias;
    }

    public boolean isGetAllRecords() {
        return getAllRecords;
    }

    public void setGetAllRecords(boolean getAllRecords) {
        this.getAllRecords = getAllRecords;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Get AM Commodity Code to Common Criteria List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
