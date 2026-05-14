// LINT_TAG 562CA2A34A05D8B1AA8FBDB65E6AB99B3F90834A90840906B3FEE83AF5503446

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
@Table(name = "OP_TIME_LAPSE_BATCH_REL")
public class OpTimeLapseBatchRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "OP_TIME_LAPSE_BATCH_REL_PK")
    private long OpTimeLapseBatchRelPk;
    @Column(name = "OPERATION_TIME_LAPSE_DATA_PK", nullable = false)
    private long operationTimeLapseDataPk;
    @Column(name = "BATCH_NUMBER", nullable = false, length = 3)
    private String batchNumber;
    @Column(name = "OP_COLLECTION_BATCH_NUMBER", nullable = false, length = 3)
    private String OpCollectionBatchNumber;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
    private Date dateModified;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "SNSN", nullable = false)
    private long snsn;

    public long getOpTimeLapseBatchRelPk() {
        return OpTimeLapseBatchRelPk;
    }

    public void setOpTimeLapseBatchRelPk(long OpTimeLapseBatchRelPk) {
        this.OpTimeLapseBatchRelPk = OpTimeLapseBatchRelPk;
    }
    public long getOperationTimeLapseDataPk() {
        return operationTimeLapseDataPk;
    }

    public void setOperationTimeLapseDataPk(long operationTimeLapseDataPk) {
        this.operationTimeLapseDataPk = operationTimeLapseDataPk;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getOpCollectionBatchNumber() {
        return OpCollectionBatchNumber;
    }

    public void setOpCollectionBatchNumber(String OpCollectionBatchNumber) {
        this.OpCollectionBatchNumber = OpCollectionBatchNumber;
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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }
}