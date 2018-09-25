// LINT_TAG 953E03AB062858C33E6090D13AE3752A84E79160002EC7E436D600849E906F9A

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
