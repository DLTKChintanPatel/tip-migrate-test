// LINT_TAG 13278D63D188D65F5462B0F9665D23FE487901540574C95CFA46935F42500738
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DataSegmentSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class DataSegmentOverrideResponseDTO extends BaseDTO {
    private List<DataSegmentSupOverride> dataSegmentSupOverrideList;

    public List<DataSegmentSupOverride> getDataSegmentSupOverrideList() {
        return dataSegmentSupOverrideList;
    }

    public void setDataSegmentSupOverrideList(List<DataSegmentSupOverride> dataSegmentSupOverrideList) {
        this.dataSegmentSupOverrideList = dataSegmentSupOverrideList;
    }
}
