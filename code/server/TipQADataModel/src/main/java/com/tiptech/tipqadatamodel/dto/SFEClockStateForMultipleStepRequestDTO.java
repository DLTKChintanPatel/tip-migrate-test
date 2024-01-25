// LINT_TAG 6BA4E02AA302883BA75E927FE9F83492459EACEB782A154FF96B285D38366B4D
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEClockStateForMultipleStepRequestDTO {
    private List<SFEClockRequestDTO> sfeClockMultipleStep;

    public List<SFEClockRequestDTO> getSfeClockMultipleStep() {
        return sfeClockMultipleStep;
    }

    public void setSfeClockMultipleStep(List<SFEClockRequestDTO> sfeClockMultipleStep) {
        this.sfeClockMultipleStep = sfeClockMultipleStep;
    }
}
