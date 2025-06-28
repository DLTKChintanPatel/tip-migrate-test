// LINT_TAG D570EF679C53875DC98FFABCFA7DA974B68E0268BD5E6AEAF8C03B0306517856
package com.tiptech.tipqadatamodel.domain;

public class GLocToBinLocRel  extends DomainBase {
    private long GLocToBinLocRelPk;
    private String locateCode;
    private String binLocationCode;
    private String businessUnit;
    private String origBusinessUnit;

    public long getGLocToBinLocRelPk() {
        return GLocToBinLocRelPk;
    }

    public void setGLocToBinLocRelPk(long GLocToBinLocRelPk) {
        this.GLocToBinLocRelPk = GLocToBinLocRelPk;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}


