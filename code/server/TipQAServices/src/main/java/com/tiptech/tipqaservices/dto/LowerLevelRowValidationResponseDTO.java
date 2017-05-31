package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class LowerLevelRowValidationResponseDTO extends BaseDTO {

   public boolean isValid;
    String businesUnit;
    public String traceBySerialNumber;
    String traceByLotCode;
    String traceByHeatCode;
    String partDesc;

    public boolean isIsValid() {
        return isValid;
    }

    public void setIsValid(boolean isValid) {
        this.isValid = isValid;
    }

    public String getBusinesUnit() {
        return businesUnit;
    }

    public void setBusinesUnit(String businesUnit) {
        this.businesUnit = businesUnit;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }
    public String getPartDesc() {
        return partDesc;
    }
    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }
}
