// LINT_TAG EC7643520FE304C238BC6C6CB56B1EBAF54B3466C15CD3DD9214BA1AAAB01D42
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GetSfeMultipleOperarionClockWarningDataResponseDTO extends BaseDTO{
    private List<SfeClockSubDTO> sfeClockData;

    public List<SfeClockSubDTO> getSfeClockData() {
        return sfeClockData;
    }

    public void setSfeClockData(List<SfeClockSubDTO> sfeClockData) {
        this.sfeClockData = sfeClockData;
    }


}
