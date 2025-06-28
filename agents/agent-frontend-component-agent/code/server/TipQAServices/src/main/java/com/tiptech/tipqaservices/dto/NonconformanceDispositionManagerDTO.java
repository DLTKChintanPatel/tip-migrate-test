// LINT_TAG A9C4508B59F3EB01E8441CD659A3F51DCA7DAA3BDFBF1F0F98C0BF6026215792
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class NonconformanceDispositionManagerDTO extends BaseDTO{
    
    private long ncDispManagerPk;
    private long ncsn;
    private String ncLetter;
    private Long lineNumber;
    private String ncLine;
    private String businessUnit;
    private String disposition;
    private String taskCode;
    private String actionComplete;
    private String actionCompletedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateActionCompleted;
    private String inspectionComplete;
    private String inspectedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateInspected;
    private Long revision;
    private Long actionNeededMtsn;
    private long attachmentGrpActionNeeded;
    private Long actionTakenMtsn;
    private long attachmentGrpActionTaken;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    
    public long getNcDispManagerPk() {
        return this.ncDispManagerPk;
    }
    public void setNcDispManagerPk(long ncDispManagerPk) {
        this.ncDispManagerPk = ncDispManagerPk;
    }
    public long getNcsn() {
        return this.ncsn;
    }
    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }
    public String getNcLetter() {
        return this.ncLetter;
    }
    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }
    public Long getLineNumber() {
        return this.lineNumber;
    }
    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }
    public String getNcLine() {
        return this.ncLine;
    }
    public void setNcLine(String ncLine) {
        this.ncLine = ncLine;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getDisposition() {
        return this.disposition;
    }
    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }
    public String getTaskCode() {
        return this.taskCode;
    }
    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }
    public String getActionComplete() {
        return this.actionComplete;
    }
    public void setActionComplete(String actionComplete) {
        this.actionComplete = actionComplete;
    }
    public String getActionCompletedBy() {
        return this.actionCompletedBy;
    }
    public void setActionCompletedBy(String actionCompletedBy) {
        this.actionCompletedBy = actionCompletedBy;
    }
    public Date getDateActionCompleted() {
        return this.dateActionCompleted;
    }
    public void setDateActionCompleted(Date dateActionCompleted) {
        this.dateActionCompleted = dateActionCompleted;
    }    
    public String getInspectionComplete() {
        return this.inspectionComplete;
    }
    public void setInspectionComplete(String inspectionComplete) {
        this.inspectionComplete = inspectionComplete;
    }
    public String getInspectedBy() {
        return this.inspectedBy;
    }
    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }
    public Date getDateInspected() {
        return this.dateInspected;
    }
    public void setDateInspected(Date dateInspected) {
        this.dateInspected = dateInspected;
    }  
    public Long getRevision() {
        return this.revision;
    }
    public void setRevision(Long revision) {
        this.revision = revision;
    }
    public Long getActionNeededMtsn() {
        return this.actionNeededMtsn;
    }
    public void setActionNeededMtsn(Long actionNeededMtsn) {
        this.actionNeededMtsn = actionNeededMtsn;
    }
    public long getAttachmentGrpActionNeeded() {
        return this.attachmentGrpActionNeeded;
    }
    public void setAttachmentGrpActionNeeded(long attachmentGrpActionNeeded) {
        this.attachmentGrpActionNeeded = attachmentGrpActionNeeded;
    }
    public Long getActionTakenMtsn() {
        return this.actionTakenMtsn;
    }
    public void setActionTakenMtsn(Long actionTakenMtsn) {
        this.actionTakenMtsn = actionTakenMtsn;
    }
    public long getAttachmentGrpActionTaken() {
        return this.attachmentGrpActionTaken;
    }
    public void setAttachmentGrpActionTaken(long attachmentGrpActionTaken) {
        this.attachmentGrpActionTaken = attachmentGrpActionTaken;
    }
    public String getWhoModified() {
        return this.whoModified;
    }
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    public Date getDateModified() {
        return this.dateModified;
    }
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

}
