// LINT_TAG 69BE3B4FE0E181B979ABBADCE403028F5A1057716586BE264DBDFE6146A41E26

package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class FactoryOperationRelDeleteRequestDTO {
    private long GFactoryOperationRelPk;
    private String factoryCode;
    private String operationCode;

    public long getGFactoryOperationRelPk() {
        return GFactoryOperationRelPk;
    }

    public void setGFactoryOperationRelPk(long GFactoryOperationRelPk) {
        this.GFactoryOperationRelPk = GFactoryOperationRelPk;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }
    
}
