// LINT_TAG FA6924C49D19794F6A22AF941733590C4C402C63AC48FA16850D06C3D5F7473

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
