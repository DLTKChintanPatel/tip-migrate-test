// LINT_TAG C1A03E226ACD8BCF65B9ECBBC37F5E4FDB429F397D189731004158F133E1C0AA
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
