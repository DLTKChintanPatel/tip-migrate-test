package com.tiptech.tipqadatamodel.dto;

public class SrConfigurationRequestDTO {

     private String businessUnit;
     private String srCategory;
     private long srCategoryRev;
     
    public SrConfigurationRequestDTO() {
    }
   
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getSrCategory() {
        return this.srCategory;
    }
    
    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }
    public long getSrCategoryRev() {
        return this.srCategoryRev;
    }
    
    public void setSrCategoryRev(long srCategoryRev) {
        this.srCategoryRev = srCategoryRev;
    }
    
}


