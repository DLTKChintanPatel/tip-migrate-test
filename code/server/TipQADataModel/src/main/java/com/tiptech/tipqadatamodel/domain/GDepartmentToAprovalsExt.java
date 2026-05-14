// LINT_TAG 7F33FA2BB5A4EEC62FD97F634E1C041ECE7673295AB229DD6090A0E631C3981E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rs
 */
@Entity
@Table(name = "G_DEPARTMENT_TO_APROVALS_EXT")
public class GDepartmentToAprovalsExt extends DomainBase {
    @EmbeddedId
    private GDepartmentToAprovalsExtId gDepartmentToAprovalsExtId;
    @Transient
    private long gdepartmentToAprovalsPk;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

    public GDepartmentToAprovalsExt(long gdepartmentToAprovalsPk, String revisedBy, Date dateRevised, String businessUnit) {
        this.gdepartmentToAprovalsPk = gdepartmentToAprovalsPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gDepartmentToAprovalsExtId = new GDepartmentToAprovalsExtId();
        this.gDepartmentToAprovalsExtId.setGdepartmentToAprovalsPk(gdepartmentToAprovalsPk);
    }

    public GDepartmentToAprovalsExt() {
        this.gDepartmentToAprovalsExtId = new GDepartmentToAprovalsExtId();
    }

    public GDepartmentToAprovalsExtId getgDepartmentToAprovalsExtId() {
        return gDepartmentToAprovalsExtId;
    }

    public void setgDepartmentToAprovalsExtId(GDepartmentToAprovalsExtId gDepartmentToAprovalsExtId) {
        this.gDepartmentToAprovalsExtId = gDepartmentToAprovalsExtId;
        this.gdepartmentToAprovalsPk = gDepartmentToAprovalsExtId.getGdepartmentToAprovalsPk();
    }

    public long getGdepartmentToAprovalsPk() {
        return gdepartmentToAprovalsPk;
    }

    public void setGdepartmentToAprovalsPk(long gdepartmentToAprovalsPk) {
        this.gdepartmentToAprovalsPk = gdepartmentToAprovalsPk;
        this.gDepartmentToAprovalsExtId.setGdepartmentToAprovalsPk(gdepartmentToAprovalsPk);
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}