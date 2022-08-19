package com.tiptech.cleandbtool.dto;

import java.util.List;

public class AllTableColumnNameResponseDTO {
    private List<TableColumnNameDTO> tableColumnNameDTOList;
    private String baseTableName;
    private List<String> baseTableColumns;

    public List<TableColumnNameDTO> getTableColumnNameDTOList() {
        return tableColumnNameDTOList;
    }

    public void setTableColumnNameDTOList(List<TableColumnNameDTO> tableColumnNameDTOList) {
        this.tableColumnNameDTOList = tableColumnNameDTOList;
    }

    public String getBaseTableName() {
        return baseTableName;
    }

    public void setBaseTableName(String baseTableName) {
        this.baseTableName = baseTableName;
    }

    public List<String> getBaseTableColumns() {
        return baseTableColumns;
    }

    public void setBaseTableColumns(List<String> baseTableColumns) {
        this.baseTableColumns = baseTableColumns;
    }
}
