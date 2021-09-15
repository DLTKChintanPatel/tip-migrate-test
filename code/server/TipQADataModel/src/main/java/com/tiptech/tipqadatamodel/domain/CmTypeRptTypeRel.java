// LINT_TAG E227F8A33DC1849EDF58B25AEEF37FFFD746D5B0D63C64F97D3845A95A76C99E
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class CmTypeRptTypeRel extends DomainBase {
    private long cmTypeRptTypeRelPk;
    private String cmType;
    private String cmRptType;
    private Date dateModified;
    private String whoModified;
    private String businessUnit;

    public long getCmTypeRptTypeRelPk() {
        return cmTypeRptTypeRelPk;
    }

    public void setCmTypeRptTypeRelPk(long cmTypeRptTypeRelPk) {
        this.cmTypeRptTypeRelPk = cmTypeRptTypeRelPk;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
    }

    public String getCmRptType() {
        return cmRptType;
    }

    public void setCmRptType(String cmRptType) {
        this.cmRptType = cmRptType;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}