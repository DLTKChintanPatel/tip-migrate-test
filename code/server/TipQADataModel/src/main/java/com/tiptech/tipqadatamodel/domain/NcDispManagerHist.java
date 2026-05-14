// LINT_TAG 36E88B28006E04054A9CFB4DDE962D6323B9E4A38E5B139D862DCCAF4165B733
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_DISP_MANAGER_HIST")
public class NcDispManagerHist extends DomainBase {

     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "NC_DISP_MANAGER_HIST_PK")
     private long ncDispManagerHistPk;
     @Column(name = "NCSN", nullable = false)
     private long ncsn;
     @Column(name = "NC_LETTER", nullable = false, length = 2)
     private String ncLetter;
     @Column(name = "LINE_NUMBER")
     private Long lineNumber;
     @Column(name = "NC_LINE", nullable = false, length = 12)
     private String ncLine;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @Column(name = "DISPOSITION", length = 3)
     private String disposition;
     @Column(name = "TASK_CODE", length = 1)
     private String taskCode;
     @Column(name = "ACTION_COMPLETE", nullable = false, length = 1)
     private String actionComplete;
     @Column(name = "ACTION_COMPLETED_BY", length = 8)
     private String actionCompletedBy;
     @Column(name = "DATE_ACTION_COMPLETED", length = 7)
     private Date dateActionCompleted;
     @Column(name = "INSPECTION_COMPLETE", nullable = false, length = 1)
     private String inspectionComplete;
     @Column(name = "INSPECTED_BY", length = 8)
     private String inspectedBy;
     @Column(name = "DATE_INSPECTED", length = 7)
     private Date dateInspected;
     @Column(name = "REVISION")
     private Long revision;
     @Column(name = "ACTION_NEEDED_MTSN")
     private Long actionNeededMtsn;
     @Column(name = "ATTACHMENT_GRP_ACTION_NEEDED", nullable = false)
     private long attachmentGrpActionNeeded;
     @Column(name = "ACTION_TAKEN_MTSN")
     private Long actionTakenMtsn;
     @Column(name = "ATTACHMENT_GRP_ACTION_TAKEN", nullable = false)
     private long attachmentGrpActionTaken;
     @Column(name = "WHO_MODIFIED", length = 8)
     private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
     @Column(name = "DATE_MODIFIED", length = 7)
     private Date dateModified;
     
    public NcDispManagerHist() {
    }

	
    public long getNcDispManagerHistPk() {
        return this.ncDispManagerHistPk;
    }
    public void setNcDispManagerHistPk(long ncDispManagerHistPk) {
        this.ncDispManagerHistPk = ncDispManagerHistPk;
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

