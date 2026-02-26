// LINT_TAG 76F4C142173EE0437EBE6B828DD51F62731716110B3CD7E67065E5C7215FA422
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class AmRecordAndDescriptionDTO {
    private long amRecordPk;
    private long amsn;
    private String auditType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date scheduledDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateStarted;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateCompleted;
    private String auditStatus;
    private String supplier;
    private String project;
    private String location;
    private String factoryCode;
    private String process;
    private String RStatus;
    private String passFail;
    private String inspBy;
    private Long inspMtsn;
    private Long auditTypeRev;
    private BigDecimal totalPossible;
    private BigDecimal totalScore;
    private BigDecimal totalWeighted;
    private BigDecimal totalPosWeighted;
    private BigDecimal pcntMaxWeighted;
    private Long totalPassed;
    private Long totalFailed;
    private BigDecimal pcntPassed;
    private String assignedTo;
    private long attachmentGrp;
    private String toBeAudited;
    private String assigneeNotified;
    private String auditedNotified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private String businessUnit;
    private String startedBy;
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    private long attachmentGrp2;
    private long revision;
    private String isTextRevised;
    private String auditPerformedBy;
    private String programCode;
    private String customerNumber;
    private String siteCode;
    private Long objCommentMtsn;
    private String fracasIdentifier;
    private Long escsn;
    private String summary;
    private String scheduleComments;
    private String auditApproved;
    private String whoApproved;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateApproved;
    private String VName;
    private String contract;
    private String priorityRating;
    private String assignedToName;
    private String completedByName;
    private String auditPerformedByName;
    private BigDecimal VOverall;
    private BigDecimal VOverall3;
    private BigDecimal VOverall6;
    private BigDecimal VOverall12;
    private BigDecimal VQuality;
    private BigDecimal VQuality3;
    private BigDecimal VQuality6;
    private BigDecimal VQuality12;
    private String LocateCodeDesc;
    private String FactoryDesc;
    private String Add1;
    // Issue 2407204: Optimistic Locking Version Control
    private Long version;
    // Non Db fields
    private String standardObjectiveText;
    private String customerName;
    private boolean isAuditViewOnly;
    private String projectDesc;

    public long getAmRecordPk() {
        return amRecordPk;
    }

    public void setAmRecordPk(long amRecordPk) {
        this.amRecordPk = amRecordPk;
    }

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public Date getScheduledDate() {
        return scheduledDate;
    }

    public void setScheduledDate(Date scheduledDate) {
        this.scheduledDate = scheduledDate;
    }

    public Date getDateStarted() {
        return dateStarted;
    }

    public void setDateStarted(Date dateStarted) {
        this.dateStarted = dateStarted;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getAuditStatus() {
        return auditStatus;
    }

    public void setAuditStatus(String auditStatus) {
        this.auditStatus = auditStatus;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getProcess() {
        return process;
    }

    public void setProcess(String process) {
        this.process = process;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public Long getInspMtsn() {
        return inspMtsn;
    }

    public void setInspMtsn(Long inspMtsn) {
        this.inspMtsn = inspMtsn;
    }

    public Long getAuditTypeRev() {
        return auditTypeRev;
    }

    public void setAuditTypeRev(Long auditTypeRev) {
        this.auditTypeRev = auditTypeRev;
    }

    public BigDecimal getTotalPossible() {
        return totalPossible;
    }

    public void setTotalPossible(BigDecimal totalPossible) {
        this.totalPossible = totalPossible;
    }

    public BigDecimal getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(BigDecimal totalScore) {
        this.totalScore = totalScore;
    }

    public BigDecimal getTotalWeighted() {
        return totalWeighted;
    }

    public void setTotalWeighted(BigDecimal totalWeighted) {
        this.totalWeighted = totalWeighted;
    }

    public BigDecimal getTotalPosWeighted() {
        return totalPosWeighted;
    }

    public void setTotalPosWeighted(BigDecimal totalPosWeighted) {
        this.totalPosWeighted = totalPosWeighted;
    }

    public BigDecimal getPcntMaxWeighted() {
        return pcntMaxWeighted;
    }

    public void setPcntMaxWeighted(BigDecimal pcntMaxWeighted) {
        this.pcntMaxWeighted = pcntMaxWeighted;
    }

    public Long getTotalPassed() {
        return totalPassed;
    }

    public void setTotalPassed(Long totalPassed) {
        this.totalPassed = totalPassed;
    }

    public Long getTotalFailed() {
        return totalFailed;
    }

    public void setTotalFailed(Long totalFailed) {
        this.totalFailed = totalFailed;
    }

    public BigDecimal getPcntPassed() {
        return pcntPassed;
    }

    public void setPcntPassed(BigDecimal pcntPassed) {
        this.pcntPassed = pcntPassed;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getToBeAudited() {
        return toBeAudited;
    }

    public void setToBeAudited(String toBeAudited) {
        this.toBeAudited = toBeAudited;
    }

    public String getAssigneeNotified() {
        return assigneeNotified;
    }

    public void setAssigneeNotified(String assigneeNotified) {
        this.assigneeNotified = assigneeNotified;
    }

    public String getAuditedNotified() {
        return auditedNotified;
    }

    public void setAuditedNotified(String auditedNotified) {
        this.auditedNotified = auditedNotified;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getAttachmentGrp2() {
        return attachmentGrp2;
    }

    public void setAttachmentGrp2(long attachmentGrp2) {
        this.attachmentGrp2 = attachmentGrp2;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getAuditPerformedBy() {
        return auditPerformedBy;
    }

    public void setAuditPerformedBy(String auditPerformedBy) {
        this.auditPerformedBy = auditPerformedBy;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getScheduleComments() {
        return scheduleComments;
    }

    public void setScheduleComments(String scheduleComments) {
        this.scheduleComments = scheduleComments;
    }

    public String getAuditApproved() {
        return auditApproved;
    }

    public void setAuditApproved(String auditApproved) {
        this.auditApproved = auditApproved;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public String getVName() {
        return VName;
    }

    public void setVName(String VName) {
        this.VName = VName;
    }
    
      public BigDecimal getVOverall() {
        return VOverall;
    }
    
    public void setVOverall(BigDecimal VOverall) {
        this.VOverall = VOverall;
    }
    
    public BigDecimal getVOverall3() {
        return VOverall3;
    }
    
    public void setVOverall3(BigDecimal VOverall3) {
        this.VOverall3 = VOverall3;
    }
    
    public BigDecimal getVOverall6() {
        return VOverall6;
    }
    
    public void setVOverall6(BigDecimal VOverall6) {
        this.VOverall6 = VOverall6;
    }
    
    public BigDecimal getVOverall12() {
        return VOverall12;
    }
    
    public void setVOverall12(BigDecimal VOverall12) {
        this.VOverall12 = VOverall12;
    }
    
    public BigDecimal getVQuality() {
        return VQuality;
    }
    
    public void setVQuality(BigDecimal VQuality) {
        this.VQuality = VQuality;
    }
    
    public BigDecimal getVQuality3() {
        return VQuality3;
    }
    
    public void setVQuality3(BigDecimal VQuality3) {
        this.VQuality3 = VQuality3;
    }
    
    public BigDecimal getVQuality6() {
        return VQuality6;
    }
    
    public void setVQuality6(BigDecimal VQuality6) {
        this.VQuality6 = VQuality6;
    }
    
    public BigDecimal getVQuality12() {
        return VQuality12;
    }
    
    public void setVQuality12(BigDecimal VQuality12) {
        this.VQuality12 = VQuality12;
    }
    
    public String getLocateCodeDesc() {
        return LocateCodeDesc;
    }
    
    public void setLocateCodeDesc(String LocateCodeDesc) {
        this.LocateCodeDesc = LocateCodeDesc;
    }
    
    public String getFactoryDesc() {
        return FactoryDesc;
    }
    
    public void setFactoryDesc(String FactoryDesc) {
        this.FactoryDesc = FactoryDesc;
    }

    public String getAdd1() {
        return Add1;
    }
    
    public void setAdd1(String Add1) {
        this.Add1 = Add1;
    }

    
    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public Long getObjCommentMtsn() {
        return objCommentMtsn;
    }

    public void setObjCommentMtsn(Long objCommentMtsn) {
        this.objCommentMtsn = objCommentMtsn;
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

    public String getCompletedByName() {
        return completedByName;
    }

    public void setCompletedByName(String completedByName) {
        this.completedByName = completedByName;
    }

    public String getAuditPerformedByName() {
        return auditPerformedByName;
    }

    public void setAuditPerformedByName(String auditPerformedByName) {
        this.auditPerformedByName = auditPerformedByName;
    }

    public String getStandardObjectiveText() {
        return standardObjectiveText;
    }

    public void setStandardObjectiveText(String standardObjectiveText) {
        this.standardObjectiveText = standardObjectiveText;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public boolean isIsAuditViewOnly() {
        return isAuditViewOnly;
    }

    public void setIsAuditViewOnly(boolean isAuditViewOnly) {
        this.isAuditViewOnly = isAuditViewOnly;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }

    @Override
    public String toString() {
        return "AmRecordAndDescriptionDTO{" + "amRecordPk=" + amRecordPk + ", amsn=" + amsn + ", auditType=" + auditType + ", scheduledDate=" + scheduledDate + ", dateStarted=" + dateStarted + ", dateCompleted=" + dateCompleted + ", auditStatus=" + auditStatus + ", supplier=" + supplier + ", project=" + project + ", location=" + location + ", factoryCode=" + factoryCode + ", process=" + process + ", RStatus=" + RStatus + ", passFail=" + passFail + ", inspBy=" + inspBy + ", inspMtsn=" + inspMtsn + ", auditTypeRev=" + auditTypeRev + ", totalPossible=" + totalPossible + ", totalScore=" + totalScore + ", totalWeighted=" + totalWeighted + ", totalPosWeighted=" + totalPosWeighted + ", pcntMaxWeighted=" + pcntMaxWeighted + ", totalPassed=" + totalPassed + ", totalFailed=" + totalFailed + ", pcntPassed=" + pcntPassed + ", assignedTo=" + assignedTo + ", attachmentGrp=" + attachmentGrp + ", toBeAudited=" + toBeAudited + ", assigneeNotified=" + assigneeNotified + ", auditedNotified=" + auditedNotified + ", nextEscDate=" + nextEscDate + ", lastEscLoginid=" + lastEscLoginid + ", businessUnit=" + businessUnit + ", startedBy=" + startedBy + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", attachmentGrp2=" + attachmentGrp2 + ", revision=" + revision + ", isTextRevised=" + isTextRevised + ", auditPerformedBy=" + auditPerformedBy + ", programCode=" + programCode + ", customerNumber=" + customerNumber + ", siteCode=" + siteCode + ", objCommentMtsn=" + objCommentMtsn + ", fracasIdentifier=" + fracasIdentifier + ", escsn=" + escsn + ", summary=" + summary + ", scheduleComments=" + scheduleComments + ", auditApproved=" + auditApproved + ", whoApproved=" + whoApproved + ", dateApproved=" + dateApproved + ", VName=" + VName + ", contract=" + contract + ", priorityRating=" + priorityRating + ", assignedToName=" + assignedToName + ", completedByName=" + completedByName + ", auditPerformedByName=" + auditPerformedByName + ", VOverall=" + VOverall + ", VOverall3=" + VOverall3 + ", VOverall6=" + VOverall6 + ", VOverall12=" + VOverall12 + ", VQuality=" + VQuality + ", VQuality3=" + VQuality3 + ", VQuality6=" + VQuality6 + ", VQuality12=" + VQuality12 + ", LocateCodeDesc=" + LocateCodeDesc + ", FactoryDesc=" + FactoryDesc + ", Add1=" + Add1 + ", standardObjectiveText=" + standardObjectiveText + ", customerName=" + customerName + ", isAuditViewOnly=" + isAuditViewOnly + '}';
    }
    
    
}
