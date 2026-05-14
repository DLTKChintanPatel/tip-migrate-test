package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GVendorSubtiersId implements Serializable {
    private GVendorSites gVendorSites;
    private GVendor gVendor;

    public GVendorSubtiersId() {
        this.gVendorSites = new GVendorSites();
        this.gVendor = new GVendor();
    }

    public GVendorSubtiersId(long GVendorSitesPk, long GVendorPk) {
        this.gVendorSites = new GVendorSites();
        this.gVendor = new GVendor();

        this.gVendorSites.setGVendorSitesPk(GVendorSitesPk);
        this.gVendor.setGVendorPk(GVendorPk);
    }

    public GVendorSites getGVendorSites() {
        return gVendorSites;
    }

    public void setGVendorSites(GVendorSites gVendorSites) {
        this.gVendorSites = gVendorSites;
    }

    public GVendor getGVendor() {
        return gVendor;
    }

    public void setGVendor(GVendor gVendor) {
        this.gVendor = gVendor;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GVendorSubtiersId that)) return false;
        return Objects.equals(getGVendorSites().getGVendorSitesPk(), that.getGVendorSites().getGVendorSitesPk())
                && Objects.equals(getGVendor().getGVendorPk(), that.getGVendor().getGVendorPk());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getGVendorSites().getGVendorSitesPk(), getGVendor().getGVendorPk());
    }
}