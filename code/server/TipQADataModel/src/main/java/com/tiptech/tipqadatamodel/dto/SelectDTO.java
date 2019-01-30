// LINT_TAG DB82BC52F108F8D17CB731109D367ED3F4DD34BD0E4BA001874B16592C7B3DC9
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
