// LINT_TAG 83BF17675687E03C8E2277CC37566B7E2F4C01CD89E9659420FD505E0295D52F
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class GetToolsForLabelRequestDTO {

    private List<String> toolNums;
    private String businessUnit;

    public List<String> getToolNums() {
        return toolNums;
    }

    public void setToolNums(List<String> toolNums) {
        this.toolNums = toolNums;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
