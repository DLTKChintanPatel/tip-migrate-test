package com.tiptech.migratesrattachment;

import java.util.Objects;

public class ZNextKey {
    private String businessUnit;
    private String tableName;
    private String fieldName;

    public ZNextKey(String businessUnit, String tableName, String fieldName) {
        this.businessUnit = businessUnit;
        this.tableName = tableName;
        this.fieldName = fieldName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass()!= o.getClass()) return false;
        ZNextKey zNextKey = (ZNextKey) o;
        return Objects.equals(getBusinessUnit(), zNextKey.getBusinessUnit()) &&
                Objects.equals(getTableName(), zNextKey.getTableName()) &&
                Objects.equals(getFieldName(), zNextKey.getFieldName());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getTableName(), getFieldName());
    }
}
