
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ContractLocationRelDTO extends BaseRequestDTO{
    private long GContractLocationRelPk;
    private String contract;
    private String locateCode;
    private String locateCodeDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getGContractLocationRelPk() {
        return GContractLocationRelPk;
    }

    public void setGContractLocationRelPk(long GContractLocationRelPk) {
        this.GContractLocationRelPk = GContractLocationRelPk;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getLocateCodeDesc() {
        return locateCodeDesc;
    }

    public void setLocateCodeDesc(String locateCodeDesc) {
        this.locateCodeDesc = locateCodeDesc;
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
