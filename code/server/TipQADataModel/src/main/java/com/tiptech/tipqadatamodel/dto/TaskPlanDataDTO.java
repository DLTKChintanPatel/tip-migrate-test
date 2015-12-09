//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.sql.Timestamp;
import java.util.Date;

public class TaskPlanDataDTO extends BaseDTO{
    
    private String taskCode;
    private String taskDesc;
    private String ncLetter;
    private String taskComplete;
    private String assignTo;
    private Date dateActionDue;
    private Date dateExtended;
    private Date dateCompleted;
    private Date dateInspected;
    private String inspectedBy;
    private Long taskPlanMtsn;
    private Long attachGrpTaskPlan;
    private Long attachGrpResult;
    private Long taskSequence;
    private String skillLevel;
    private Long escsn;
    private String isResultTextRevised;
    private String preventPriorTaskEditSeq;
    private String taskPlanType;
    
    public TaskPlanDataDTO(Object[] queryResult){
        this.taskCode = (String)queryResult[0];
        this.taskDesc = (String)queryResult[1];
        this.ncLetter = (String)queryResult[2];
        this.taskComplete = (String)queryResult[3];
        this.assignTo = (String)queryResult[4];
        this.dateActionDue = (Timestamp)queryResult[5];
        this.dateExtended = (Timestamp)queryResult[6];
        this.dateCompleted = (Timestamp)queryResult[7];
        this.dateInspected = (Timestamp)queryResult[8];
        this.inspectedBy = (String)queryResult[9];
        this.taskPlanMtsn = (Long)queryResult[10];
        this.attachGrpTaskPlan = (Long)queryResult[11];
        this.attachGrpResult = (Long)queryResult[12];
        this.taskSequence = (Long)queryResult[13];
        this.skillLevel = (String)queryResult[14];
        this.escsn = (Long)queryResult[15];
        this.isResultTextRevised = (String)queryResult[16];
        this.preventPriorTaskEditSeq = (String)queryResult[17];
        this.taskPlanType = (String)queryResult[18];
    }

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }

    public String getTaskDesc() {
        return taskDesc;
    }

    public void setTaskDesc(String taskDesc) {
        this.taskDesc = taskDesc;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getTaskComplete() {
        return taskComplete;
    }

    public void setTaskComplete(String taskComplete) {
        this.taskComplete = taskComplete;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public Date getDateActionDue() {
        return dateActionDue;
    }

    public void setDateActionDue(Date dateActionDue) {
        this.dateActionDue = dateActionDue;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getDateInspected() {
        return dateInspected;
    }

    public void setDateInspected(Date dateInspected) {
        this.dateInspected = dateInspected;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public Long getTaskPlanMtsn() {
        return taskPlanMtsn;
    }

    public void setTaskPlanMtsn(Long taskPlanMtsn) {
        this.taskPlanMtsn = taskPlanMtsn;
    }

    public Long getAttachGrpTaskPlan() {
        return attachGrpTaskPlan;
    }

    public void setAttachGrpTaskPlan(Long attachGrpTaskPlan) {
        this.attachGrpTaskPlan = attachGrpTaskPlan;
    }

    public Long getAttachGrpResult() {
        return attachGrpResult;
    }

    public void setAttachGrpResult(Long attachGrpResult) {
        this.attachGrpResult = attachGrpResult;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }

    public String getIsResultTextRevised() {
        return isResultTextRevised;
    }

    public void setIsResultTextRevised(String isResultTextRevised) {
        this.isResultTextRevised = isResultTextRevised;
    }

    public String getPreventPriorTaskEditSeq() {
        return preventPriorTaskEditSeq;
    }

    public void setPreventPriorTaskEditSeq(String preventPriorTaskEditSeq) {
        this.preventPriorTaskEditSeq = preventPriorTaskEditSeq;
    }

    public String getTaskPlanType() {
        return taskPlanType;
    }

    public void setTaskPlanType(String taskPlanType) {
        this.taskPlanType = taskPlanType;
    }
}
