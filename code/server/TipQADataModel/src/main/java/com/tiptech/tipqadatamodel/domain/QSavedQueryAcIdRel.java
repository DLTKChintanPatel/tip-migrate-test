// LINT_TAG B67599FB9539AA23F1687809732D474813632A6611D5601D5808D9CDC38F0835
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
@Table(name = "Q_SAVED_QUERY_AC_ID_REL")
public class QSavedQueryAcIdRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "Q_SAVED_QUERY_AC_ID_REL_PK")
    private long qSavedQueryAcIdRelPk;
    @Column(name = "Q_SAVED_QUERY_ID", nullable = false)
    private long qSavedQueryId;
    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginid;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public long getqSavedQueryAcIdRelPk() {
        return qSavedQueryAcIdRelPk;
    }

    public void setqSavedQueryAcIdRelPk(long qSavedQueryAcIdRelPk) {
        this.qSavedQueryAcIdRelPk = qSavedQueryAcIdRelPk;
    }

    public long getqSavedQueryId() {
        return qSavedQueryId;
    }

    public void setqSavedQueryId(long qSavedQueryId) {
        this.qSavedQueryId = qSavedQueryId;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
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