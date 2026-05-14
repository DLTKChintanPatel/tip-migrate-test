// LINT_TAG 196FB6182A83874E3AC791F5CBC1F1FACAAFF9F93E4A0F5D55D99D98BE84B60E
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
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
@Table(name = "TCM_WO_RELATION")
public class TCMWORelation {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_WO_RELATION_PK")
    private long tcmWoRelationPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "P_NAME", nullable = false, length = 50)
    private String parentName;
    @Column(name = "C_NAME", nullable = false, length = 50)
    private String childName;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "DESCRIPTION", length = 240)
    private String description;
    @Column(name = "QTY", nullable = false)
    private long quantity;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    @Column(name = "SCH_COMPLETE_DATE")
    private Date scheduledDate;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    @Column(name = "JOB_DATE")
    private Date releaseDate;
    @Column(name = "AUTHOR", length = 20)
    private String author;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "AUTHORED_AT")
    private Date authoredAt;
    @Column(name = "R_STATUS", length = 1)
    private String active;

    public long getTcmWoRelationPk() {
        return tcmWoRelationPk;
    }

    public void setTcmWoRelationPk(long tcmWoRelationPk) {
        this.tcmWoRelationPk = tcmWoRelationPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getParentName() {
        return parentName;
    }

    public void setParentName(String parentName) {
        this.parentName = parentName;
    }

    public String getChildName() {
        return childName;
    }

    public void setChildName(String childName) {
        this.childName = childName;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public long getQuantity() {
        return quantity;
    }

    public void setQuantity(long quantity) {
        this.quantity = quantity;
    }

    public Date getScheduledDate() {
        return scheduledDate;
    }

    public void setScheduledDate(Date scheduledDate) {
        this.scheduledDate = scheduledDate;
    }

    public Date getReleaseDate() {
        return releaseDate;
    }

    public void setReleaseDate(Date releaseDate) {
        this.releaseDate = releaseDate;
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

    public String getActive() {
        return active;
    }

    public void setActive(String active) {
        this.active = active;
    }
}