// LINT_TAG 809060F5A2DB79C2A43C3EBF0ED923FA42476B0F51CC12BA4A5F7AB1E84EA553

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
