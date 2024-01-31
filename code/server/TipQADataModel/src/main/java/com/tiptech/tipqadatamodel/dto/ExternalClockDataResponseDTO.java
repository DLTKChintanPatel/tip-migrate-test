// LINT_TAG FAF7B54045D8A3A9C43473F62BCF2ED5C302B43F2A4727FB3ACEF134BB1C167C
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ExternalClockData;
import com.tiptech.tipqadatamodel.dto.SfeClockRetDTO;

import java.util.List;

public class ExternalClockDataResponseDTO extends BaseDTO {
    private List<ExternalClockData> externalClockData;

    private List<SfeClockRetDTO> sfeClockData;

    public List<ExternalClockData> getExternalClockData() {
        return externalClockData;
    }

    public void setExternalClockData(List<ExternalClockData> externalClockData) {
        this.externalClockData = externalClockData;
    }

    public List<SfeClockRetDTO> getSfeClockData() {
        return sfeClockData;
    }

    public void setSfeClockData(List<SfeClockRetDTO> sfeClockData) {
        this.sfeClockData = sfeClockData;
    }
}
