package com.tiptech.dbupdaterapplication.entities;

public class CommandLineParameter {
    private String varibaleName;
    private String dataType;
    private String value;

    public CommandLineParameter() {
    }

    public CommandLineParameter(String varibaleName, String dataType, String value) {
        this.varibaleName = varibaleName;
        this.dataType = dataType;
        this.value = value;
    }

    public String getVaribaleName() {
        return varibaleName;
    }

    public void setVaribaleName(String varibaleName) {
        this.varibaleName = varibaleName;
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
