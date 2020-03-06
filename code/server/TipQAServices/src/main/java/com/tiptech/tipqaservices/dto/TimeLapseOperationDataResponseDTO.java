// LINT_TAG ED50DD08037BA563D5FEBD937615C1CE9A85AF2A90DB413479F301652FCEA419
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;
import java.util.List;

public class TimeLapseOperationDataResponseDTO extends BaseDTO{
    private TimeLapseOperationDataRowDTO dateTimeRow;
    private List<TimeLapseOperationDataRowDTO> gridRows;
    @JsonSerialize( using = JsonDateDetailedSerializer.class )
    @JsonDeserialize( using = JsonDateDetailedDeserializer.class )
    private Date completionDate;
    private String attribute;
    private long gOperationPk;
    private long gUiElementsPk;
    private String batchNumber;
    private String opCollectionBatchNumber;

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
    

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public TimeLapseOperationDataRowDTO getDateTimeRow() {
        return dateTimeRow;
    }

    public void setDateTimeRow(TimeLapseOperationDataRowDTO dateTimeRow) {
        this.dateTimeRow = dateTimeRow;
    }

    public List<TimeLapseOperationDataRowDTO> getGridRows() {
        return gridRows;
    }

    public void setGridRows(List<TimeLapseOperationDataRowDTO> gridRows) {
        this.gridRows = gridRows;
    }

    public Date getCompletionDate() {
        return completionDate;
    }

    public void setCompletionDate(Date completionDate) {
        this.completionDate = completionDate;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getOpCollectionBatchNumber() {
        return opCollectionBatchNumber;
    }

    public void setOpCollectionBatchNumber(String opCollectionBatchNumber) {
        this.opCollectionBatchNumber = opCollectionBatchNumber;
    }
}
