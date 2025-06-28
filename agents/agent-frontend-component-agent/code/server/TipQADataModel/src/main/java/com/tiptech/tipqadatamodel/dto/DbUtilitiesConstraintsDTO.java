// LINT_TAG 2521135C126201A4B89EF8C077BA83F714CC5C7C5E203AD829A10A0AB3FB8DF8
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
public class DbUtilitiesConstraintsDTO {
    private String tableName;
    private String columnName;
    private String constraintName;
    private String constraintType;
    private String referenceTable;
    private String referenceColumn;
    private Long columnPosition;    
        
    public DbUtilitiesConstraintsDTO(Object[] element) {
        this.tableName = (String)element[0];
        this.columnName = (String)element[1];
        this.constraintName = (String)element[2];
        this.constraintType = (String)element[3];
        this.referenceTable = (String)element[4];
        this.referenceColumn = (String)element[5];
        if (element[6] != null) {
            this.columnPosition = ((Number)element[6]).longValue();
        }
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

    public String getConstraintName() {
        return constraintName;
    }

    public void setConstraintName(String constraintName) {
        this.constraintName = constraintName;
    }

    public String getConstraintType() {
        return constraintType;
    }

    public void setConstraintType(String constraintType) {
        this.constraintType = constraintType;
    }

    public String getReferenceTable() {
        return referenceTable;
    }

    public void setReferenceTable(String referenceTable) {
        this.referenceTable = referenceTable;
    }

    public String getReferenceColumn() {
        return referenceColumn;
    }

    public void setReferenceColumn(String referenceColumn) {
        this.referenceColumn = referenceColumn;
    }

    public Long getColumnPosition() {
        return columnPosition;
    }

    public void setColumnPosition(Long columnPosition) {
        this.columnPosition = columnPosition;
    }   
    
    @Override
    public String toString() {
        return tableName + "|" + columnName + "|" + constraintName + "|" + constraintType + "|" + referenceTable + "|" + referenceColumn + "|" + columnPosition;
    }
}
