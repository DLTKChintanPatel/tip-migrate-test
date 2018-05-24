/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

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
