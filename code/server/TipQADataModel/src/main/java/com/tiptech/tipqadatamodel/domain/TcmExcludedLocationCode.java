// LINT_TAG 73438053AE6B55932C088E29F12B2451B3E623A8A6CD8DEB4A1F67850DFAC34C
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "TCM_EXCLUDED_LOCATION_CODE")
public class TcmExcludedLocationCode extends DomainBase{
    @Transient
    private String locateCode;
    @Transient
    private long revision;
    @Transient
    private String businessUnit;

    @EmbeddedId
    private TcmExcludedLocationCodeId tcmExcludedLocationCodeId;

    public TcmExcludedLocationCode() {
        this.tcmExcludedLocationCodeId = new TcmExcludedLocationCodeId();
    }

    public TcmExcludedLocationCode(String locateCode, long revision, String businessUnit) {
        this.locateCode = locateCode;
        this.revision = revision;
        this.businessUnit = businessUnit;
        this.tcmExcludedLocationCodeId = new TcmExcludedLocationCodeId();
        this.tcmExcludedLocationCodeId.setLocateCode(locateCode);
        this.tcmExcludedLocationCodeId.setRevision(revision);
        this.tcmExcludedLocationCodeId.setBusinessUnit(businessUnit);
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
        this.tcmExcludedLocationCodeId.setLocateCode(locateCode);
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
        this.tcmExcludedLocationCodeId.setRevision(revision);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.tcmExcludedLocationCodeId.setBusinessUnit(businessUnit);
    }

    public TcmExcludedLocationCodeId getTcmExcludedLocationCodeId() {
        return tcmExcludedLocationCodeId;
    }

    public void setTcmExcludedLocationCodeId(TcmExcludedLocationCodeId tcmExcludedLocationCodeId) {
        this.tcmExcludedLocationCodeId = tcmExcludedLocationCodeId;
        this.businessUnit = this.tcmExcludedLocationCodeId.getBusinessUnit();
        this.revision = this.tcmExcludedLocationCodeId.getRevision();
        this.locateCode = this.tcmExcludedLocationCodeId.getLocateCode();
    }
}