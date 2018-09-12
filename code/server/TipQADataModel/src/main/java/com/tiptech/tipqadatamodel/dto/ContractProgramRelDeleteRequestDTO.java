
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ContractProgramRelDeleteRequestDTO extends BaseRequestDTO{
    private long GContractProgramRelPk;
    private String contract;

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
}
