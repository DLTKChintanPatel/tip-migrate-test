// LINT_TAG F12AA2DB497E6CA5E90B731F10E4999C9CF14CE9D333F7C2B9C2C76D7946BD51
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
