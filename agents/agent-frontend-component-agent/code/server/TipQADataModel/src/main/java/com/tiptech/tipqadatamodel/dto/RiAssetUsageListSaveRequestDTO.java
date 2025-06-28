// LINT_TAG 9C4E3FDBF8FDA6C6490FE92E40EBD0EE3E920A62F5DC67A0449EEE559FFCF924
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;

import java.util.List;

public class RiAssetUsageListSaveRequestDTO extends BaseRequestDTO {
    private List<RiResultToolUsage> riResultToolUsageList;

    public List<RiResultToolUsage> getRiResultToolUsageList() {
        return riResultToolUsageList;
    }

    public void setRiResultToolUsageList(List<RiResultToolUsage> riResultToolUsageList) {
        this.riResultToolUsageList = riResultToolUsageList;
    }
}
