// LINT_TAG 743A07C8D6AC130603D9E0773037D160BD1DC542AEE1D221A20F62FCA6292A90
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class FindFormAssetNumberResponseDTO extends BaseDTO {

    private List<GtMaster> gtMasterList;

    public FindFormAssetNumberResponseDTO() {
    }

    public List<GtMaster> getGtMasterList() {
        return gtMasterList;
    }

    public void setGtMasterList(List<GtMaster> gtMasterList) {
        this.gtMasterList = gtMasterList;
    }
}
