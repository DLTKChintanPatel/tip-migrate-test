// LINT_TAG DF48B3AD4475321F9D32D92A93270693059DC4D8C8D2F6ADBE9FC4E2BD49F00B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SfeMultipleClockOnOffResponseDTO extends BaseDTO {
    List<SfeClockOnOffResponseDTO>sfeClockMultipleOnOffDataList;

    public List<SfeClockOnOffResponseDTO> getSfeClockMultipleOnOffDataList() {
        return sfeClockMultipleOnOffDataList;
    }

    public void setSfeClockMultipleOnOffDataList(List<SfeClockOnOffResponseDTO> sfeClockMultipleOnOffDataList) {
        this.sfeClockMultipleOnOffDataList = sfeClockMultipleOnOffDataList;
    }
}
