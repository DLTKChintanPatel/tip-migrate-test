// LINT_TAG 1E707C996A6D2A840186A50E9FB8C77F328FEE93981AFEEE6B9350A5382C2B4D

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
