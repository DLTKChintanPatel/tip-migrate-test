// LINT_TAG F0B799230E41BCD07E8E5B21BA7ED660867C5355A67591E84E9E27F273A0CEAB
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class ShopDataBatchForReportDTO {
    String batchNumber;
    private List<DataSegmentTypeReportDTO> dataSegmentTypesDTO;

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public List<DataSegmentTypeReportDTO> getDataSegmentTypesDTO() {
        return dataSegmentTypesDTO;
    }

    public void setDataSegmentTypesDTO(List<DataSegmentTypeReportDTO> dataSegmentTypesDTO) {
        this.dataSegmentTypesDTO = dataSegmentTypesDTO;
    }
}
