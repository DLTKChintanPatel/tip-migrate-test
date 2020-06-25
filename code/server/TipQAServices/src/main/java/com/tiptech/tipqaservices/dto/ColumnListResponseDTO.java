// LINT_TAG C373E1063FE26F61B1AA0CC740B48D821AA4B1F96007847CCBBD3B34BF60AA33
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
