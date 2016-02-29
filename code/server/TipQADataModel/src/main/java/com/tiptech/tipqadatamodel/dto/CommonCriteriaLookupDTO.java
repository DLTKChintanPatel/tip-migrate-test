//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

public class CommonCriteriaLookupDTO extends BaseDTO{

    private String critCode;
    private String critDesc;
    private String businessUnit;
    
    public CommonCriteriaLookupDTO(Object[] queryResult){
        this.critCode = (String)queryResult[0];
        this.critDesc = (String)queryResult[1];
        this.businessUnit = (String)queryResult[2];                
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
