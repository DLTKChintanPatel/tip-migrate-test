// LINT_TAG 8C298FC93D261B4889D9D7B71873CBA93B6B0058063F54837F049A0CCB28F79C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;



/**
 *
 * @author pkk
 */
@Entity
@Table(name = "G_VENDOR_SUBTIERS")
public class GVendorSubtiers extends DomainBase {

    @EmbeddedId
    private GVendorSubtiersId gVendorSubtiersId;
    @Transient
    private long GVendorSitesPk;
    @Transient
    private long GVendorPk;
    @Column(name = "SUBTIER_SITE_CODE", length = 50)
    private String subtierSiteCode;

    public GVendorSubtiers() {this.gVendorSubtiersId = new GVendorSubtiersId();}

    public GVendorSubtiers(long GVendorSitesPk, long GVendorPk) {
        this.GVendorPk = GVendorPk;
        this.GVendorSitesPk = GVendorSitesPk;
        this.gVendorSubtiersId = new GVendorSubtiersId(this.getGVendorSitesPk(), this.getGVendorPk());
    }

    public GVendorSubtiers(long GVendorSitesPk, long GVendorPk, String subtierSiteCode) {
        this.GVendorPk = GVendorPk;
        this.GVendorSitesPk = GVendorSitesPk;
        this.subtierSiteCode = subtierSiteCode;
        this.gVendorSubtiersId = new GVendorSubtiersId(this.getGVendorSitesPk(), this.getGVendorPk());
    }

    public long getGVendorSitesPk() {
        return GVendorSitesPk;
    }

    public void setGVendorSitesPk(long GVendorSitesPk) {
        this.GVendorSitesPk = GVendorSitesPk;
        this.gVendorSubtiersId.getGVendorSites().setGVendorSitesPk(GVendorSitesPk);
    }

    public long getGVendorPk() {
        return GVendorPk;
    }

    public void setGVendorPk(long GVendorPk) {
        this.GVendorPk = GVendorPk;
        this.gVendorSubtiersId.getGVendor().setGVendorPk(GVendorPk);
    }

    public GVendorSubtiersId getgVendorSubtiersId() {
        return gVendorSubtiersId;
    }

    public void setgVendorSubtiersId(GVendorSubtiersId gVendorSubtiersId) {
        this.gVendorSubtiersId = gVendorSubtiersId;
        this.GVendorSitesPk = gVendorSubtiersId.getGVendorSites().getGVendorSitesPk();
        this.GVendorPk = gVendorSubtiersId.getGVendor().getGVendorPk();
    }

    public String getSubtierSiteCode() {
        return subtierSiteCode;
    }

    public void setSubtierSiteCode(String subtierSiteCode) {
        this.subtierSiteCode = subtierSiteCode;
    }

    @Override
    public boolean equals(Object obj) {
        GVendorSubtiers noob = (GVendorSubtiers)obj;
        return (GVendorPk == noob.getGVendorPk() && GVendorSitesPk == noob.getGVendorSitesPk());
    }

    @Override
    public int hashCode() {
        int hash = 3;
        hash = 83 * hash + (int) (this.GVendorSitesPk ^ (this.GVendorSitesPk >>> 32));
        hash = 83 * hash + (int) (this.GVendorPk ^ (this.GVendorPk >>> 32));
        return hash;
    }
}