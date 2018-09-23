// LINT_TAG D5551D8218E9FED2319A6A89E60610F7407DCFC216376E6AFDAD05547F5BB118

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
