// LINT_TAG 807A686949AEE83AD080BA83963551F181B9E79335851FDC26ECB481FC868125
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
