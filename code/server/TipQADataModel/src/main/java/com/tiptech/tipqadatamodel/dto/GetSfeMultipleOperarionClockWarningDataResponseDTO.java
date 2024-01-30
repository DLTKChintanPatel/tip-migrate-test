// LINT_TAG 4A0B52B27506AF80D8C44FF39BC6F903F83710251F745D41935D08E0052B785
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
