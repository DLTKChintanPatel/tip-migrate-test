// LINT_TAG BCB245206D118D01135639FBAF4521E10F52600F503B0A9794A3DF8562B31593
package com.tiptech.dbupdaterapplication;

public class DatabaseColumnProperties {
    private String columnName;
    private int columnSize;
    private String colmunType;
    private Boolean isNullable;
    private boolean foreignKey;
    private String columnDefault;
    private boolean idColumn;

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
