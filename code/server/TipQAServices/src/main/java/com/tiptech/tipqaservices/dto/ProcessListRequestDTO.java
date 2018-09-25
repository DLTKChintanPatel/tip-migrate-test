// LINT_TAG ACE41D8F0FD70A6A6502CC95CCBDD71FD1924118D64729FAD4A4E75C3695B721

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProcessListRequestDTO extends BaseRequestDTO{
    private String processCode;

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }
    
}
