// LINT_TAG AC6BCADA5A7C8EB3EB219CF9C0984E21A2D0B6E9C23C191E116D98CD4382758A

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
