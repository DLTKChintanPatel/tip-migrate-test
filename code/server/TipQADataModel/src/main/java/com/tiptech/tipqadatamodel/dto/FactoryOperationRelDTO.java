// LINT_TAG 8488389961062DC36C03AC9C8B1DAD0AAA28731897082F54AAA4BF259504857C

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class FactoryOperationRelDTO {
    private long GFactoryOperationRelPk;
    private String factoryCode;
    private String operationCode;
    private String operationDesc;
    private String businessUnit;
    private String origBusinessUnit;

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

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
    
}
