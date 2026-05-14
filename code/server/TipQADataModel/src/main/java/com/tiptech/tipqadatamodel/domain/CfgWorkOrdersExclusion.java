// LINT_TAG 7D4E409303A400342D766277A636F65582BF854F9E9025A4795C4B28305A189F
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
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "CFG_WORK_ORDERS_EXCLUSION")
public class CfgWorkOrdersExclusion {
    @Column(name = "WORK_ORDER_TYPE", nullable = false, length = 50)
    private String workOrderType;
    @Column(name = "HOST_ORGANIZATION", nullable = false, length = 10)
    private String hostOrganization;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CFG_WORK_ORDERS_EXCLUSION_PK")
    private long cfgWorkOrdersExclusionPk;

    public String getWorkOrderType() {
        return workOrderType;
    }

    public void setWorkOrderType(String workOrderType) {
        this.workOrderType = workOrderType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public long getCfgWorkOrdersExclusionPk() {
        return cfgWorkOrdersExclusionPk;
    }

    public void setCfgWorkOrdersExclusionPk(long cfgWorkOrdersExclusionPk) {
        this.cfgWorkOrdersExclusionPk = cfgWorkOrdersExclusionPk;
    }
}