// LINT_TAG 4C52BBC0D8F6FB9D4BBBF753F8821451F4EA71BC6E89B8456C44871103863064
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class CloneDataRequestDTO extends BaseDTO {
    private String connectionName;
    private String fieldName;
    private String fieldValue;
    private String fileLocation;
    private String startingTableName;

    public String getConnectionName() {
        return connectionName;
    }

    public void setConnectionName(String connectionName) {
        this.connectionName = connectionName;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public String getFieldValue() {
        return fieldValue;
    }

    public void setFieldValue(String fieldValue) {
        this.fieldValue = fieldValue;
    }

    public String getFileLocation() {
        return fileLocation;
    }

    public void setFileLocation(String fileLocation) {
        this.fileLocation = fileLocation;
    }

    public String getStartingTableName() {
        return startingTableName;
    }

    public void setStartingTableName(String startingTableName) {
        this.startingTableName = startingTableName;
    }

    public void upperCaseFieldName() {
        if (this.fieldName != null) {
            this.fieldName = this.fieldName.toUpperCase();
        }
    }
           
}
