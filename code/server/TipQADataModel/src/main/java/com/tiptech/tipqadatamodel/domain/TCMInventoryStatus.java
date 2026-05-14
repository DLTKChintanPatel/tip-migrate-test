// LINT_TAG 14B57D2800533CCF1EBB888202892C8E53A6FC632FD110C45FF2163209A20170
package com.tiptech.tipqadatamodel.domain;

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

@Entity
@Table(name = "TCM_INV_STAT")
public class TCMInventoryStatus extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_INV_STAT_PK")
    private long tcmInvStatPk;
    @Column(name = "INVENTORY_STATUS", length = 20)
    private String title;
    @Column(name = "STATUS", nullable = false, length = 3)
    private String status;
    @Column(name = "DESCRIPTION", length = 80)
    private String description;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "AUTHOR", length = 20)
    private String author;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "AUTHORED_AT")
    private Date authoredAt;
    @Column(name = "PREVENT_CHECK_IN", nullable = false, length = 1)
    private String preventCheckIn;
    @Column(name = "PREVENT_CHECK_OUT", nullable = false, length = 1)
    private String preventCheckOut;
    @Column(name = "PRE_RELEASE", nullable = false, length = 1)
    private String preReleaseState;
    @Column(name = "DEFAULT_FOR_NEW", nullable = false, length = 1)
    private String defaultForNew;
    @Column(name = "IN_ACTIVE", nullable = false, length = 1)
    private String inActive;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String active;
    @Column(name = "DFLT_OPN_CNTNR_TRNCTN", length = 1)
    private  String dfltOpnCntnrTransVal;
    @Column(name = "ALW_TRANS_ALLOC_LAB_WORK_ONLY", nullable = false, length = 1)
    private String alwTransAllocLabWorkOnly;
    @Column(name = "DEFAULT_FOR_TRACE_CONFIG", length = 1)
    private String defaultForTraceConfig;
    @Column(name = "PREVENT_USE_EXPIRED_MATERIAL", length = 1)
    private String preventUseExpiredMaterial;


    public long getTcmInvStatPk() {
        return tcmInvStatPk;
    }

    public void setTcmInvStatPk(long tcmInvStatPk) {
        this.tcmInvStatPk = tcmInvStatPk;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Date getAuthoredAt() {
        return authoredAt;
    }

    public void setAuthoredAt(Date authoredAt) {
        this.authoredAt = authoredAt;
    }

    public String getPreventCheckIn() {
        return preventCheckIn;
    }

    public void setPreventCheckIn(String preventCheckIn) {
        this.preventCheckIn = preventCheckIn;
    }

    public String getPreventCheckOut() {
        return preventCheckOut;
    }

    public void setPreventCheckOut(String preventCheckOut) {
        this.preventCheckOut = preventCheckOut;
    }

    public String getPreReleaseState() {
        return preReleaseState;
    }

    public void setPreReleaseState(String preReleaseState) {
        this.preReleaseState = preReleaseState;
    }

    public String getDefaultForNew() {
        return defaultForNew;
    }

    public void setDefaultForNew(String defaultForNew) {
        this.defaultForNew = defaultForNew;
    }

    public String getInActive() {
        return inActive;
    }

    public void setInActive(String inActive) {
        this.inActive = inActive;
    }

    public String getActive() {
        return active;
    }

    public void setActive(String active) {
        this.active = active;
    }

    public String getDfltOpnCntnrTransVal() {
        return dfltOpnCntnrTransVal;
    }

    public void setDfltOpnCntnrTransVal(String dfltOpnCntnrTransVal) {
        this.dfltOpnCntnrTransVal = dfltOpnCntnrTransVal;
    }

    public String getAlwTransAllocLabWorkOnly() {
        return alwTransAllocLabWorkOnly;
    }

    public void setAlwTransAllocLabWorkOnly(String alwTransAllocLabWorkOnly) {
        this.alwTransAllocLabWorkOnly = alwTransAllocLabWorkOnly;
    }

    public String getDefaultForTraceConfig() {
        return defaultForTraceConfig;
    }

    public void setDefaultForTraceConfig(String defaultForTraceConfig) {
        this.defaultForTraceConfig = defaultForTraceConfig;
    }
    public String getPreventUseExpiredMaterial() {
        return preventUseExpiredMaterial;
    }

    public void setPreventUseExpiredMaterial(String preventUseExpiredMaterial) {
        this.preventUseExpiredMaterial = preventUseExpiredMaterial;
    }
}