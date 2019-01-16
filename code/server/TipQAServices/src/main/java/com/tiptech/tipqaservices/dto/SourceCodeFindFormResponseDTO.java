// LINT_TAG E4D22E74C36DE71893F4F65A5AEF9309EAF417AAC652D82E26DBD1EE8895B935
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
