// LINT_TAG D38A1FCDF930D6920FA759DA7EB8E16AFFFEEE477F9D0D1E42BCF97508F84B7A
package com.tiptech.tipqaservices.dto;


public class SFETraceabilityMissingDTO {
    private String ulSerialNumber;
    private String llComponentPartNumber;
    private boolean missingSerialNumber;
    private boolean missingLotCode;
    private boolean missingDateCode;
    private boolean missingHeatCode;
    private boolean missingInventoryNumber;

    public SFETraceabilityMissingDTO(){

    }

    public SFETraceabilityMissingDTO(String ulSerialNumber, String llComponentPartNumber, boolean missingSerialNumber, boolean missingLotCode, boolean missingDateCode, boolean missingHeatCode, boolean missingInventoryNumber) {
        this.ulSerialNumber = ulSerialNumber;
        this.llComponentPartNumber = llComponentPartNumber;
        this.missingSerialNumber = missingSerialNumber;
        this.missingLotCode = missingLotCode;
        this.missingDateCode = missingDateCode;
        this.missingHeatCode = missingHeatCode;
        this.missingInventoryNumber = missingInventoryNumber;
    }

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
