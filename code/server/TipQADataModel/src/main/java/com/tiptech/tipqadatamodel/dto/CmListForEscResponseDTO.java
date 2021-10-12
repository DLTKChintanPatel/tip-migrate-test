// LINT_TAG D9B4ECD22676AF4DBB025B857F5897A2F8771237558F9A6E90B1F28C198982D7
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmRecord;

import java.util.List;

public class CmListForEscResponseDTO extends BaseDTO{
    private List<CmRecord> cmList;

    public List<CmRecord> getCmList() {
        return cmList;
    }

    public void setCmList(List<CmRecord> cmList) {
        this.cmList = cmList;
    }
}
