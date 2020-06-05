// LINT_TAG CDC4D01E08E05C3033594B119E86F2B39E9B5434C61CA69D8610F64900E3E2A6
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
