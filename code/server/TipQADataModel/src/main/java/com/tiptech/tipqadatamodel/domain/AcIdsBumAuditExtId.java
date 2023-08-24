package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class AcIdsBumAuditExtId implements Serializable {
    private String loginid;
    private String businessUnit;
    private long revision;

    public AcIdsBumAuditExtId() {
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof AcIdsBumAuditExtId that)) return false;
        return getRevision() == that.getRevision() && getLoginid().equals(that.getLoginid()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getLoginid(), getBusinessUnit(), getRevision());
    }
}
