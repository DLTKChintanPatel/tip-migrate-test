// LINT_TAG F019FC53C00C218DEB9E3130B275BA00A5CC1B5AE5E5BCDD3E8B4E57AA479A65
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
@Table(name = "CM_CHANGE_PRIORITY")
public class CmChangePriority extends DomainBase {
     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "CM_CHANGE_PRIORITY_PK")
     private long CmChangePriorityPk;
     @Column(name = "CHANGE_PRIORITY", nullable = false, length = 20)
     private String changePriority;
     @Column(name = "CHANGE_PRIORITY_DESC", length = 255)
     private String changePriorityDesc;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @JsonProperty("RStatus")
     @Column(name = "R_STATUS", nullable = false, length = 1)
     private String RStatus;
     @Column(name = "REVISED_BY", length = 8)
     private String revisedBy;
     @JsonSerialize(using=UTCDateSerializer.class)
     @JsonDeserialize(using=UTCDateDeserializer.class)
     @Column(name = "DATE_REVISED", length = 7)
     private Date dateRevised;

    public CmChangePriority() {
    }

    public long getCmChangePriorityPk() {
        return CmChangePriorityPk;
    }

    public void setCmChangePriorityPk(long cmChangePriorityPk) {
        CmChangePriorityPk = cmChangePriorityPk;
    }

    public String getChangePriority() {
        return changePriority;
    }

    public void setChangePriority(String changePriority) {
        this.changePriority = changePriority;
    }

    public String getChangePriorityDesc() {
        return changePriorityDesc;
    }

    public void setChangePriorityDesc(String changePriorityDesc) {
        this.changePriorityDesc = changePriorityDesc;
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

