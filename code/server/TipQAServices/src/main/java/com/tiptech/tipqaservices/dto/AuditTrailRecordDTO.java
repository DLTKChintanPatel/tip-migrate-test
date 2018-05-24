// LINT_TAG 4C8F4FDD07E92282D8267AF1B8F074052D1633386EB6BF3C3DC422091874B66C
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class AuditTrailRecordDTO {
    
    public String tableName;
    public List<AuditTrailColumnDTO> columnNames;
    public List<AuditTrailMemoAttachDTO> memoAttachments;
    public List<Object> rowData;

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }

    public List<AuditTrailColumnDTO> getColumnNames() {
        return columnNames;
    }

    public void setColumnNames(List<AuditTrailColumnDTO> columnNames) {
        this.columnNames = columnNames;
    }

    public List<Object> getRowData() {
        return rowData;
    }

    public void setRowData(List<Object> rowData) {
        this.rowData = rowData;
    }

    public List<AuditTrailMemoAttachDTO> getMemoAttachments() {
        return memoAttachments;
    }

    public void setMemoAttachments(List<AuditTrailMemoAttachDTO> memoAttachments) {
        this.memoAttachments = memoAttachments;
    }
    
}
