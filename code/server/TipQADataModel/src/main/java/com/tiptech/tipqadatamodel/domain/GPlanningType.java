// LINT_TAG 36ADA731BED7B9880652EF394A87F6FCB10002487B1A3764908791A61599DEF7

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
@Table(name = "G_PLANNING_TYPE")
public class GPlanningType extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_PLANNING_TYPE_PK")
    private long gPlanningTypePk;
    @Column(name = "PLANNING_TYPE", nullable = false, length = 50)
    private String planningType;
    @Column(name = "PLANNING_DESC", length = 240)
    private String planningDesc;
    @Column(name = "IS_DEFAULT", nullable = false, length = 1)
    private String isDefault;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 23)
    private Date dateModified;

    public long getgPlanningTypePk() {
        return gPlanningTypePk;
    }

    public void setgPlanningTypePk(long gPlanningTypePk) {
        this.gPlanningTypePk = gPlanningTypePk;
    }

    public String getPlanningType() {
        return planningType;
    }

    public void setPlanningType(String planningType) {
        this.planningType = planningType;
    }

    public String getPlanningDesc() {
        return planningDesc;
    }

    public void setPlanningDesc(String planningDesc) {
        this.planningDesc = planningDesc;
    }

    public String getIsDefault() {
        return isDefault;
    }

    public void setIsDefault(String isDefault) {
        this.isDefault = isDefault;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String rStatus) {
        this.RStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
    
}