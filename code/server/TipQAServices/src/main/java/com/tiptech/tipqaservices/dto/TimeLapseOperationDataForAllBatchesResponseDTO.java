// LINT_TAG DF1DE8DC65B0187B921275E0AC5B68799567C6CFA47B2D9CCD481DFAF3A64CDB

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

    @Override
    public String toString() {
        return "TimeLapseOperationDataForAllBatchesResponseDTO{" +
                "timeLapseOperationDataList=" + timeLapseOperationDataList +
                ", attribute='" + attribute + '\'' +
                ", gOperationPk=" + gOperationPk +
                ", gUiElementsPk=" + gUiElementsPk +
                ", timeLapseBatchSelectList=" + timeLapseBatchSelectList +
                '}';
    }
}
