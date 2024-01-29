// LINT_TAG 5C4DA198484303EEBCF06FD37A083D1793C141F2AA80B1C08DDFF12BDA30A972
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmTypesForReportResponseDTO extends BaseDTO {
    private List<String> activeCmTypes;
    private List<String> allCmTypes;

    public List<String> getActiveCmTypes() {
        return activeCmTypes;
    }

    public void setActiveCmTypes(List<String> activeCmTypes) {
        this.activeCmTypes = activeCmTypes;
    }

    public List<String> getAllCmTypes() {
        return allCmTypes;
    }

    public void setAllCmTypes(List<String> allCmTypes) {
        this.allCmTypes = allCmTypes;
    }
}
