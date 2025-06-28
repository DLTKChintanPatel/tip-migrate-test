package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class TcmExcludedLocationCodeId implements Serializable{
    private String locateCode;
    private long revision;
    private String businessUnit;

    public TcmExcludedLocationCodeId() {}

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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof TcmExcludedLocationCodeId that)) return false;
        return getRevision() == that.getRevision() && getLocateCode().equals(that.getLocateCode()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getLocateCode(), getRevision(), getBusinessUnit());
    }
}
