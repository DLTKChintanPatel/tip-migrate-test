// LINT_TAG 26C1AB64505208CF602093A65E23F47F39CA6F3D0A51B822B816687BF443CDDD
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;
import java.util.List;

public class ShopDataBatchForReportDTO {
    private String batchNumber;
    private String batchSerials;
    private BigDecimal quantity;
    private BigDecimal workorderQty;
    private List<DataSegmentTypeReportDTO> dataSegmentTypesDTO;
    private List<PieceLevelSerialDTO> pieceLevelSerialDTOList;

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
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
