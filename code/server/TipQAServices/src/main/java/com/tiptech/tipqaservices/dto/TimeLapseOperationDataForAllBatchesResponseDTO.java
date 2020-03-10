// LINT_TAG 1EDABF363A041C134027B239B19D557E6A4DD94E1212BBB6A86AEE4F680005B1

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.TimeLapseBatchSelectListRecordDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class TimeLapseOperationDataForAllBatchesResponseDTO extends BaseDTO{
    List <TimeLapseOperationDataResponseDTO> timeLapseOperationDataList;
    private String attribute;
    private long gOperationPk;
    private long gUiElementsPk;
    private List <TimeLapseBatchSelectListRecordDTO> timeLapseBatchSelectList;

    public List<TimeLapseOperationDataResponseDTO> getTimeLapseOperationDataList() {
        return timeLapseOperationDataList;
    }

    public void setTimeLapseOperationDataList(List<TimeLapseOperationDataResponseDTO> timeLapseOperationDataList) {
        this.timeLapseOperationDataList = timeLapseOperationDataList;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getgUiElementsPk() {
        return gUiElementsPk;
    }

    public void setgUiElementsPk(long gUiElementsPk) {
        this.gUiElementsPk = gUiElementsPk;
    }

    public List<TimeLapseBatchSelectListRecordDTO> getTimeLapseBatchSelectList() {
        return timeLapseBatchSelectList;
    }

    public void setTimeLapseBatchSelectList(List<TimeLapseBatchSelectListRecordDTO> timeLapseBatchSelectList) {
        this.timeLapseBatchSelectList = timeLapseBatchSelectList;
    }
}
