package com.tiptech.dbupdaterapplication;

public class DatabaseColumnProperties {
    String columnName;
    int columnSize;
    String colmunType;
    Boolean isNullable;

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
}
