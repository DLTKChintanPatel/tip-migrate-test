// LINT_TAG 9815B94CE40998EA7C364BB8893DA239F088B5AFCBA0633702CA973C9138CC91

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ContractLocationDataResponseDTO extends BaseDTO{
    
    private List<GContractLocationRel> contractLocationData;

    public List<GContractLocationRel> getContractLocationData() {
        return contractLocationData;
    }

    public void setContractLocationData(List<GContractLocationRel> contractLocationData) {
        this.contractLocationData = contractLocationData;
    }
    
}
