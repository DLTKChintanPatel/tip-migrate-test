// LINT_TAG 6D5D52BD534DCA27FE45A0A2655C37897A27A566DF90F56619C39512FABE408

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
