// LINT_TAG A20D8C59FC1099B1AE2D8E1AB596BF265D9F54E85279BAAC0EB21418390B56FB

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
