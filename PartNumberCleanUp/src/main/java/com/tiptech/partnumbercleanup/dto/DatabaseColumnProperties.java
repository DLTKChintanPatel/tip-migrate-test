package com.tiptech.partnumbercleanup.dto;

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
