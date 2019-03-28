// LINT_TAG C433FECF7711F105701BC4B50CC25BFBA5D0D84F68EDFEF448DF62AC6BF74F76

package com.tiptech.tipqadatamodel.dto;


public class GtIntervalResultRequestDTO extends BaseRequestDTO{
    
    private String toolNum;
    private String intervalType;
    private String businessUnit;
    
    public String getToolNum() {
        return this.toolNum;
    }
    
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
    
    public String getIntervalType() {
        return this.intervalType;
    }
    
    public void setIntervalType(String intervalType) {
        this.intervalType = intervalType;
    }
    
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
