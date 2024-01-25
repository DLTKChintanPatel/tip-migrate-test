// LINT_TAG 9815B94CE40998EA7C364BB8893DA239F088B5AFCBA0633702CA973C9138CC91

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ContractLocationRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ContractLocationDataResponseDTO extends BaseDTO{
    
    private List<ContractLocationRelDTO> contractLocationData;

    public List<ContractLocationRelDTO> getContractLocationData() {
        return contractLocationData;
    }

    public void setContractLocationData(List<ContractLocationRelDTO> contractLocationData) {
        this.contractLocationData = contractLocationData;
    }
    
}
