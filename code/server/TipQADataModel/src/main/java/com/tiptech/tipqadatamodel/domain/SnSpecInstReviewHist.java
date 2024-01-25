// LINT_TAG 76AD06A3CA3932E66ACABEB5FC2913A7B060954E083C3CDA3ABD50DE2119E491

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class SnSpecInstReviewHist extends DomainBase {
    private long snSpecInstReviewHistPk;
    private String operationCode;
    private String workOrder;
    private String businessUnit;
    private String acknowledgedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateAcknowledged;
    private long stepOrder;
    private long stepOrderSub;

    public long getSnSpecInstReviewHistPk() {
        return snSpecInstReviewHistPk;
    }

    public void setSnSpecInstReviewHistPk(long snSpecInstReviewHistPk) {
        this.snSpecInstReviewHistPk = snSpecInstReviewHistPk;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAcknowledgedBy() {
        return acknowledgedBy;
    }

    public void setAcknowledgedBy(String acknowledgedBy) {
        this.acknowledgedBy = acknowledgedBy;
    }

    public Date getDateAcknowledged() {
        return dateAcknowledged;
    }

    public void setDateAcknowledged(Date dateAcknowledged) {
        this.dateAcknowledged = dateAcknowledged;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
}
