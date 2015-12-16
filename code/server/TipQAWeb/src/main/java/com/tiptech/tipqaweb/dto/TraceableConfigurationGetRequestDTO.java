package com.tiptech.tipqaweb.dto;

public class TraceableConfigurationGetRequestDTO extends UserLoginResponseDTO {

    private String serialNumber;
    private String partNumber;
    private String workOrder;
    private String businesUnit;
    private String substWorkOrder;
    private String traceBySerialNumber;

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

    public String getBusinesUnit() {
        return businesUnit;
    }

    public void setBusinesUnit(String businesUnit) {
        this.businesUnit = businesUnit;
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
