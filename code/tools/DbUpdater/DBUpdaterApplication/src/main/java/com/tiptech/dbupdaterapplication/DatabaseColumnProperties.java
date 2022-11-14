// LINT_TAG 9810D5C77204FD4FC94A640EE7D9B8E222ADA13FAAA3D7143C508A9A4151087F
package com.tiptech.dbupdaterapplication;

public class DatabaseColumnProperties {
    String columnName;
    int columnSize;
    String colmunType;
    Boolean isNullable;
    boolean foreignKey;
    String columnDefault;

    public DatabaseColumnProperties(String columnName, int columnSize, String colmunType, Boolean isNullable, Boolean foreignKey, String columnDefault) {
        this.columnName = (columnName == null) ? null : columnName.toUpperCase().trim();
        this.columnSize = columnSize;
        this.colmunType = (colmunType == null) ? null : colmunType.trim();
        this.isNullable = isNullable;
        this.foreignKey = foreignKey;
        this.columnDefault = (columnDefault == null) ? null : columnDefault.trim();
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

    public String getColumnDefault() {
        return columnDefault;
    }

    public void setColumnDefault(String columnDefault) {
        this.columnDefault = columnDefault;
    }
}
