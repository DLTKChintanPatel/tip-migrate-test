// LINT_TAG 9C271E632C003542BF7BD8804157D0035405A5621F9C8FEB4052AE78F226AFB4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class NcTypesForReportResponseDTO extends BaseDTO{
    private List<String> activeNcTypes;
    private List<String> allNcTypes;

    public List<String> getActiveNcTypes() {
        return activeNcTypes;
    }

    public void setActiveNcTypes(List<String> activeNcTypes) {
        this.activeNcTypes = activeNcTypes;
    }

    public List<String> getAllNcTypes() {
        return allNcTypes;
    }

    public void setAllNcTypes(List<String> allNcTypes) {
        this.allNcTypes = allNcTypes;
    }

}
