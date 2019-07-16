package com.tiptech.tipqaservices.dto;


public class SFETraceabilityMissingDTO {
    private String ulSerialNumber;
    private String llComponentPartNumber;
    private boolean missingSerialNumber;
    private boolean missingLotCode;
    private boolean missingDateCode;
    private boolean missingHeatCode;
    private boolean missingInventoryNumber;

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getLlComponentPartNumber() {
        return llComponentPartNumber;
    }

    public void setLlComponentPartNumber(String llComponentPartNumber) {
        this.llComponentPartNumber = llComponentPartNumber;
    }

    public boolean isMissingSerialNumber() {
        return missingSerialNumber;
    }

    public void setMissingSerialNumber(boolean missingSerialNumber) {
        this.missingSerialNumber = missingSerialNumber;
    }

    public boolean isMissingLotCode() {
        return missingLotCode;
    }

    public void setMissingLotCode(boolean missingLotCode) {
        this.missingLotCode = missingLotCode;
    }

    public boolean isMissingDateCode() {
        return missingDateCode;
    }

    public void setMissingDateCode(boolean missingDateCode) {
        this.missingDateCode = missingDateCode;
    }

    public boolean isMissingHeatCode() {
        return missingHeatCode;
    }

    public void setMissingHeatCode(boolean missingHeatCode) {
        this.missingHeatCode = missingHeatCode;
    }

    public boolean isMissingInventoryNumber() {
        return missingInventoryNumber;
    }

    public void setMissingInventoryNumber(boolean missingInventoryNumber) {
        this.missingInventoryNumber = missingInventoryNumber;
    }
    
    public boolean hasMissingComponent(){
        return missingSerialNumber || missingLotCode || missingDateCode || missingHeatCode || missingInventoryNumber;
    }
}
