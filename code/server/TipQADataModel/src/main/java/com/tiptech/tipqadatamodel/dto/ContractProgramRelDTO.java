// LINT_TAG 41C83D9321F8664179DCD98000A47341647CF0BBA9CBBA1558428C1647D38612
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ContractProgramRelDTO extends BaseRequestDTO{

    private long GContractProgramRelPk;
    private String contract;
    private String programCode;
    private String programDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getGContractProgramRelPk() {
        return GContractProgramRelPk;
    }

    public void setGContractProgramRelPk(long GContractProgramRelPk) {
        this.GContractProgramRelPk = GContractProgramRelPk;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProgramDesc() {
        return programDesc;
    }

    public void setProgramDesc(String programDesc) {
        this.programDesc = programDesc;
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
