// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;
import java.io.IOException;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
import java.sql.SQLException;

public class SFEDashboardUnassignedOperationsDataDTO  extends BaseDTO implements Serializable {
    private Long workOrderOperationStepsPk;
    private String operator;
    private String operatorCode;
    private String partNumber;
    private String workOrder;
    private String skillsRequired;
    private String workCenter;
    private Date dateCompletionSchedule;
    private Double sfePriority;
    private Double orderQty;
    private Long standardHours;
    private String BusinessUnit;

    public SFEDashboardUnassignedOperationsDataDTO() {
    }

//    public SFEDashboardUnassignedOperationsDataDTO(Object[] element) {
//        this.operator = (String) element[0];
//        this.operatorCode = (String) element[1];
//        this.partNumber = (String) element[2];
//        this.workOrder = (String) element[3];
//        this.skillsRequired = (String) element[4];
//        this.workCenter = (String) element[5];
//        this.workCenter = (String) element[6];
//        this.dateCompletionSchedule = (Date) element[7];
//        this.sfePriority = (Double) element[8];
//        this.orderQty = (element[9] != null) ? ((BigDecimal) element[9]).longValue() : 0;
//        this.standardHours = (element[10] != null) ? ((BigDecimal) element[10]).longValue() : 0;
//    }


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

    public String getOperatorCode() {
        return operatorCode;
    }

    public void setOperatorCode(String operatorCode) {
        this.operatorCode = operatorCode;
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

    public Double getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(Double orderQty) {
        this.orderQty = orderQty;
    }

    public Long getStandardHours() {
        return standardHours;
    }

    public void setStandardHours(Long standardHours) {
        this.standardHours = standardHours;
    }

    public String getBusinessUnit() {
        return BusinessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        BusinessUnit = businessUnit;
    }
}