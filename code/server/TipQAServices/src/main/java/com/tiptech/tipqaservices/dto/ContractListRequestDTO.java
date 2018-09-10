// LINT_TAG 25B0E67097A26FE7C2504677CB0F2C9BCE5C9605984F5E8DB90ED8D774BA4DA6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ContractListRequestDTO extends BaseRequestDTO{
    private String contract;

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }
    
}
