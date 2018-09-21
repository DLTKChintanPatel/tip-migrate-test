// LINT_TAG 8F9477A1F5DA7339F8CB4B79E78E81ABE8794B23BE000B68D8751685C3504B59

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
