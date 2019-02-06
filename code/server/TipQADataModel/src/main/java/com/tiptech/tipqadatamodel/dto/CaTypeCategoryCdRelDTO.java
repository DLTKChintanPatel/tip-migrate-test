// LINT_TAG 78CB1C254FCEC06D9C670632CC8A7E32B958FEB8FAF1715D9C13667E07B0F246
     // LINT_TAG 19543B5E972CFEAF3B03A44C952DF350BCBF03A45D5FD4209C0F5004A3FBE53C
package com.tiptech.tipqadatamodel.dto;

public class CaTypeCategoryCdRelDTO  {

    private long caTypeCategoryCdRelPk;
    private String caType;
    private String caCategory;
    private String categoryDesc;
    private String businessUnit;
    private String origBusinessUnit;
   
    public long getCaTypeCategoryCdRelPk() {
        return this.caTypeCategoryCdRelPk;
    }
    
    public void setCaTypeCategoryCdRelPk(long caTypeCategoryCdRelPk) {
        this.caTypeCategoryCdRelPk = caTypeCategoryCdRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getCaCategory() {
        return this.caCategory;
    }
    
    public void setCaCategory(String caCategory) {
        this.caCategory = caCategory;
    }

    public String getCategoryDesc() {
        return categoryDesc;
    }

    public void setCategoryDesc(String categoryDesc) {
        this.categoryDesc = categoryDesc;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getOrigBusinessUnit() {
        return this.origBusinessUnit;
    }
    
    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    @Override
    public String toString() {
        return "CaTypeCategoryCdRelDTO{" + "caTypeCategoryCdRelPk=" + caTypeCategoryCdRelPk + ", caType=" + caType + ", caCategory=" + caCategory + ", categoryDesc=" + categoryDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }

    


}


