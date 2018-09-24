// LINT_TAG 1FFAFFA5A49C149E74BF4B6A506F083E82794647FBBE83E4FF1E0BB80AF92D61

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
