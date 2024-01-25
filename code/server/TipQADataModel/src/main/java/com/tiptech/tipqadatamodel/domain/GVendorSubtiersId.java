package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GVendorSubtiersId implements Serializable {
    private long GVendorSitesPk;
    private long GVendorPk;

    public GVendorSubtiersId() {
    }

    public GVendorSubtiersId(long GVendorSitesPk, long GVendorPk) {
        this.GVendorSitesPk = GVendorSitesPk;
        this.GVendorPk = GVendorPk;
    }

    public long getGVendorSitesPk() {
        return GVendorSitesPk;
    }

    public void setGVendorSitesPk(long GVendorSitesPk) {
        this.GVendorSitesPk = GVendorSitesPk;
    }

    public long getGVendorPk() {
        return GVendorPk;
    }

    public void setGVendorPk(long GVendorPk) {
        this.GVendorPk = GVendorPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GVendorSubtiersId that)) return false;
        return getGVendorSitesPk() == that.getGVendorSitesPk() && getGVendorPk() == that.getGVendorPk();
    }

    @Override
    public int hashCode() {
        return Objects.hash(getGVendorSitesPk(), getGVendorPk());
    }
}
