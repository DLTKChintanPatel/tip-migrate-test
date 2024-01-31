// LINT_TAG FC45D7E184C9A23D329BC34D3FDE6C5D67C9609B0C66D9CF68FBE5DD54A9CBA1

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProcessToDefectRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProcessDefectDataResponseDTO extends BaseDTO{
    private List<ProcessToDefectRelDTO> processDefectData;

    public List<ProcessToDefectRelDTO> getProcessDefectData() {
        return processDefectData;
    }

    public void setProcessDefectData(List<ProcessToDefectRelDTO> processDefectData) {
        this.processDefectData = processDefectData;
    }
    
}
