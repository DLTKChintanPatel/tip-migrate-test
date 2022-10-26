// LINT_TAG 73438053AE6B55932C088E29F12B2451B3E623A8A6CD8DEB4A1F67850DFAC34C
package com.tiptech.tipqadatamodel.domain;

public class TcmExcludedLocationCode extends DomainBase{
    private String locateCode;
    private long revision;
    private String businessUnit;

    public TcmExcludedLocationCode() {

    }

    public TcmExcludedLocationCode(String locateCode, long revision, String businessUnit) {
        this.locateCode = locateCode;
        this.revision = revision;
        this.businessUnit = businessUnit;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
