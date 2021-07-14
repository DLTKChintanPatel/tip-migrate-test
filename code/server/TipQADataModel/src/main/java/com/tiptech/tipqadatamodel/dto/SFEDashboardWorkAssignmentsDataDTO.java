// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;
import java.io.IOException;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
import java.sql.SQLException;

public class SFEDashboardWorkAssignmentsDataDTO  extends BaseDTO implements Serializable {
    private Long workOrderOperationStepsPk;
    private String operator;
    private String operationCode;
    private String partNumber;
    private String workOrder;
    private String skillsRequired;
    private String workCenter;
    private Date dateCompletionSchedule;
    private Double sfePriority;
    private BigDecimal orderQty;
    private String stepOrderDesc;
    private Long stepOrder;
    private Long stepOrderSub;
    private Long prioritySequence;

    public SFEDashboardWorkAssignmentsDataDTO() {
    }

    public SFEDashboardWorkAssignmentsDataDTO(Object[] element) {
        this.workOrderOperationStepsPk =(Long) element[0];
        this.operator = (String) element[1];
        this.operationCode = (String) element[2];
        this.partNumber = (String) element[3];
        this.workOrder = (String) element[4];
        this.skillsRequired = (String) element[5];
        this.workCenter = (String) element[6];
        this.dateCompletionSchedule = (Date) element[7];
        this.sfePriority = (Double) element[8];
        this.orderQty = (BigDecimal) element[9];
        this.stepOrderDesc = (String) element[10];
        this.stepOrder= (Long) element[11];
        this.stepOrderSub = (Long) element[12];
        this.prioritySequence = (Long) element[13];
    }

    public Long getWorkOrderOperationStepsPk() {
        return workOrderOperationStepsPk;
    }

    public void setWorkOrderOperationStepsPk(Long workOrderOperationStepsPk) {
        this.workOrderOperationStepsPk = workOrderOperationStepsPk;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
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

    public Long getPrioritySequence() {
        return prioritySequence;
    }

    public void setPrioritySequence(Long prioritySequence) {
        this.prioritySequence = prioritySequence;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getSkillsRequired() {
        return skillsRequired;
    }

    public void setSkillsRequired(String skillsRequired) {
        this.skillsRequired = skillsRequired;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public Date getDateCompletionSchedule() {
        return dateCompletionSchedule;
    }

    public void setDateCompletionSchedule(Date dateCompletionSchedule) {
        this.dateCompletionSchedule = dateCompletionSchedule;
    }

    public Double getSfePriority() {
        return sfePriority;
    }

    public void setSfePriority(Double sfePriority) {
        this.sfePriority = sfePriority;
    }

    public BigDecimal getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(BigDecimal orderQty) {
        this.orderQty = orderQty;
    }
}