// LINT_TAG DF053ACE43CE218EA75F53D780DEB70E55312F461F2FD709D4C2B123DE01B92E
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;

/**
 *
 * @author Paul
 */
public class SelectDTO implements Serializable {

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
