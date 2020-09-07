// LINT_TAG 4665CD2F691EF97970D8B92A5675E55BCC14C6A26F155810C4073BA5972B6256
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ExistingCriteriaRequestDTO extends BaseRequestDTO {
    private String toolNum;
    private String businessUnit;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
