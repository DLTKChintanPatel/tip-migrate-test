// LINT_TAG 7271524200227B8016F040B99C0F42AC163515E162214D7159557332E6D0AEB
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
