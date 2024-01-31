// LINT_TAG 1A2EF2BA402BEF24957023263A046C23C1CEA8F6B5E51131918C2474A385B9ED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class PartNumberValidationResponseDTO extends BaseDTO {

    private boolean isValid;
    private String partNumber;
    private String businesUnit;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByHeatCode;
    private String traceByDateCode;
    private String partDesc;
    
    
    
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

    public String getTraceByDateCode() {
        return traceByDateCode;
    }

    public void setTraceByDateCode(String traceByDateCode) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    @Override
    public String toString() {
        return "PartNumberValidationResponseDTO{" + "isValid=" + isValid + ", partNumber=" + partNumber + ", businesUnit=" + businesUnit + ", traceBySerialNumber=" + traceBySerialNumber + ", traceByLotCode=" + traceByLotCode + ", traceByHeatCode=" + traceByHeatCode + ", traceByDateCode=" + traceByDateCode + ", partDesc=" + partDesc + '}';
    }
    
    
}
