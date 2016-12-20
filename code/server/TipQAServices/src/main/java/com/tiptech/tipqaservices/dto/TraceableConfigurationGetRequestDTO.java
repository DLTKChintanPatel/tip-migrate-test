package com.tiptech.tipqaservices.dto;

public class TraceableConfigurationGetRequestDTO extends UserLoginResponseDTO {

    private long ulsn;
    private String serialNumber;
    private String partNumber;
    private String workOrder;
    private String substWorkOrder;
    private String traceBySerialNumber;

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

}
