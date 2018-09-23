// LINT_TAG C917F94EA00D1672E2AAFD573D9A1A3257B657EFD34BEA44F34E36877B283F54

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
