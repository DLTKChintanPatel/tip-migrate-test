// LINT_TAG 387F14DBFD08B9D3DF308D1B3CF16B3236C3946C9A29061AC6E06D6886F05A6A

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class OpTimeLapseBatchRel extends DomainBase {
    private long OpTimeLapseBatchRelPk;
    private long operationTimeLapseDataPk;
    private String batchNumber;
    private String OpCollectionBatchNumber;
    private String whoModified;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String rStatus;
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
