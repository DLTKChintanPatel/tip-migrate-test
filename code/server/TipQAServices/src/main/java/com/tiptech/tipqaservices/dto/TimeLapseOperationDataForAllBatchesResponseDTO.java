// LINT_TAG 4DA41A6F2D8A422078636A0E198198BF1B1992F4BA1D9385A922F92B889C5DC4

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
