// LINT_TAG 9DBEF237B53D1E44A229FFA5F10F0568935D047B57FF7E4B65D6226F7FA835AF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqTypesForReportResponseDTO extends BaseDTO {
    private List<String> activeApqTypes;
    private List<String> allApqTypes;

    public List<String> getActiveApqTypes() {
        return activeApqTypes;
    }

    public void setActiveApqTypes(List<String> activeApqTypes) {
        this.activeApqTypes = activeApqTypes;
    }

    public List<String> getAllApqTypes() {
        return allApqTypes;
    }

    public void setAllApqTypes(List<String> allApqTypes) {
        this.allApqTypes = allApqTypes;
    }
}
