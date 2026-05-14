// LINT_TAG 4DF79694121108EF1C0B16957920BB0567E7BE4AC6BFDF1EC9EAB44E63C57DB3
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
 * @author Dhaivat
 */
@Entity
@Table(name = "IP_COMM_TO_CRIT_EXT")
public class IpCommToCritExt extends DomainBase{
    @EmbeddedId
    private IpCommToCritExtId ipCommToCritExtId;
    
    @Transient
    private long ipCommToCritPk;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;

    public IpCommToCritExt() {
        this.ipCommToCritExtId = new IpCommToCritExtId();
    }

    public IpCommToCritExt(long ipCommToCritPk, String revisedBy, Date dateRevised, String rStatus) {
        this.ipCommToCritPk = ipCommToCritPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.rStatus = rStatus;
        this.ipCommToCritExtId = new IpCommToCritExtId();
        this.ipCommToCritExtId.setIpCommToCritPk(ipCommToCritPk);
    }

    public long getIpCommToCritPk() {
        return ipCommToCritPk;
    }

    public void setIpCommToCritPk(long ipCommToCritPk) {
        this.ipCommToCritPk = ipCommToCritPk;
        this.ipCommToCritExtId.setIpCommToCritPk(ipCommToCritPk);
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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public IpCommToCritExtId getIpCommToCritExtId() {
        return ipCommToCritExtId;
    }

    public void setIpCommToCritExtId(IpCommToCritExtId ipCommToCritExtId) {
        this.ipCommToCritExtId = ipCommToCritExtId;
        this.ipCommToCritPk = this.ipCommToCritExtId.getIpCommToCritPk();
    }
}