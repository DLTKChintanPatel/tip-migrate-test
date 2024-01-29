// LINT_TAG E7F219BC0BEB20B67853E651ABBD23E57E5F2E52E40FFF100A2B9851283B7CA3
package com.tiptech.tipqadatamodel.dto;

public class IpMasterRelationValidationDTO {
    String operationCode;
    String partNumber;
    String businessUnit;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public IpMasterRelationValidationDTO(String partNumber, String operationCode, String businessUnit) {
        this.partNumber = partNumber;
        this.operationCode = operationCode;
        this.businessUnit = businessUnit;
    }
}
