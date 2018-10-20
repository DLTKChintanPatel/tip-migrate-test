// LINT_TAG A55FC95E88C37A9EC00C5149B46C0A766F39B59D2B7F1111534EE97F7D236D93
package com.tiptech.tipqadatamodel.domain;

public class GLocToBinLocRel  implements java.io.Serializable {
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


