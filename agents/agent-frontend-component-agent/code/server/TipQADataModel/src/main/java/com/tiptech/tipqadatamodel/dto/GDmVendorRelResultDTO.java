/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author jmc
 */
public class GDmVendorRelResultDTO {
     private long GDmVendorRelPk;
     private long dmsn;
     private String supplier;
     private String siteCode;
     private String businessUnit;
     private String whoModified;
     private Date dateModified;
     private String dmsnBusinessUnit;
     private String message;     
     private boolean success;

    public GDmVendorRelResultDTO() {
    }

    public long getGDmVendorRelPk() {
        return GDmVendorRelPk;
    }

    public void setGDmVendorRelPk(long GDmVendorRelPk) {
        this.GDmVendorRelPk = GDmVendorRelPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
     
    
    /**
     * Get the value of success
     *
     * @return the value of success
     */
    public boolean isSuccess() {
        return success;
    }

    /**
     * Set the value of success
     *
     * @param success new value of success
     */
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
}
