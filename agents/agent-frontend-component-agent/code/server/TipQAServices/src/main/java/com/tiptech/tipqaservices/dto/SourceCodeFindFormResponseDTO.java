// LINT_TAG 11E5FF81EE9CE6A25589819DD27911FA609896B7A2765738779529377A1CAED8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SourceCodeFindFormResponseDTO extends BaseDTO{
    private List<ChSource> sourceList;

    public void setSourceList(List<ChSource> sourceList) {
        this.sourceList = sourceList;
    }

    public List<ChSource> getSourceList() {
        return sourceList;
    }
}
