// LINT_TAG 2737E6019F6AE43301D8CD825DF5A4884ECFEF4AC234924A1B37AD1D501D5367
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_MOTD_EXT")
public class GMotdExt extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "G_MOTD_PK")
     private long GMotdPk;
     @Column(name = "MOTD_SN", nullable = false)
     private long motdSn;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @Column(name = "APPLIES_TO_APQ", nullable = false, length = 1)
     private String appliesToApq;
    @Column(name = "APPLIES_TO_RSK", nullable = false, length = 1)
    private String appliesToRsk;
    @Column(name = "APPLIES_TO_FME", nullable = false, length = 1)
    private String appliesToFme;
    @Column(name = "APPLIES_TO_GT_STOCKROOMS", length = 1024)
    private String appliesToGtStockRooms;
    @Column(name = "APPLIES_TO_CM", nullable = false, length = 1)
    private String appliesToCm;

     @JsonIgnore
     GMotd gMotd;

    public GMotdExt() {
    }

    public long getGMotdPk() {
        return GMotdPk;
    }

    public void setGMotdPk(long GMotdPk) {
        this.GMotdPk = GMotdPk;
    }

    public long getMotdSn() {
        return motdSn;
    }

    public void setMotdSn(long motdSn) {
        this.motdSn = motdSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToApq() {
        return appliesToApq;
    }

    public void setAppliesToApq(String appliesToApq) {
        this.appliesToApq = appliesToApq;
    }

    public String getAppliesToRsk() {
        return appliesToRsk;
    }

    public void setAppliesToRsk(String appliesToRsk) {
        this.appliesToRsk = appliesToRsk;
    }

    public GMotd getgMotd() {
        return gMotd;
    }

    public void setgMotd(GMotd gMotd) {
        this.gMotd = gMotd;
    }

    public String getAppliesToFme() {
        return appliesToFme;
    }

    public void setAppliesToFme(String appliesToFme) {
        this.appliesToFme = appliesToFme;
    }

    public String getAppliesToGtStockRooms() {
        return appliesToGtStockRooms;
    }

    public void setAppliesToGtStockRooms(String appliesToGtStockRooms) {
        this.appliesToGtStockRooms = appliesToGtStockRooms;
    }

    public String getAppliesToCm() {
        return appliesToCm;
    }

    public void setAppliesToCm(String appliesToCm) {
        this.appliesToCm = appliesToCm;
    }
}

