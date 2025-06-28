// LINT_TAG 2AFB8FC248848BB37114275F06260C73759EB0BEF8AD97A3E9111EB0554A848B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SourceCodeListRequestDTO extends BaseRequestDTO{
    private String sourceCode;
    private String sourceDesc;
    private String chType;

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

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
