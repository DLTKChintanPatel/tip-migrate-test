// LINT_TAG AD4987133FC3741F7D5445D3447F0C320A8CF1E3671B12018CF14317C9874FC0
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;
import java.util.List;

public class ShopDataBatchForReportDTO {
    private String batchNumber;
    private String batchSerials;
    private Long quantity;
    private BigDecimal workorderQty;
    private List<DataSegmentTypeReportDTO> dataSegmentTypesDTO;

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public BigDecimal getWorkorderQty() {
        return workorderQty;
    }

    public void setWorkorderQty(BigDecimal workorderQty) {
        this.workorderQty = workorderQty;
    }

    public String getBatchSerials() {
        return batchSerials;
    }

    public void setBatchSerials(String batchSerials) {
        this.batchSerials = batchSerials;
    }

    public List<DataSegmentTypeReportDTO> getDataSegmentTypesDTO() {
        return dataSegmentTypesDTO;
    }

    public void setDataSegmentTypesDTO(List<DataSegmentTypeReportDTO> dataSegmentTypesDTO) {
        this.dataSegmentTypesDTO = dataSegmentTypesDTO;
    }
}
