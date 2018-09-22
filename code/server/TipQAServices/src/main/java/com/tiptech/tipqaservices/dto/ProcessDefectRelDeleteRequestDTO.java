// LINT_TAG F5DE5E68DB440D82F985FF9E975B6E662FDCC3EBA45B971D00364E0A9B1533B7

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
