// LINT_TAG 178ACE5745152ED7EB650CCA3378FB4BE54EDFE1BFD8BD05D95AD44D1F9935E2
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

public class FilterOptionsDTO {
    String fieldName;
    List<String> stringValues;
    List<Long> numberValues;
    List<Date> dateValues;
    String filterType;
    String filterDataType;

    public FilterOptionsDTO() {
    }

    public FilterOptionsDTO(String fieldName, String filterType, String filterDataType) {
        this.fieldName = fieldName;
        this.filterType = filterType;
        this.filterDataType = filterDataType;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public List<String> getStringValues() {
        return stringValues;
    }

    public void setStringValues(List<String> stringValues) {
        this.stringValues = stringValues;
    }

    public List<Long> getNumberValues() {
        return numberValues;
    }

    public void setNumberValues(List<Long> numberValues) {
        this.numberValues = numberValues;
    }

    public List<Date> getDateValues() {
        return dateValues;
    }

    public void setDateValues(List<Date> dateValues) {
        this.dateValues = dateValues;
    }

    public String getFilterType() {
        return filterType;
    }

    public void setFilterType(String filterType) {
        this.filterType = filterType;
    }

    public String getFilterDataType() {
        return filterDataType;
    }

    public void setFilterDataType(String filterDataType) {
        this.filterDataType = filterDataType;
    }
}
