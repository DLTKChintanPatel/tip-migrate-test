// LINT_TAG 1B1217D3B619C0E518558B19AADE8A9CFF2EFDCB79389B193B21CC8448AF6749
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GetSfeMultipleOperarionClockWarningDataResponseDTO extends BaseDTO{
    private List<SfeMultipleOperationClockOnWarningDTO> sfeClockData;

    public List<SfeMultipleOperationClockOnWarningDTO> getSfeClockData() {
        return sfeClockData;
    }

    public void setSfeClockData(List<SfeMultipleOperationClockOnWarningDTO> sfeClockData) {
        this.sfeClockData = sfeClockData;
    }


}
