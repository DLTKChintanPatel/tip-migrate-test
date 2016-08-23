package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class StandardDispRequestDTO extends BaseDTO{

    private String businessUnit;
    private String masterBusinessUnit;
    private boolean useNcFactoryRelationship;
    private String factoryCode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }    

    public boolean isUseNcFactoryRelationship() {
        return useNcFactoryRelationship;
    }

    public void setUseNcFactoryRelationship(boolean useNcFactoryRelationship) {
        this.useNcFactoryRelationship = useNcFactoryRelationship;
    }
    
    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }
}
