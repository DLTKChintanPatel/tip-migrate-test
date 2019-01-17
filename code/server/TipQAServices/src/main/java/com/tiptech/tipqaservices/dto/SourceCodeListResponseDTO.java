// LINT_TAG 8EBCB65CC7A6F8966B30C53AA71B545E7F2178EC3510E417EFC17875C7FCA018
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
