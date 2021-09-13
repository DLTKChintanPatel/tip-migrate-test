package com.tiptech.dbupdaterapplication.entities;

public class CommandLineParameter {
    private String variableName;
    private String dataType;
    private String value;

    public CommandLineParameter() {
    }

    public CommandLineParameter(String variableName, String dataType, String value) {
        this.variableName = variableName;
        this.dataType = dataType;
        this.value = value;
    }

    public String getVariableName() {
        return variableName;
    }

    public void setVariableName(String variableName) {
        this.variableName = variableName;
    }

    public String getDataType() {
        return dataType;
    }

    public void setDataType(String dataType) {
        this.dataType = dataType;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }
}
