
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
