// LINT_TAG 9E0F9393CD1CF2404454F67C1F60534598F15A027E55C7B548AAB7909592B4B7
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
public class DbUtilitiesIdentitiesDTO {
    private String tableName;
    private String columnName;
            
    public DbUtilitiesIdentitiesDTO(Object[] element) {
        this.tableName = (String)element[0];
        this.columnName = (String)element[1];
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
    
    @Override
    public String toString() {
        return tableName + "|" + columnName;
    }
}
