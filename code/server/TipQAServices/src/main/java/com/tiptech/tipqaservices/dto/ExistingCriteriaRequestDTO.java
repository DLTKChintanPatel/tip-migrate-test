// LINT_TAG 56CA4F8A6A556E085DC05C83B61174E00E0688C680E9E9735F3E7E0AAB41307E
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
