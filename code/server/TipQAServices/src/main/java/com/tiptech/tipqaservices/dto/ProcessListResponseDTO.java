// LINT_TAG F47BBDC9F87A25DCD5082E857C7A3EAB099C3AB9C3406FF3B01E28D3B92FFA63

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
