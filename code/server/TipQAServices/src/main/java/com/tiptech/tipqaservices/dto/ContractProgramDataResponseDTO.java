
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ContractProgramDataResponseDTO extends BaseDTO{
    private List<ContractProgramRelDTO> contractProgramData;

    public List<ContractProgramRelDTO> getContractProgramData() {
        return contractProgramData;
    }

    public void setContractProgramData(List<ContractProgramRelDTO> contractProgramData) {
        this.contractProgramData = contractProgramData;
    }
    
}
