package com.tiptech.tipqaservices.dto;

public class TraceableConfigurationGetRequestDTO extends UserLoginResponseDTO {

    private String ulLotCode;
    private long ulsn;
    private String serialNumber;
    private String partNumber;
    private String workOrder;
    private String substWorkOrder;
    private String traceBySerialNumber;
    private Boolean isSerialised;
    private Long stepOrder;

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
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

    public String getSubstWorkOrder() {
        return substWorkOrder;
    }

    public void setSubstWorkOrder(String substWorkOrder) {
        this.substWorkOrder = substWorkOrder;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public Boolean getIsSerialised() {
        return isSerialised;
    }

    public void setIsSerialised(Boolean isSerialised) {
        this.isSerialised = isSerialised;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

}
