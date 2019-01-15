// LINT_TAG 7C3C319BBF9933A5AB090823610109F4078579C20B3AF1ABF3EDCEBBAD050E30
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SourceCodeListResponseDTO extends BaseDTO{
    private List<ChSource> sourceList;

    public void setSourceList(List<ChSource> sourceList) {
        this.sourceList = sourceList;
    }

    public List<ChSource> getSourceList() {
        return sourceList;
    }
}
