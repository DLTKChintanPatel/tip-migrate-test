// LINT_TAG 3FA4315277739302FA106CD94622675C90DD0A1E5D6C97673CC8033E0AD883F7
package com.tiptech.tipqadatamodel.dto;

public class PieceLevelSerialDataSegmentDTO {
    private String customDataValue;
    private String customDataProperty;

    public PieceLevelSerialDataSegmentDTO(String customDataValue, String customDataProperty) {
        this.customDataValue = customDataValue;
        this.customDataProperty = customDataProperty;
    }

    public String getCustomDataValue() {
        return customDataValue;
    }

    public void setCustomDataValue(String customDataValue) {
        this.customDataValue = customDataValue;
    }

    public String getCustomDataProperty() {
        return customDataProperty;
    }

    public void setCustomDataProperty(String customDataProperty) {
        this.customDataProperty = customDataProperty;
    }
}
