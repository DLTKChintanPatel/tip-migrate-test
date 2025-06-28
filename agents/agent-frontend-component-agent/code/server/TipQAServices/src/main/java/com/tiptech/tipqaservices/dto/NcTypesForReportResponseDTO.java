// LINT_TAG D943B4146AA8B4AF9646BE98BF4E6C0EBE8595C39E48B8A830377545C74B69D7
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
