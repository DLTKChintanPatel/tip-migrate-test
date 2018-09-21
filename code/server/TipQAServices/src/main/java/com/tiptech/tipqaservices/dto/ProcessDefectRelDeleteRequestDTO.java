// LINT_TAG 24C02B41EFB57D529EE8AED695FECA0E63AFA98F7A6BD2D0B75E9D21EB5CA437

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProcessDefectRelDeleteRequestDTO extends BaseRequestDTO{
    
    private long GProcessToDefectRelPk;
    private String processCode;

    public long getGProcessToDefectRelPk() {
        return GProcessToDefectRelPk;
    }

    public void setGProcessToDefectRelPk(long GProcessToDefectRelPk) {
        this.GProcessToDefectRelPk = GProcessToDefectRelPk;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }
    
}
