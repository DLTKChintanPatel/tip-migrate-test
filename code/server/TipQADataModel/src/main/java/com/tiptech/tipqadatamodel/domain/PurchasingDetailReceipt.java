// LINT_TAG CCC5E912AB4A9A5534CAE6C20942B457167ECD27B28B1FC200418526323365D3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;

/**
 *
 * @author mwi
 */
public class PurchasingDetailReceipt {
    private String receiverNumber;
    private String project;
    private BigDecimal qtyOrdered;
    private BigDecimal qtyDelivered;
    private String transactionType;
    private String hostMrpType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date hostLastImportDate;
    private String hostOrganization;
    private long poDistributionId;
    private long projectId;
    private long taskId;
    private BigDecimal qtyCancelled;
    private BigDecimal lotQty;
    private String inspStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    private String poNumber;
    private Long poLine;
    
    
    public PurchasingDetailReceipt(Object[] queryResult) {
        this.receiverNumber = (String)queryResult[0];
        this.project = (String)queryResult[1];
        this.qtyOrdered = (BigDecimal)queryResult[2];
        this.qtyDelivered = (BigDecimal)queryResult[3];
        this.transactionType = (String)queryResult[4];
        this.hostMrpType = (String)queryResult[5];
        this.hostLastImportDate = (Date)queryResult[6];
        this.hostOrganization = (String)queryResult[7];
        if (!isNull(queryResult[8])) {
            long distId = ((BigDecimal)queryResult[8]).longValue();
            this.poDistributionId = distId;
        }
        if (!isNull(queryResult[9])) {
            long projId = ((BigDecimal)queryResult[9]).longValue();
            this.projectId = projId;
        }
        if (!isNull(queryResult[10])) {
            long taskId = ((BigDecimal)queryResult[10]).longValue();
            this.taskId = taskId;
        }
        this.qtyCancelled = (BigDecimal)queryResult[11];
        this.lotQty = (BigDecimal)queryResult[12];
        this.inspStatus = (String)queryResult[13];
        this.dateRec = (Date)queryResult[14];
        this.poNumber = (String)queryResult[15];
        this.poLine = queryResult[16] == null ? 0L : ((Number)queryResult[16]).longValue();
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public BigDecimal getQtyOrdered() {
        return qtyOrdered;
    }

    public void setQtyOrdered(BigDecimal qtyOrdered) {
        this.qtyOrdered = qtyOrdered;
    }

    public BigDecimal getQtyDelivered() {
        return qtyDelivered;
    }

    public void setQtyDelivered(BigDecimal qtyDelivered) {
        this.qtyDelivered = qtyDelivered;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public long getPoDistributionId() {
        return poDistributionId;
    }

    public void setPoDistributionId(long poDistributionId) {
        this.poDistributionId = poDistributionId;
    }

    public long getProjectId() {
        return projectId;
    }

    public void setProjectId(long projectId) {
        this.projectId = projectId;
    }

    public long getTaskId() {
        return taskId;
    }

    public void setTaskId(long taskId) {
        this.taskId = taskId;
    }

    public BigDecimal getQtyCancelled() {
        return qtyCancelled;
    }

    public void setQtyCancelled(BigDecimal qtyCancelled) {
        this.qtyCancelled = qtyCancelled;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }
    
    
    
}
