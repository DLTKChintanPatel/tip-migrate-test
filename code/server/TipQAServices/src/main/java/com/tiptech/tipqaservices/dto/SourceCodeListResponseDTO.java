// LINT_TAG 5552237C65F4489CAB72151B64E0410D793073EA6D59A786E1ADEC7ECC405F26
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SourceCodeListResponseDTO extends BaseDTO{
    private List<ChSource> sourceList;

    public void setSourceList(List<ChSource> sourceList) {
        this.sourceList = sourceList;
    }

    public List<ChSource> getSourceList() {
        return sourceList;
    }
}
