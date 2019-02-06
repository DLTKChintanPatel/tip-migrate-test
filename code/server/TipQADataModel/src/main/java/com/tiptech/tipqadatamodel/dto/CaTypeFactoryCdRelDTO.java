// LINT_TAG F2323EA6CD23701AB6D28146B717A8B0E74276C161BC4EDCFFEB341312C439FC
package com.tiptech.tipqadatamodel.dto;

public class CaTypeFactoryCdRelDTO {

    private long caTypeFactoryCodeRelPk;
    private String caType;
    private String factoryCode;
    private String factoryDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getCaTypeFactoryCodeRelPk() {
        return this.caTypeFactoryCodeRelPk;
    }
    
    public void setCaTypeFactoryCodeRelPk(long caTypeFactoryCodeRelPk) {
        this.caTypeFactoryCodeRelPk = caTypeFactoryCodeRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getFactoryCode() {
        return this.factoryCode;
    }
    
    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getFactoryDesc() {
        return factoryDesc;
    }

    public void setFactoryDesc(String factoryDesc) {
        this.factoryDesc = factoryDesc;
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
        return "CaTypeFactoryCdRelDTO{" + "caTypeFactoryCodeRelPk=" + caTypeFactoryCodeRelPk + ", caType=" + caType + ", factoryCode=" + factoryCode + ", factoryDesc=" + factoryDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }
    
    
}


