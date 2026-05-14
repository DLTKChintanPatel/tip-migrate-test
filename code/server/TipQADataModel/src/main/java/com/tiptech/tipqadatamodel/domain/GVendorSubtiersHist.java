// LINT_TAG 8C298FC93D261B4889D9D7B71873CBA93B6B0058063F54837F049A0CCB28F79C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_VENDOR_SUBTIERS_HIST")
public class GVendorSubtiersHist extends DomainBase {
    @Transient
    private long GVendorSitesPk;
    @Transient
    private long GVendorPk;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "G_VENDOR_SITES_PK")
    private GVendorSites gVendorSites;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "G_VENDOR_PK")
    private GVendor gVendor;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_VENDOR_SUBTIERS_HIST_PK")
    private long GVendorSubtiersHistPk;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "SITE_SUPPLIER_REVISION", nullable = false)
    private long siteSupplierRevision;
    @Column(name = "SUBTIER_SITE_CODE", length = 50)
    private String subtierSiteCode;

    public GVendorSubtiersHist() {
        this.gVendor = new GVendor();
        this.gVendorSites = new GVendorSites();
    }

    public long getgVendorSitesPk() {
        return GVendorSitesPk;
    }

    public void setgVendorSitesPk(long gVendorSitesPk) {
        this.GVendorSitesPk = gVendorSitesPk;
        this.gVendorSites.setGVendorSitesPk(gVendorSitesPk);
    }

    public long getgVendorPk() {
        return GVendorPk;
    }

    public void setgVendorPk(long gVendorPk) {
        this.GVendorPk = gVendorPk;
        this.gVendor.setGVendorPk(gVendorPk);
    }

    public GVendorSites getgVendorSites() {
        return gVendorSites;
    }

    public void setgVendorSites(GVendorSites gVendorSites) {
        this.gVendorSites = gVendorSites;
        this.GVendorSitesPk = gVendorSites.getGVendorSitesPk();
    }

    public GVendor getgVendor() {
        return gVendor;
    }

    public void setgVendor(GVendor gVendor) {
        this.gVendor = gVendor;
        this.GVendorPk = gVendor.getGVendorPk();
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

    public String getSubtierSiteCode() {
        return subtierSiteCode;
    }

    public void setSubtierSiteCode(String subtierSiteCode) {
        this.subtierSiteCode = subtierSiteCode;
    }
}