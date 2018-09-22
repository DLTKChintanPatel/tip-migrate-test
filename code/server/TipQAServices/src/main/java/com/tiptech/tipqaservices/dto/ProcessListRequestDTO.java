// LINT_TAG 294266CCE73954E720CC3E71787ACC39A93B4343247818C219A322F06EE658FC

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
