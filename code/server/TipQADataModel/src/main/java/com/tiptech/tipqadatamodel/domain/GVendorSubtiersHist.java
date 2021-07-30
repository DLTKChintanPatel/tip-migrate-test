// LINT_TAG 8C298FC93D261B4889D9D7B71873CBA93B6B0058063F54837F049A0CCB28F79C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

public class GVendorSubtiersHist extends DomainBase {
    private long GVendorSitesPk;
    private long GVendorPk;
    private long GVendorSubtiersHistPk;
    private String RStatus;
    private long siteSupplierRevision;

    public GVendorSubtiersHist() {}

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

    public long getGVendorSubtiersHistPk() {
        return GVendorSubtiersHistPk;
    }

    public void setGVendorSubtiersHistPk(long GVendorSubtiersHistPk) {
        this.GVendorSubtiersHistPk = GVendorSubtiersHistPk;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public long getSiteSupplierRevision() {
        return siteSupplierRevision;
    }

    public void setSiteSupplierRevision(long siteSupplierRevision) {
        this.siteSupplierRevision = siteSupplierRevision;
    }
}
