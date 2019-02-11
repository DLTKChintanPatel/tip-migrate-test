// LINT_TAG 1B19C3EA9C9C899C82DAC3D8B4D2DEE97364BE31185712BC0E3A0DA3F826FB4C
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
