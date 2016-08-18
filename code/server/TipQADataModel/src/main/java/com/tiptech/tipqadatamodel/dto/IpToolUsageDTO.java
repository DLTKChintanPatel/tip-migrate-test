package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class IpToolUsageDTO {
    private String toolNum;
    private String toolNumDesc;
    private String businessUnit;
    private String critCode;
    private Long ipsn;
     
    public IpToolUsageDTO(Object[] queryResult){
        this.toolNum = (String)queryResult[0];
        this.toolNumDesc = (String)queryResult[1];
        this.businessUnit = (String)queryResult[2];
        this.critCode = (String)queryResult[3];
        this.ipsn = ((BigDecimal)queryResult[4]).longValueExact();
    }    

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
    
    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
    
    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }
}