// LINT_TAG AEF59100EE484B56E4353D18D1B59B704249D1B19D0DEFB014520E09053D43FB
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
