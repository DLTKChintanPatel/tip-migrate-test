/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

/**
 *
 * @author pkk
 */
public class GVendorSubtiers implements Serializable {
    private long GVendorSitesPk;
    private long GVendorPk;
    
    public GVendorSubtiers() {}
    
    public GVendorSubtiers(long GVendorSitesPk, long GVendorPk) {
        this.GVendorPk = GVendorPk;
        this.GVendorSitesPk = GVendorSitesPk;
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
    public boolean equals(Object obj) {
        GVendorSubtiers noob = (GVendorSubtiers)obj;
        return (GVendorPk == noob.getGVendorPk() && GVendorSitesPk == noob.getGVendorSitesPk());
    }
    
}
