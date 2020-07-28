// LINT_TAG 7FA312DBCEB27A586D4CB97CE6B5BCB27C88A265CC2E6D03D8D9B9E3BD36A5A4
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class TestInspectDTO extends BaseDTO{

    private String serialnum;
    private long snsn;
    private Long dateCodeQuantity;
    private Long defectQty;
    private String defectnum;
    private Boolean retestInsp;
    private String operation;
    private Long stepOrder;
    private Long stepOrderSub;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)       
    private Date opdatetime;
    private String operator;

    public TestInspectDTO() {
    }

    public TestInspectDTO(SnTransHist record) {
        this.serialnum = record.getSerialnum();
        this.snsn = record.getSnsn();
        this.dateCodeQuantity = record.getDateCodeQuantity();
        this.defectQty = record.getDefectQty();
        this.defectnum = record.getDefectnum();
        this.retestInsp = "T".equals(record.getRetestInsp());
        this.operation = record.getOperation();
        this.stepOrder = record.getStepOrder();
        this.stepOrderSub = record.getStepOrderSub();
        this.opdatetime = record.getOpdatetime();
        this.operator = record.getOperator();
    }

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public Long getDateCodeQuantity() {
        return dateCodeQuantity;
    }

    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }

    public Long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(Long defectQty) {
        this.defectQty = defectQty;
    }

    public String getDefectnum() {
        return defectnum;
    }

    public void setDefectnum(String defectnum) {
        this.defectnum = defectnum;
    }

    public Boolean getRetestInsp() {
        return retestInsp;
    }

    public void setRetestInsp(Boolean retestInsp) {
        this.retestInsp = retestInsp;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public Date getOpdatetime() {
        return opdatetime;
    }

    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }
}
