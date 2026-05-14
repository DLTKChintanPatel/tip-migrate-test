// LINT_TAG 1771A76083EE0C4FE2CDF9D5F7658C82D0D72EADF0672536D5C7B93EC20B94D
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
@Table(name = "IP_PROCESS_TO_CRIT_EXT")
public class IpProcessToCritExt extends DomainBase{

    @EmbeddedId
    private IpProcessToCritExtId ipProcessToCritExtId;
    @Transient
    private Long ipProcessToCritPk;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;

    public IpProcessToCritExt(){
        super();
        this.ipProcessToCritExtId = new IpProcessToCritExtId();
    }

    public Long getIpProcessToCritPk() {
        return this.ipProcessToCritPk;
    }

    public void setIpProcessToCritPk(Long ipProcessToCritPk) {
        this.ipProcessToCritPk = ipProcessToCritPk;
        this.ipProcessToCritExtId.setIpProcessToCritPk(ipProcessToCritPk);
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

    public IpProcessToCritExtId getIpProcessToCritExtId() {
        return ipProcessToCritExtId;
    }

    public void setIpProcessToCritExtId(IpProcessToCritExtId ipProcessToCritExtId) {
        this.ipProcessToCritExtId = ipProcessToCritExtId;
        this.ipProcessToCritPk = this.ipProcessToCritExtId.getIpProcessToCritPk();
    }
    
}