// LINT_TAG 6689630ECF1CD8082CEE9F2ADD883AA0E936AD32BA286B6409941454E9E7D2E7
package com.tiptech.convertriresult.util;

public class RiSrcResultIdent {
    private long srcsn;
    private String businessUnit;

    public RiSrcResultIdent(long srcsn, String businessUnit) {
        this.srcsn = srcsn;
        this.businessUnit = businessUnit;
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
}
