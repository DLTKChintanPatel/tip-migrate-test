// LINT_TAG D88006526C3FC21B36D8BC66AF3E59E370EF1F1708B5052A1A9C7D2ED028BD0A

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProcessDataDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProcessListResponseDTO extends BaseDTO{
    
    private List<NcGeneralProcessDataDTO> processList;

    public List<NcGeneralProcessDataDTO> getProcessList() {
        return processList;
    }

    public void setProcessList(List<NcGeneralProcessDataDTO> processList) {
        this.processList = processList;
    }
    
}
