// LINT_TAG BD2B6186CE86FB836B967BF37EEEFE42122FC0BCE98955A2592C329CAE8E7627
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class DbUtilitiesIndexesDTO {
    private String indexName;
    private String tableName;
    private String columnName;
    private Long columnPosition;
    private String indexType;
    private String sortOrder;
        
    public DbUtilitiesIndexesDTO(Object[] element) {
        this.indexName = (String)element[0];
        this.tableName = (String)element[1];
        this.columnName = (String)element[2];
        if (element[3] != null) {
            this.columnPosition = ((Number)element[3]).longValue();
        }
        this.indexType = (String)element[4];
        this.sortOrder = (String)element[5];
    }

    public String getIndexName() {
        return indexName;
    }

    public void setIndexName(String indexName) {
        this.indexName = indexName;
    }

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }

    public String getColumnName() {
        return columnName;
    }

    public void setColumnName(String columnName) {
        this.columnName = columnName;
    }

    public Long getColumnPosition() {
        return columnPosition;
    }

    public void setColumnPosition(Long columnPosition) {
        this.columnPosition = columnPosition;
    }

    public String getIndexType() {
        return indexType;
    }

    public void setIndexType(String indexType) {
        this.indexType = indexType;
    }

    public String getSortOrder() {
        return sortOrder;
    }

    public void setSortOrder(String sortOrder) {
        this.sortOrder = sortOrder;
    } 
    
    @Override
    public String toString() {
        return indexName + "|" + tableName + "|" + columnName + "|" + columnPosition + "|" + indexType + "|" + sortOrder;
    }
}
