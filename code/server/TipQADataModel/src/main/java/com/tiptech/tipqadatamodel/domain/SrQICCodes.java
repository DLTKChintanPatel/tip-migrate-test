// LINT_TAG CD44330BBDB12CCAC1B4A156F360C4AC0AF714BEB54ECE226F845997C8CAF683
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Dhaivat
 */
@Entity
@Table(name = "SR_QIC_CODES")
public class SrQICCodes extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "QIC_CODE_PK")
    private long qicCodesPk;
    @Column(name = "QIC_CODE", nullable = false, length = 10)
    private String qicCode;
    @Column(name = "QIC_DESC", nullable = false, length = 50)
    private String qicDesc;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", length = 7)
    private Date dateRevised;
    
    public SrQICCodes() {
    }

    public SrQICCodes(long qicCodesPk, String businessUnit) {
        this.qicCodesPk = qicCodesPk;
        this.businessUnit = businessUnit;
    }

    public SrQICCodes(long qicCodesPk, String qicCode, String qicDesc, String businessUnit, String RStatus, String revisedBy, Date dateRevised) {
        this.qicCodesPk = qicCodesPk;
        this.qicCode = qicCode;
        this.qicDesc = qicDesc;
        this.businessUnit = businessUnit;
        this.RStatus = RStatus;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
    }

    public long getQicCodesPk() {
        return qicCodesPk;
    }

    public void setQicCodesPk(long qicCodesPk) {
        this.qicCodesPk = qicCodesPk;
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
    }

    public String getQicDesc() {
        return qicDesc;
    }

    public void setQicDesc(String qicDesc) {
        this.qicDesc = qicDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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
    
    
}