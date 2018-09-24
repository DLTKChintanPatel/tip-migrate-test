// LINT_TAG A7509EE4A1BAC16ADAE959EA4083F7A42FC2F967F51933AEF63696823B5DE03D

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
