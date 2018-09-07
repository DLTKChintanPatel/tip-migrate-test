package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralContractDataDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ContractListResponseDTO extends BaseDTO{
    
    private List<NcGeneralContractDataDTO> contractList; 

    public List<NcGeneralContractDataDTO> getContractList() {
        return contractList;
    }

    public void setContractList(List<NcGeneralContractDataDTO> contractList) {
        this.contractList = contractList;
    }
}
