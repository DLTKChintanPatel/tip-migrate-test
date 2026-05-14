// LINT_TAG A4051E6649916537024770C0BD00136FCB67E0A70EAD34E8E7178E339D7F983A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author aef
 */
@Entity
@Table(name = "IP_PGRP_TO_CRIT_EXT")
public class IpPgrpToCritExt extends DomainBase{

    @EmbeddedId
    private IpPgrpToCritExtId ipPgrpToCritExtId;
    @Transient
    private long ipPgrpToCritPk;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;

    public IpPgrpToCritExt() {
        super();
        this.ipPgrpToCritExtId = new IpPgrpToCritExtId();
    }
    
    public long getIpPgrpToCritPk() {
        return ipPgrpToCritPk;
    }

    public void setIpPgrpToCritPk(long ipPgrpToCritPk) {
        this.ipPgrpToCritPk = ipPgrpToCritPk;
        this.ipPgrpToCritExtId.setIpPgrpToCritPk(ipPgrpToCritPk);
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public IpPgrpToCritExtId getIpPgrpToCritExtId() {
        return ipPgrpToCritExtId;
    }

    public void setIpPgrpToCritExtId(IpPgrpToCritExtId ipPgrpToCritExtId) {
        this.ipPgrpToCritExtId = ipPgrpToCritExtId;
        this.ipPgrpToCritPk = this.ipPgrpToCritExtId.getIpPgrpToCritPk();
    }
}