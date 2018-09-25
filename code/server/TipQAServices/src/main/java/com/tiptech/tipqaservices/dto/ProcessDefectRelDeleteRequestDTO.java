// LINT_TAG 74F70641CA872317613922F50959B3E3FA8273AB1D45FB60189A236537F141FD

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
