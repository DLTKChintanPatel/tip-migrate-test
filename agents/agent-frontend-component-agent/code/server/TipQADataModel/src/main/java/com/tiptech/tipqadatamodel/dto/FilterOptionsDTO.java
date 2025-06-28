// LINT_TAG F454625F497EC84050F0EA5B7335419B6396EFEA3E690BD3AD5132B9D2D97ABE
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.util.UTCDateListDeserializer;

import java.util.Date;
import java.util.List;
import java.util.Objects;

public class FilterOptionsDTO {
    String fieldName;
    List<String> stringValues;
    List<Long> numberValues;
    @JsonDeserialize(using = UTCDateListDeserializer.class)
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

    public int getSize() {
        switch (this.filterDataType) {
            case "string":
                return Objects.isNull(this.stringValues) ? 0 : this.stringValues.size();
            case "number":
                return Objects.isNull(this.numberValues) ? 0 : this.numberValues.size();
            case "date":
                return Objects.isNull(this.dateValues) ? 0 : this.dateValues.size();
            default:
                return 0;
        }
    }

    public void divideIntoChunk(int fromIndex, int toIndex) {
        switch (this.filterDataType) {
            case "string":
                if (!Objects.isNull(this.stringValues)) {
                    this.stringValues = this.stringValues.subList(fromIndex, toIndex);
                }
                break;
            case "number":
                if (!Objects.isNull(this.numberValues)) {
                    this.numberValues = this.numberValues.subList(fromIndex, toIndex);
                }
                break;
            case "date":
                if (!Objects.isNull(this.dateValues)) {
                    this.dateValues = this.dateValues.subList(fromIndex, toIndex);
                }
                break;
            default:
                break;

        }
    }
}
