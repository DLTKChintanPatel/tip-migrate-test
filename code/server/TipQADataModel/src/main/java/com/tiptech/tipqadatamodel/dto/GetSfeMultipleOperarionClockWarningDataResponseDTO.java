// LINT_TAG 99802AAE8C29CF6F10221992479E7414A87A76AFC533B65F3361E0C93D19FF52
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GetSfeMultipleOperarionClockWarningDataResponseDTO extends BaseDTO {
    private List<SfeClockSubDTO> sfeClockData;

    public List<SfeClockSubDTO> getSfeClockData() {
        return sfeClockData;
    }

    public void setSfeClockData(List<SfeClockSubDTO> sfeClockData) {
        this.sfeClockData = sfeClockData;
    }


}
