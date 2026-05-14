// LINT_TAG 34D05B0653ABEC2CCD54B14C06D2499657C5A12D5CD9A676491CF1467B36308D
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "SN_LOWER_LEVEL_EXT")
public class SnLowerLevelExt extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_LOWER_LEVEL_PK")
    private long snLowerLevelPk;
    @Column(name = "CONTAINER", length = 50)
    private String container;
    @Column(name = "INVENTORY_ITEM_NUMBER", length = 60)
    private String inventoryItemNumber;
    @Column(name = "TRACE_BY_INVENTORY_ITEM_NUMBER", nullable = false, length = 1)
    private String traceByInventoryItemNumber;
    @Column(name = "SHELF_LIFE_EXPIRATION", length = 7)
    private Date shelfLifeExpiration;
    @Column(name = "SHELF_LIFE_WIP_EXPIRATION", length = 7)
    private Date shelfLifeWipExpiration;
    @Column(name = "CURE_STEP_ORDER")
    private Long cureStepOrder;
    @Column(name = "CURE_SUB_STEP_ORDER")
    private Long cureSubStepOrder;
    @Column(name = "BLD_INVT_ABBRV", length = 20)
    private String bldInvtAbbrv;
    @Column(name = "BLD_PROJ_ABBRV", length = 6)
    private String bldProjAbbrv;
    @Column(name = "SASY_INVT_ABBRV", length = 20)
    private String sasyInvtAbbrv;
    @Column(name = "RM_INVT_ABBRV", length = 20)
    private String rmInvtAbbrv;
    @Column(name = "CS_INVT_ABBRV", length = 20)
    private String csInvtAbbrv;

    @JsonIgnore
    @Transient
    private SnLowerLevel snLowerLevel;

    public void setSnLowerLevelPk(long snLowerLevelPk) {
        this.snLowerLevelPk = snLowerLevelPk;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public void setShelfLifeExpiration(Date shelfLifeExpiration) {
        this.shelfLifeExpiration = shelfLifeExpiration;
    }

    public void setShelfLifeWipExpiration(Date shelfLifeWipExpiration) {
        this.shelfLifeWipExpiration = shelfLifeWipExpiration;
    }

    public void setSnLowerLevel(SnLowerLevel snLowerLevel) {
        this.snLowerLevel = snLowerLevel;
    }

    public long getSnLowerLevelPk() {
        return snLowerLevelPk;
    }

    public String getContainer() {
        return container;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public Date getShelfLifeExpiration() {
        return shelfLifeExpiration;
    }

    public Date getShelfLifeWipExpiration() {
        return shelfLifeWipExpiration;
    }

    public SnLowerLevel getSnLowerLevel() {
        return snLowerLevel;
    }

    public Long getCureStepOrder() {
        return cureStepOrder;
    }

    public void setCureStepOrder(Long cureStepOrder) {
        this.cureStepOrder = cureStepOrder;
    }

    public Long getCureSubStepOrder() {
        return cureSubStepOrder;
    }

    public void setCureSubStepOrder(Long cureSubStepOrder) {
        this.cureSubStepOrder = cureSubStepOrder;
    }

    public String getBldInvtAbbrv() {
        return bldInvtAbbrv;
    }

    public String getBldProjAbbrv() {
        return bldProjAbbrv;
    }

    public String getSasyInvtAbbrv() {
        return sasyInvtAbbrv;
    }

    public String getRmInvtAbbrv() {
        return rmInvtAbbrv;
    }

    public String getCsInvtAbbrv() {
        return csInvtAbbrv;
    }
    public void setBldInvtAbbrv(String bldInvtAbbrv) {
        this.bldInvtAbbrv = bldInvtAbbrv;
    }

    public void setBldProjAbbrv(String bldProjAbbrv) {
        this.bldProjAbbrv = bldProjAbbrv;
    }

    public void setSasyInvtAbbrv(String sasyInvtAbbrv) {
        this.sasyInvtAbbrv = sasyInvtAbbrv;
    }

    public void setRmInvtAbbrv(String rmInvtAbbrv) {
        this.rmInvtAbbrv = rmInvtAbbrv;
    }

    public void setCsInvtAbbrv(String csInvtAbbrv) {
        this.csInvtAbbrv = csInvtAbbrv;
    }

}