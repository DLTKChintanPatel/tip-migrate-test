// LINT_TAG C7F37720D23893A7FFEBAD1EC793C20850EDC152DE041F6C67EBFAD480BCFC9A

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
