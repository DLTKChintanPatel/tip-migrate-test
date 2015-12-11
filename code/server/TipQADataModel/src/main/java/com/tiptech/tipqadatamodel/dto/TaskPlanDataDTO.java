//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;

public class TaskPlanDataDTO extends BaseDTO{
    
    private String taskCode;
    private String taskDesc;
    private String ncLetter;
    private String taskComplete;
    private String inspectComplete;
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
    private Long ncTaskPlanPk;
    private Long tpsn;
    private Long ncsn;
    
    public TaskPlanDataDTO(Object[] queryResult){
        this.taskCode = (String)queryResult[0];
        this.taskDesc = (String)queryResult[1];
        this.ncLetter = (String)queryResult[2];
        this.taskComplete = (String)queryResult[3];
        this.inspectComplete = (String)queryResult[4];
        this.assignTo = (String)queryResult[5];
        this.dateActionDue = (Timestamp)queryResult[6];
        this.dateExtended = (Timestamp)queryResult[7];
        this.dateCompleted = (Timestamp)queryResult[8];
        this.dateInspected = (Timestamp)queryResult[9];
        this.inspectedBy = (String)queryResult[10];
        if (queryResult[11] != null)
            this.taskPlanMtsn = ((BigDecimal)queryResult[11]).longValueExact();
        if (queryResult[12] != null)
            this.attachGrpTaskPlan = ((BigDecimal)queryResult[12]).longValueExact();
        if (queryResult[13] != null)
            this.attachGrpResult = ((BigDecimal)queryResult[13]).longValueExact();
        if (queryResult[14] != null)
            this.taskSequence = ((BigDecimal)queryResult[14]).longValueExact();
        this.skillLevel = (String)queryResult[15];
        if (queryResult[16] != null)
            this.escsn = ((BigDecimal)queryResult[16]).longValueExact();
        this.isResultTextRevised = (String)queryResult[17];
        this.preventPriorTaskEditSeq = (String)queryResult[18];
        this.taskPlanType = (String)queryResult[19];
        if (queryResult[20] != null)
            this.ncTaskPlanPk = ((BigDecimal)queryResult[20]).longValueExact();
        if (queryResult[21] != null)
            this.tpsn = ((BigDecimal)queryResult[21]).longValueExact();
        if (queryResult[22] != null)
            this.ncsn = ((BigDecimal)queryResult[22]).longValueExact();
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
    
    public String getInspectComplete() {
        return inspectComplete;
    }

    public void setInspectComplete(String inspectComplete) {
        this.inspectComplete = inspectComplete;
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

    public Long getNcTaskPlanPk() {
        return ncTaskPlanPk;
    }

    public void setNcTaskPlanPk(Long ncTaskPlanPk) {
        this.ncTaskPlanPk = ncTaskPlanPk;
    }

    public Long getTpsn() {
        return tpsn;
    }

    public void setTpsn(Long tpsn) {
        this.tpsn = tpsn;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

}
