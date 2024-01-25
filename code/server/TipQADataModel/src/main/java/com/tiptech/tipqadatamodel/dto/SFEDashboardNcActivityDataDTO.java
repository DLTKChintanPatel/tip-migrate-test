// LINT_TAG 8C5817D855CBD19ABC3BEDAAFAEF929BA4A1F4EDD62D544819355776403EE3CC
package com.tiptech.tipqadatamodel.dto;
import java.io.Serializable;
import java.util.Date;


public class SFEDashboardNcActivityDataDTO  extends BaseDTO implements Serializable {
    private String ncNumber;
    private String operatorCode;
    private String partNumber;
    private String author;
    private String responsible;
    private Date dateCreated;
    private String workOrder;
    private String businessUnit;
    private String ncStatus;
    private String taskCode;
    private String taskPlanAssignTo;

    public SFEDashboardNcActivityDataDTO() {
    }

    public SFEDashboardNcActivityDataDTO(Object[] element) {
        this.ncNumber = (String) element[0];
        this.operatorCode = (String) element[1];
        this.partNumber = (String) element[2];
        this.author = (String) element[3];
        this.responsible = (String) element[4];
        this.dateCreated = (Date)element[5];
        this.workOrder = (String) element[6];
        this.businessUnit = (String) element[7];
        this.ncStatus = (String) element[8];
        this.taskCode = (String) element[9];
        this.taskPlanAssignTo = (String) element[10];
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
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

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getResponsible() {
        return responsible;
    }

    public void setResponsible(String responsible) {
        this.responsible = responsible;
    }

    public Date getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(Date dateCreated) {
        this.dateCreated = dateCreated;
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

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }

    public String getTaskPlanAssignTo() {
        return taskPlanAssignTo;
    }

    public void setTaskPlanAssignTo(String taskPlanAssignTo) {
        this.taskPlanAssignTo = taskPlanAssignTo;
    }
}