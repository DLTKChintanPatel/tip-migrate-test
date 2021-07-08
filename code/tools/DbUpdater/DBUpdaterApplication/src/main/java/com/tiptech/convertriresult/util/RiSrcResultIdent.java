// LINT_TAG 8A78906F73C760AF71230A68F68A949DF3BD4D9DE179FD4FCE7FF9C105567101
package com.tiptech.convertriresult.util;

public class RiSrcResultIdent {
    private long srcsn;
    private String businessUnit;
    private long riSrcResultPk;

    public RiSrcResultIdent(long srcsn, String businessUnit, long riSrcResultPk) {
        this.srcsn = srcsn;
        this.businessUnit = businessUnit;
        this.riSrcResultPk = riSrcResultPk;
    }

    public long getSrcsn() {
        return srcsn;
    }

    public void setSrcsn(long risn) {
        this.srcsn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRiSrcResultPk() {
        return riSrcResultPk;
    }

    public void setRiSrcResultPk(long riSrcResultPk) {
        this.riSrcResultPk = riSrcResultPk;
    }
}
