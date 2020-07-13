// LINT_TAG BFF1213AD6ED9A335BCF448B50CF4B37E07E86D43DE27797B802747630B96729
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetGroupManagementWoListRequestDTO  extends BaseRequestDTO {
    private String groupNumber;
    private String businessUnit;


    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
