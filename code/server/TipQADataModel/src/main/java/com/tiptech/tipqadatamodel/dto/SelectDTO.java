package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class SelectDTO {

    private String dbField;
    private String displayKey;

    public SelectDTO() {
    }

    public String getDbField() {
        return dbField;
    }

    public void setDbField(String dbField) {
        this.dbField = dbField;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

}
