// LINT_TAG 7CFC384F082884894D1C3603307F5C62A4298D14533C6757F055D958D6743B11
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;

public class TcGetLowerRequestDTO {
    private long ulsn;
    private BigDecimal ulRev;
    private String serialNumber;
    private String partNumber;
    private String traceBySerialNumber;
    private String businessUnit;
    private String workOrder;
    private String inventoryItemNumber;
    private String lotCode;
    private String heatCode;
    private String dateCode;
    private String traceCode;
    private String receiverNumber;
    private String rStatus;
    private Long ipsn;

    public TcGetLowerRequestDTO() {

    }

    public TcGetLowerRequestDTO(long ulsn) {
        this.ulsn = ulsn;
    }

    public TcGetLowerRequestDTO(long ulsn, String rStatus) {
        this.ulsn = ulsn;
        this.rStatus = rStatus;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public boolean validate() throws Exception {
        boolean result = false;
        if(businessUnit == null) {
            StringBuilder message = new StringBuilder(500);
            message.append("Traceable Configuration request expects a value for BU")
                    .append(StringHelper.NEWLINE)
                    .append("Received the values :")
                    .append(StringHelper.NEWLINE)
                    .append("Business Unit : ")
                    .append(this.businessUnit)
                    .append(StringHelper.NEWLINE)
                    .append("ULSN : ")
                    .append(this.ulsn)
                    .append(StringHelper.NEWLINE)
                    .append("Part Number : ")
                    .append(this.partNumber)
                    .append(StringHelper.NEWLINE)
                    .append("Serial Number : ")
                    .append(this.serialNumber);
            throw new IllegalArgumentException(message.toString());
        } else {
            result = true;
        }
        return result;
    }
}
