// LINT_TAG AED43064B0A1993B4B30AB9B0DEDF88F4187D48EAB459A9ADE60D639A74FF5BE
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class SelectDTO {

    private String dbField;
    private String selectAs;
    private String displayKey;

    public SelectDTO() {
    }

    public String getDbField() {
        return dbField;
    }

    public void setDbField(String dbField) {
        this.dbField = dbField;
    }

    public String getSelectAs() {
        return selectAs;
    }

    public void setSelectAs(String selectAs) {
        this.selectAs = selectAs;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

}
