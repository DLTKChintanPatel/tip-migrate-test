// LINT_TAG DAB16F7319E5F04793E6D96A02A1D91D04C931336394376BD8999F6100A3FD48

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
