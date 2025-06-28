// LINT_TAG 53CE2DE5436539ABAB0DDE8345C1ED6E3C4E4742B73D917D114D323CA609E055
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

/**
 *
 * @author rs
 */
public class GtRepairExt extends DomainBase {
    private GtRepairExtId gtRepairExtId;
    private long repairSn;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String businessUnit;

    public GtRepairExt(long repairSn, String revisedBy, Date dateRevised, String businessUnit) {
        this.repairSn = repairSn;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gtRepairExtId = new GtRepairExtId();
        this.gtRepairExtId.setRepairSn(repairSn);
        this.gtRepairExtId.setBusinessUnit(businessUnit);
    }


    public GtRepairExt() {
        this.gtRepairExtId = new GtRepairExtId();
    }

    public long getRepairSn() {
        return repairSn;
    }

    public void setRepairSn(long repairSn) {
        this.repairSn = repairSn;
        this.gtRepairExtId.setRepairSn(repairSn);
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
        this.gtRepairExtId.setBusinessUnit(businessUnit);
    }

    public GtRepairExtId getGtRepairExtId() {
        return gtRepairExtId;
    }

    public void setGtRepairExtId(GtRepairExtId gtRepairExtId) {
        this.gtRepairExtId = gtRepairExtId;
        this.repairSn = this.gtRepairExtId.getRepairSn();
        this.businessUnit = this.gtRepairExtId.getBusinessUnit();
    }
}
