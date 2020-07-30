// LINT_TAG 8E9B1B29563EDF0CE663B2C333D9BCAC1F5CBD9E06600A950C578B760428BF62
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
