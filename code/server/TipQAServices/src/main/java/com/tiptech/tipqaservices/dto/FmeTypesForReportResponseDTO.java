// LINT_TAG 447067A935C6B4EF433AC1D092B0449B4C53D9EC63E9089EF3561F43DD863A0F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeTypesForReportResponseDTO extends BaseDTO {
    private List<String> activeFmeTypes;
    private List<String> allFmeTypes;

    public List<String> getActiveFmeTypes() {
        return activeFmeTypes;
    }

    public void setActiveFmeTypes(List<String> activeFmeTypes) {
        this.activeFmeTypes = activeFmeTypes;
    }

    public List<String> getAllFmeTypes() {
        return allFmeTypes;
    }

    public void setAllFmeTypes(List<String> allFmeTypes) {
        this.allFmeTypes = allFmeTypes;
    }
}
