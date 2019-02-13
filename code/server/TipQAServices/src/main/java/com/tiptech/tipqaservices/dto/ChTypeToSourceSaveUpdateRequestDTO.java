// LINT_TAG 41482C79A2395F6DE089F26733F85FD1D15BBE49D1F67B43C02A572DD1DAA7AB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToSourceSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChTypeToSource> chTypeToSourceList;

    public List<ChTypeToSource> getChTypeToSourceList() {
        return chTypeToSourceList;
    }

    public void setChTypeToSourceList(List<ChTypeToSource> chTypeToSourceList) {
        this.chTypeToSourceList = chTypeToSourceList;
    }
}
