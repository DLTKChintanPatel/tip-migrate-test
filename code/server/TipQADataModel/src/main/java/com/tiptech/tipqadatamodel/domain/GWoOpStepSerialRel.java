// LINT_TAG 330335D4F4C0C153582F3A8A03DBFD644FDE6B9D7ACC0B7BF5BFB1CD2F3DD9F8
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

@Entity
@Table(name = "G_WO_OP_STEP_SERIAL_REL")
public class GWoOpStepSerialRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_WO_OP_STEP_SERIAL_REL_PK")
    private long gWoOpStepSerialRelPk;
    @Column(name = "OP_MIN_STEP_SN", nullable = false)
    private long opMinStepSn;
    @Column(name = "G_SERIAL_ASSIGN_PK", nullable = false)
    private long gSerialAssignPk;
    @JsonProperty("rStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public long getgWoOpStepSerialRelPk() {
        return gWoOpStepSerialRelPk;
    }

    public void setgWoOpStepSerialRelPk(long gWoOpStepSerialRelPk) {
        this.gWoOpStepSerialRelPk = gWoOpStepSerialRelPk;
    }

    public long getOpMinStepSn() {
        return opMinStepSn;
    }

    public void setOpMinStepSn(long opMinStepSn) {
        this.opMinStepSn = opMinStepSn;
    }

    public long getgSerialAssignPk() {
        return gSerialAssignPk;
    }

    public void setgSerialAssignPk(long gSerialAssignPk) {
        this.gSerialAssignPk = gSerialAssignPk;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}