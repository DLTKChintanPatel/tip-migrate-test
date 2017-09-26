package com.tiptech.tipqadatamodel.dto;

public class SrConfigurationResponseDTO {

     private long srConfigurationPk;
     private String businessUnit;
     private String srCategory;
     private long srCategoryRev;
     private String dfltIntQualContactApprvlGroup;
     private String dfltIntQualContactLoginId;
     private String message;
     
    public SrConfigurationResponseDTO() {
    }
   
    public long getSrConfigurationPk() {
        return this.srConfigurationPk;
    }
    
    public void setSrConfigurationPk(long srConfigurationPk) {
        this.srConfigurationPk = srConfigurationPk;
    }
    public String getDfltIntQualContactApprvlGroup() {
        return this.dfltIntQualContactApprvlGroup;
    }
    
    public void setDfltIntQualContactApprvlGroup(String dfltIntQualContactApprvlGroup) {
        this.dfltIntQualContactApprvlGroup = dfltIntQualContactApprvlGroup;
    }
    public String getDfltIntQualContactLoginId() {
        return this.dfltIntQualContactLoginId;
    }
    
    public void setDfltIntQualContactLoginId(String dfltIntQualContactLoginId) {
        this.dfltIntQualContactLoginId = dfltIntQualContactLoginId;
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
    
    public String getMessage() {
        return this.message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
}


