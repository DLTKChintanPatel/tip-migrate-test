// LINT_TAG 1C95D91905789507C12B5991A9F0DFF9231B51861C12F08E73E62ECA77835D99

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
