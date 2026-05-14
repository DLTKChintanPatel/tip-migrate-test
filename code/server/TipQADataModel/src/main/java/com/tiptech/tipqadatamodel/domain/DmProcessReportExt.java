// LINT_TAG 6DC3642D14F92354F4797B1D099A58302241BAEB080CBC2E5CA11735099733C6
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
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rs
 */
@IdClass(DmProcessReportExtId.class)
@Entity
@Table(name = "DM_PROCESS_REPORT_EXT")
public class DmProcessReportExt extends DomainBase {
    @Id
    @Column(name = "RPT_HEADER", nullable = false, length = 40)
    private String rptHeader;
    @Id
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;

    public DmProcessReportExt(String rptHeader, String businessUnit, Date dateRevised, String revisedBy) {
        this.rptHeader = rptHeader;
        this.businessUnit = businessUnit;
        this.dateRevised = dateRevised;
        this.revisedBy = revisedBy;
    }

    public DmProcessReportExt() {
    }

    public String getRptHeader() {
        return rptHeader;
    }

    public void setRptHeader(String rptHeader) {
        this.rptHeader = rptHeader;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }
}