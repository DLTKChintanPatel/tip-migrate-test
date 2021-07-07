// LINT_TAG C5249CFB304971727CFDD843584CF212C1260F8772CCF92B3731F4A3B94FD37
package com.tiptech.convertriresult.util;

public class RiResultIdent {
    private long risn;
    private String businessUnit;

    public RiResultIdent(long risn, String businessUnit) {
        this.risn = risn;
        this.businessUnit = businessUnit;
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
}
