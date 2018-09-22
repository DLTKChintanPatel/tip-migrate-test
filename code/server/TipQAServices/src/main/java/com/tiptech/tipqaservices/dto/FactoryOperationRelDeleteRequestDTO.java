// LINT_TAG C665DF214C61ED6C33838817F9B9BB82BCC53AE4DB6345873A07CA7B4C664F72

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
