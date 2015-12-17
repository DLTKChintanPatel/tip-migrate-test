//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

public class TraceableConfigurationHeatCodeRequestDTO extends UserLoginResponseDTO {

    private String workOrder;
    private String llPartNumber;
    private String llSerialNumber;
    private String lotCode;
    private String llComponentBomConfigID;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getLlComponentBomConfigID() {
        return llComponentBomConfigID;
    }

    public void setLlComponentBomConfigID(String llComponentBomConfigID) {
        this.llComponentBomConfigID = llComponentBomConfigID;
    }

}
