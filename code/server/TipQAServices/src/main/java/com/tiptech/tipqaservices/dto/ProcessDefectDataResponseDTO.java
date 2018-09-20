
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
