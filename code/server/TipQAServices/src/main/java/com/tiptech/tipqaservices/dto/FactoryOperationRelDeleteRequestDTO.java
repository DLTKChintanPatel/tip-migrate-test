// LINT_TAG 87CD4CC9AA41F22D408B73427AEAB686B156D7A2F333CD0DECEFB0CEB731098B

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
