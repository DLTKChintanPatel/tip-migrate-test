// LINT_TAG 5F2529A2233528270FE66128DE98C07B7E04A77DAB6531D41E20861AADA32BE2
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;
import java.util.List;

public class ShopDataBatchForReportDTO {
    private String batchNumber;
    private String batchSerials;
    private Long quantity;
    private BigDecimal workorderQty;
    private List<DataSegmentTypeReportDTO> dataSegmentTypesDTO;
    private List<PieceLevelSerialDTO> pieceLevelSerialDTOList;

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

    public List<PieceLevelSerialDTO> getPieceLevelSerialDTOList() {
        return pieceLevelSerialDTOList;
    }

    public void setPieceLevelSerialDTOList(List<PieceLevelSerialDTO> pieceLevelSerialDTOList) {
        this.pieceLevelSerialDTOList = pieceLevelSerialDTOList;
    }
}
