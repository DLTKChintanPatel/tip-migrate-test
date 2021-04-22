// LINT_TAG 1C1D5E81D9501992E80A438545FCD7EA8F209BF4BED5E0A20C19CC27CF635C15
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class ShopDataBatchForReportDTO {
    private String batchNumber;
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
