
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ContractLocationRelDeleteRequestDTO extends BaseRequestDTO{
    private long GContractLocationRelPk;
    private String contract;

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
    
}
