// LINT_TAG 7A561AD3E2A335E29B484026A25EDB5E2802D1758D05C98ADCB6832A7383567A
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class AllowedBusinessUnitList extends BaseDTO{
    private List<String> businessUnitList;

    public List<String> getBusinessUnitList() {
        return businessUnitList;
    }

    public void setBusinessUnitList(List<String> businessUnitList) {
        this.businessUnitList = businessUnitList;
    }
}
