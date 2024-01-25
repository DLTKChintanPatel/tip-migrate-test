// LINT_TAG 7B3A22769930C60776858914BE02C863FE6636D07EA054220A9F6EB784037D88
package com.tiptech.convertriresult.util;

public class RiResultIdent {
    private long risn;
    private String businessUnit;
    private long riResultPk;

    public RiResultIdent(long risn, String businessUnit, long riResultPk) {
        this.risn = risn;
        this.businessUnit = businessUnit;
        this.riResultPk = riResultPk;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRiResultPk() {
        return riResultPk;
    }

    public void setRiResultPk(long riResultPk) {
        this.riResultPk = riResultPk;
    }
}
