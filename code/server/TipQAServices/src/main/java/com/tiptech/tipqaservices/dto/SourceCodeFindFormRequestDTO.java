// LINT_TAG DB9B9A9F1562A5DEE75642EE72621DD6AF8815C1B995D6660F67AF12796955FE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SourceCodeFindFormRequestDTO extends BaseRequestDTO{
    private String sourceCode;
    private String sourceDesc;

    public void setSourceCode(String sourceCode) {
        this.sourceCode = sourceCode;
    }

    public void setSourceDesc(String sourceDesc) {
        this.sourceDesc = sourceDesc;
    }

    public String getSourceCode() {
        return sourceCode;
    }

    public String getSourceDesc() {
        return sourceDesc;
    }
}
