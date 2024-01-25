// LINT_TAG 9DBEF237B53D1E44A229FFA5F10F0568935D047B57FF7E4B65D6226F7FA835AF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskTypesForReportResponseDTO extends BaseDTO {
    private List<String> activeRskTypes;
    private List<String> allRskTypes;

    public List<String> getActiveRskTypes() {
        return activeRskTypes;
    }

    public void setActiveRskTypes(List<String> activeRskTypes) {
        this.activeRskTypes = activeRskTypes;
    }

    public List<String> getAllRskTypes() {
        return allRskTypes;
    }

    public void setAllRskTypes(List<String> allRskTypes) {
        this.allRskTypes = allRskTypes;
    }
}
