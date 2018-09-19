
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class FactoryListRequestDTO extends BaseRequestDTO{
    private String factoryCode;

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }
}
