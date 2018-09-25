// LINT_TAG 1957387567C46A9ADE24091CB6CF52823E4539CFAF6CD01A14B231B60DCAE067

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class FactoryListRequestDTO extends BaseRequestDTO{
    private String factoryCode;
    private String factoryDesc;

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getFactoryDesc() {
        return factoryDesc;
    }

    public void setFactoryDesc(String factoryDesc) {
        this.factoryDesc = factoryDesc;
    }

}
