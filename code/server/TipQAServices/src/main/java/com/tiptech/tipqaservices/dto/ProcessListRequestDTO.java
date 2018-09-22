// LINT_TAG 362F0D8CA6A55AFE408F8CE85BC44A075930CEDBA30C19CA91BE00043302B177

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
