package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SFEToolUsageResponseDTO extends BaseDTO{
    
    private List<SFEToolUsageDTO> sfeToolUsage;

    public List<SFEToolUsageDTO> getSfeToolUsage() {
        return sfeToolUsage;
    }

    public void setSfeToolUsage(List<SFEToolUsageDTO> sfeToolUsage) {
        this.sfeToolUsage = sfeToolUsage;
    }
    
    
    
}
