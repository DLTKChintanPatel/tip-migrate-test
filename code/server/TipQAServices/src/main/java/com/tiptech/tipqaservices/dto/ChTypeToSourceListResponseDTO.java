// LINT_TAG 419414F1E429D746E4A51D351B857759B6B7B3631134E6C23986DBD457CF82CE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToSourceDTO;

import java.util.List;

public class ChTypeToSourceListResponseDTO extends BaseDTO {
    List<ChTypeToSourceDTO> chTypeToSourceList;

    public List<ChTypeToSourceDTO> getChTypeToSourceList() {
        return chTypeToSourceList;
    }

    public void setChTypeToSourceList(List<ChTypeToSourceDTO> chTypeToSourceList) {
        this.chTypeToSourceList = chTypeToSourceList;
    }
}
