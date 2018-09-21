// LINT_TAG BED28FEAAABB16A2EE3CCB9047969AABF8AC490721D260C12C68602C31F08410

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
