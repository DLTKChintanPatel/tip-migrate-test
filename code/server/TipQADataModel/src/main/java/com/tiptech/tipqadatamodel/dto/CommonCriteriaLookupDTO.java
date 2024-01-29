//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class CommonCriteriaLookupDTO extends BaseDTO{

    private String critCode;
    private String critDesc;
    private String businessUnit;
    private Long critRev; 
    public CommonCriteriaLookupDTO(Object[] queryResult){
        this.critCode = (String)queryResult[0];
        this.critDesc = (String)queryResult[1];
        this.businessUnit = (String)queryResult[2];
        if (queryResult[3] != null) {
            this.critRev = ((BigDecimal)queryResult[3]).longValueExact();
        }
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }
    
    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }


    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
