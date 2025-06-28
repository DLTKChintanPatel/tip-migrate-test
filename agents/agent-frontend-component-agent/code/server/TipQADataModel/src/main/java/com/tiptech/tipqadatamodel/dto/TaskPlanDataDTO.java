// LINT_TAG FE6D2685680B678DCF666B3C4076A5A7ADCE1E37DDE16137932E1CBFA3B55F25
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;

public class TaskPlanDataDTO extends BaseDTO{
    
    private String businessUnit;
    private String taskCode;
    private String taskDesc;
    private String ncLetter;
    private String taskComplete;
    private String completedBy;//Added with updateRelation.
    private String inspectComplete;
    private String assignTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateActionDue;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExtended;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInspected;
    private String inspectedBy;
    private Long taskPlanMtsn;
    private Long resultMtsn; 
    private Long attachGrpTaskPlan;
    private Long attachGrpResult;
    private Long taskSequence;
    private String skillLevel;
    private Long escsn;
    private String isResultTextRevised;
    private String preventPriorTaskEditSeq;
    private String taskPlanType;
    private String disposition;//Added with updateRelation.
    private String disLongDesc;//Added with updateRelation.
    private Long ncTaskPlanPk;
    private Long tpsn;
    private Long ncsn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String extendedBy;
    private String isTaskPlanTextRevised;
    private String lastEscLoginid;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private long revision;
    private String whoModified;
    private long lineNumber;
    // index is not coming from the Db    
    private int index;
    // Not in the Db
    private boolean isTaskCompleting;
    private boolean isTaskReopening;
    private boolean isExistInDb;
    private String resultsText;
    private String taskPlanText;

    private String reasonDateExtended;
    
    public TaskPlanDataDTO(){
    }

    
    public TaskPlanDataDTO(Object[] queryResult){
        if (queryResult[0] != null) {
            this.ncTaskPlanPk = ((BigDecimal)queryResult[0]).longValueExact();
        }
        this.taskCode = (String)queryResult[1];
        this.taskDesc = (String)queryResult[2];
        this.ncLetter = (String)queryResult[3];
        this.taskComplete = (String)queryResult[4];
        this.completedBy = (String)queryResult[5];//Added with updateRelation.
        this.inspectComplete = (String)queryResult[6];
        this.assignTo = (String)queryResult[7];
        this.dateActionDue = (Timestamp)queryResult[8];
        this.dateExtended = (Timestamp)queryResult[9];
        this.dateCompleted = (Timestamp)queryResult[10];
        this.dateInspected = (Timestamp)queryResult[11];
        this.inspectedBy = (String)queryResult[12];
        if (queryResult[13] != null) {
            this.taskPlanMtsn = ((BigDecimal)queryResult[13]).longValueExact();
        }
        if (queryResult[14] != null) {
            this.attachGrpTaskPlan = ((BigDecimal)queryResult[14]).longValueExact();
        }
        if (queryResult[15] != null) {
            this.attachGrpResult = ((BigDecimal)queryResult[15]).longValueExact();
        }
        if (queryResult[16] != null) {
            this.taskSequence = ((BigDecimal)queryResult[16]).longValueExact();
        }
        this.skillLevel = (String)queryResult[17];
        if (queryResult[18] != null) {
            this.escsn = ((BigDecimal)queryResult[18]).longValueExact();
        }
        this.isResultTextRevised = (String)queryResult[19];
        this.preventPriorTaskEditSeq = (String)queryResult[20];
        this.taskPlanType = (String)queryResult[21];
        this.disposition = (String)queryResult[22];//Added with updateRelation.
        this.disLongDesc = (String)queryResult[23];//Added with updateRelation.

        if (queryResult[24] != null) {
            this.tpsn = ((BigDecimal)queryResult[24]).longValueExact();
        }
        if (queryResult[25] != null) {
            this.ncsn = ((BigDecimal)queryResult[25]).longValueExact();
        }
        if (queryResult[26] != null) {
            this.resultMtsn = ((BigDecimal)queryResult[26]).longValueExact();
        }
        this.dateModified = (Timestamp) queryResult[27];
        this.extendedBy = (String) queryResult[28];
        this.isTaskPlanTextRevised = (String) queryResult[29];
        this.lastEscLoginid = (String) queryResult[30];
        this.nextEscDate = (Timestamp) queryResult[31];
        this.revision = ((BigDecimal)queryResult[32]).longValueExact();
        this.whoModified = (String) queryResult[33];
        this.businessUnit = (String)queryResult[34];
        this.lineNumber = ((BigDecimal)queryResult[35]).longValueExact();
        this.reasonDateExtended = (String) queryResult[36];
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
    
    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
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

    public Long getResultMtsn() {
        return resultMtsn;
    }

    public void setgetResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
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

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getDisLongDesc() {
        return disLongDesc;
    }

    public void setDisLongDesc(String disLongDesc) {
        this.disLongDesc = disLongDesc;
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

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getExtendedBy() {
        return extendedBy;
    }

    public void setExtendedBy(String extendedBy) {
        this.extendedBy = extendedBy;
    }

    public String getIsTaskPlanTextRevised() {
        return isTaskPlanTextRevised;
    }

    public void setIsTaskPlanTextRevised(String isTaskPlanTextRevised) {
        this.isTaskPlanTextRevised = isTaskPlanTextRevised;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    public boolean isIsTaskCompleting() {
        return isTaskCompleting;
    }

    public void setIsTaskCompleting(boolean isTaskCompleting) {
        this.isTaskCompleting = isTaskCompleting;
    }

    public boolean isIsTaskReopening() {
        return isTaskReopening;
    }

    public void setIsTaskReopening(boolean isTaskReopening) {
        this.isTaskReopening = isTaskReopening;
    }

    public boolean isIsExistInDb() {
        return isExistInDb;
    }

    public void setIsExistInDb(boolean isExistInDb) {
        this.isExistInDb = isExistInDb;
    }

    public String getResultsText() {
        return resultsText;
    }

    public void setResultsText(String resultsText) {
        this.resultsText = resultsText;
    }

    public String getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(String taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getReasonDateExtended() {
        return reasonDateExtended;
    }

    public void setReasonDateExtended(String reasonDateExtended) {
        this.reasonDateExtended = reasonDateExtended;
    }
}
