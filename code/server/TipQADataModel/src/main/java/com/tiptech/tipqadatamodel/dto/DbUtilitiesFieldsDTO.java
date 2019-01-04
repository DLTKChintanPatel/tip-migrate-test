// LINT_TAG F4A8794EC4CE6AF14F175F67FBB06B5D2E38C5DDA44E661A5400658939765093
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
public class DbUtilitiesFieldsDTO {
    private String tableName;
    private String columnName;
    private String isNullable;
    private Long fieldLength;
    private Long fieldPrecision;
    private Long fieldScale;
    private String dataType;
    private String defaultValue;
    
    public DbUtilitiesFieldsDTO(Object[] element) {
        this.tableName = (String)element[0];
        this.columnName = (String)element[1];
        this.isNullable = (String)element[2];
        if (element[3] != null) {
            this.fieldLength = ((Number)element[3]).longValue();
        }
        if (element[4] != null) {
            this.fieldPrecision = ((Number)element[4]).longValue();
        }
        if (element[5] != null) {
            this.fieldScale = ((Number)element[5]).longValue();
        }
        this.dataType = (String)element[6];       
        this.defaultValue = (String)element[7];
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

    public String isIsNullable() {
        return isNullable;
    }

    public void setIsNullable(String isNullable) {
        this.isNullable = isNullable;
    }

    public Long getFieldLength() {
        return fieldLength;
    }

    public void setFieldLength(Long fieldLength) {
        this.fieldLength = fieldLength;
    }

    public Long getFieldPrecision() {
        return fieldPrecision;
    }

    public void setFieldPrecision(Long fieldPrecision) {
        this.fieldPrecision = fieldPrecision;
    }

    public Long getFieldScale() {
        return fieldScale;
    }

    public void setFieldScale(Long fieldScale) {
        this.fieldScale = fieldScale;
    }

    public String getDataType() {
        return dataType;
    }

    public void setDataType(String dataType) {
        this.dataType = dataType;
    }

    public String getDefaultValue() {
        return defaultValue;
    }

    public void setDefaultValue(String defaultValue) {
        this.defaultValue = defaultValue;
    }  
    
    @Override
    public String toString() {
        return tableName + "|" + columnName + "|" + isNullable + "|" + fieldLength + "|" + fieldPrecision + "|" + fieldScale + "|" + dataType + "|" + defaultValue;
    }
}
