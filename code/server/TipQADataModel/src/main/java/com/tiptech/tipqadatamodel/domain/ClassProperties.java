// LINT_TAG D7DE3A2017CBCC81DCD3B3E2EF2602192E4615A9F6383B09B4B461DCD0D9F516
package com.tiptech.tipqadatamodel.domain;

public class ClassProperties {
    String propertyName;
    String columnName;
    int length;
    boolean isRequired;
    public ClassProperties(String propertyName, String columnName, int length, boolean isRequired) {
        this.propertyName = propertyName;
        this.columnName = columnName;
        this.length = length;
        this.isRequired = isRequired;
    }
    public String getPropertyName() {
        return propertyName;
    }

    public void setPropertyName(String propertyName) {
        this.propertyName = propertyName;
    }

    public String getColumnName() {
        return columnName;
    }

    public void setColumnName(String columnName) {
        this.columnName = columnName;
    }

    public int getLength() {
        return length;
    }

    public void setLength(int length) {
        this.length = length;
    }

    public boolean getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(boolean isRequired) {
        this.isRequired = isRequired;
    }
}
