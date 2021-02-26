// LINT_TAG 5B7B08DCA96F866A2C5159BF93A4B8977F5E90239F74CDC2B20371C8C8AC9064
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TcLowerLevelListsForMassCompleteResponseDTO extends BaseDTO {
    private List<TcGetResponseDTO> tcDetailListForUpperLevel;

    public List<TcGetResponseDTO> getTcDetailListForUpperLevel() {
        return tcDetailListForUpperLevel;
    }

    public void setTcDetailListForUpperLevel(List<TcGetResponseDTO> tcDetailListForUpperLevel) {
        this.tcDetailListForUpperLevel = tcDetailListForUpperLevel;
    }
}
