// LINT_TAG 2CB63F3F9772DF7B03F6CA054F5EAC157A974577185C11371EFB2A870FB3CA3A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SourceCodeListRequestDTO extends BaseRequestDTO{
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
