/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rjw
 */
public class DeviceApprovalRiRecordDTO {
    private long risn;
    private String receiverNum;
    private String partNumber;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private String inspBy;
    private Date dateInsp;
    private Date dateCompleted;
    private String action;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public void setRisn(BigDecimal risn){
        this.risn = risn.longValue();
    }
    
    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }
    
}
