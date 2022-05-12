package com.tiptech.cleandbtool.dto;

import java.util.List;

public class OriginalAndNewValuesDTO {
    private List<String> originalValues;
    private List<String> newValues;

    public List<String> getOriginalValues() {
        return originalValues;
    }

    public void setOriginalValues(List<String> originalValues) {
        this.originalValues = originalValues;
    }

    public List<String> getNewValues() {
        return newValues;
    }

    public void setNewValues(List<String> newValues) {
        this.newValues = newValues;
    }
}
