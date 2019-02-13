// LINT_TAG C3CCAB29894317252D05E533E98A76DD2E562032623C79CCA39201DC3B4001CE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProcessReportTypeListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
