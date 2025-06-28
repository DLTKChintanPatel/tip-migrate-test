// LINT_TAG 9474C468FF175FDAF6D2799BAC2F5BB734465686089905619D7767BBE7974D12
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QFieldWithDBInfo;

import java.util.List;

public class ColumnListResponseDTO extends BaseDTO {
    private List<QFieldWithDBInfo> columnList;

    public List<QFieldWithDBInfo> getTrendDataList() {
        return columnList;
    }

    public void setTrendDataList(List<QFieldWithDBInfo> columnList) {
        this.columnList = columnList;
    }
}
