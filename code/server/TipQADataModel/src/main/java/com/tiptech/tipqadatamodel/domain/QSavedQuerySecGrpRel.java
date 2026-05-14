// LINT_TAG 53700D43B8B61C94C37770F3CC366100CDBFB4BF14BE059565346510B196FA9D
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
@Table(name = "Q_SAVED_QUERY_SEC_GRP_REL")
public class QSavedQuerySecGrpRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "Q_SAVED_QUERY_SEC_GRP_REL_PK")
    private long qSavedQuerySecGrpRelPk;
    @Column(name = "Q_SAVED_QUERY_ID", nullable = false)
    private long qSavedQueryId;
    @Column(name = "AC_SECURITY_GROUP_PK", nullable = false)
    private long acSecurityGroupPk;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;

    public long getqSavedQuerySecGrpRelPk() {
        return qSavedQuerySecGrpRelPk;
    }

    public void setqSavedQuerySecGrpRelPk(long qSavedQuerySecGrpRelPk) {
        this.qSavedQuerySecGrpRelPk = qSavedQuerySecGrpRelPk;
    }

    public long getqSavedQueryId() {
        return qSavedQueryId;
    }

    public void setqSavedQueryId(long qSavedQueryId) {
        this.qSavedQueryId = qSavedQueryId;
    }

    public long getAcSecurityGroupPk() {
        return acSecurityGroupPk;
    }

    public void setAcSecurityGroupPk(long acSecurityGroupPk) {
        this.acSecurityGroupPk = acSecurityGroupPk;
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