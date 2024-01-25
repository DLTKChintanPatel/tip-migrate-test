// LINT_TAG 906BD404E86C07445E362D7539CD609FBC3659D632181D9C8AB5B7B8DA6AC997
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SFEClockStateForMultipleStepResponseDTO extends BaseDTO {
    List<SFEClockDTO> sfeClockStateForMultipleStepList;

    public List<SFEClockDTO> getSfeClockStateForMultipleStepList() {
        return sfeClockStateForMultipleStepList;
    }

    public void setSfeClockStateForMultipleStepList(List<SFEClockDTO> sfeClockStateForMultipleStepList) {
        this.sfeClockStateForMultipleStepList = sfeClockStateForMultipleStepList;
    }
}
