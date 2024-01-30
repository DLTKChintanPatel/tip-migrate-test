// LINT_TAG 1BB350F27ECFD2CDFEBFF4B5B67FEB7931359BCBAB3255C447D40A2E355096FE
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Rich
 */
public class ValidateSerialNumbersRequestDTO {
    private List<String> serialNumbers;
    private List<String> preexistSerialNumbers;
    private Integer quantity;
    private String serialPattern;
    private String businessUnit;
    private String moduleType;
    private String checkDupPnSn;
    private String snUniqueOrSnPn;
    private String partNumber;

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public List<String> getPreexistSerialNumbers() {
        return preexistSerialNumbers;
    }

    public void setPreexistSerialNumbers(List<String> preexistSerialNumbers) {
        this.preexistSerialNumbers = preexistSerialNumbers;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSerialPattern() {
        return serialPattern;
    }

    public void setSerialPattern(String serialPattern) {
        this.serialPattern = serialPattern;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getCheckDupPnSn() {
        return checkDupPnSn;
    }

    public void setCheckDupPnSn(String checkDupPnSn) {
        this.checkDupPnSn = checkDupPnSn;
    }

    public boolean validate() throws Exception {
        return true;
    }

    public String getSnUniqueOrSnPn() {
        return snUniqueOrSnPn;
    }

    public void setSnUniqueOrSnPn(String snUniqueOrSnPn) {
        this.snUniqueOrSnPn = snUniqueOrSnPn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

}
