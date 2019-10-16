// LINT_TAG 14572502AC91B40EB13AE28C48573FE46A99279114323E15065CC4F533A01AAA
package com.tiptech.tipqadatamodel.dto;

public class ValidateGLotTransRequestDTO {
    private String partNumber;
    private String lotNumber;

    public ValidateGLotTransRequestDTO(String partNumber, String lotNumber) {
        this.partNumber = partNumber;
        this.lotNumber = lotNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }
}
