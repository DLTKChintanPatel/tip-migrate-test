// LINT_TAG 34CEB782C230582822AFFD90CE17EC50287440398F9901D73BC771CFEEA1C1C6
package com.tiptech.cleandbtool.dto;

public class DatabaseColumnProperties {
    String columnName;
    int columnSize;
    String colmunType;
    Boolean isNullable;
    boolean foreignKey;

    public DatabaseColumnProperties(String columnName, int columnSize, String colmunType, Boolean isNullable) {
        this.columnName = columnName;
        this.columnSize = columnSize;
        this.colmunType = colmunType;
        this.isNullable = isNullable;
    }

    public String getColumnName() {
        return columnName;
    }

    public int getColumnSize() {
        return columnSize;
    }

    public String getColmunType() {
        return colmunType;
    }

    public Boolean getNullable() {
        return isNullable;
    }
    
    public boolean isForeignKey() {
        return foreignKey;
    }

    public void setForeignKey(boolean foreignKey) {
        this.foreignKey = foreignKey;
    }
    boolean idColumn;

    public boolean isIdColumn() {
        return idColumn;
    }

    public void setIdColumn(boolean idColumn) {
        this.idColumn = idColumn;
    }
    

}
