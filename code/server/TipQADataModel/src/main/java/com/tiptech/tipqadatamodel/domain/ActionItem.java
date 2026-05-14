// LINT_TAG 9E9EBBC85DE03F834C121749ECF31F98D2E54351B80A638C6503452072D6FDB1
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "ACTION_ITEM")
public class ActionItem extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "ACTION_ITEM_PK")
    private long actionItemPk;
    @Column(name = "ACTION_ITEM_NUMBER", nullable = false)
    private long actionItemNumber;
    @Column(name = "OPERATION_CODE", nullable = false, length = 15)
    private String operationCode;
    @Column(name = "STEP_ORDER_SUB", nullable = false)
    private long stepOrderSub;
    @Column(name = "STEP_ORDER", nullable = false)
    private long stepOrder;
    @Column(name = "WORK_ORDER", nullable = false, length = 50)
    private String workOrder;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "STATUS", nullable = false, length = 5)
    private String status;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_CREATED", nullable = false, length = 7)
    private Date dateCreated;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "AUTHOR", nullable = false, length = 8)
    private String author;
    @Column(name = "ACTION_ITEM_MTSN")
    private Long actionItemMtsn;
    @Column(name = "ACTION_ITEM_ATTACHMENT_GRP", nullable = false)
    private long actionItemAttachmentGrp;
    @Column(name = "RESOLUTION_MTSN")
    private Long resolutionMtsn;
    @Column(name = "RESOLUTION_ATTACHMENT_GRP", nullable = false)
    private long resolutionAttachmentGrp;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "SUMMARY", columnDefinition = "CLOB", nullable = true)
    private Clob summary;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_RESOLVED", length = 7)
    private Date dateResolved;
    @Column(name = "RESOLVED_BY", length = 8)
    private String resolvedBy;
    @Column(name = "PROJECT", length = 50)
    private String project;
    @Column(name = "CONTRACT", length = 130)
    private String contract;
    @Column(name = "CATEGORY", length = 30)
    private String category;
    @Column(name = "ASSIGNED_TO", length = 8)
    private String assignedTo;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;

    // Non-DB Fields
    @Transient
    private String summaryText;
    @Transient
    private String actionItemText;
    @Transient
    private String resolutionText;

    public long getActionItemPk() {
        return actionItemPk;
    }

    public void setActionItemPk(long actionItemPk) {
        this.actionItemPk = actionItemPk;
    }

    public long getActionItemNumber() {
        return actionItemNumber;
    }

    public void setActionItemNumber(long actionItemNumber) {
        this.actionItemNumber = actionItemNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(Date dateCreated) {
        this.dateCreated = dateCreated;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Long getActionItemMtsn() {
        return actionItemMtsn;
    }

    public void setActionItemMtsn(Long actionItemMtsn) {
        this.actionItemMtsn = actionItemMtsn;
    }

    public long getActionItemAttachmentGrp() {
        return actionItemAttachmentGrp;
    }

    public void setActionItemAttachmentGrp(long actionItemAttachmentGrp) {
        this.actionItemAttachmentGrp = actionItemAttachmentGrp;
    }

    public Long getResolutionMtsn() {
        return resolutionMtsn;
    }

    public void setResolutionMtsn(Long resolutionMtsn) {
        this.resolutionMtsn = resolutionMtsn;
    }

    public long getResolutionAttachmentGrp() {
        return resolutionAttachmentGrp;
    }

    public void setResolutionAttachmentGrp(long resolutionAttachmentGrp) {
        this.resolutionAttachmentGrp = resolutionAttachmentGrp;
    }

    public Clob getSummary() {
        return summary;
    }

    public void setSummary(Clob summary) throws Exception {
        this.summary = summary;
        this.summaryText = StringHelper.clobToString(summary);
    }

    public Date getDateResolved() {
        return dateResolved;
    }

    public void setDateResolved(Date dateResolved) {
        this.dateResolved = dateResolved;
    }

    public String getResolvedBy() {
        return resolvedBy;
    }

    public void setResolvedBy(String resolvedBy) {
        this.resolvedBy = resolvedBy;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getSummaryText() {
        return summaryText;
    }

    public void setSummaryText(String summaryText) throws Exception {
        this.summaryText = summaryText;
        this.summary = StringHelper.stringToClob(summaryText);
    }

    public String getActionItemText() {
        return actionItemText;
    }

    public void setActionItemText(String actionItemText) {
        this.actionItemText = actionItemText;
    }

    public String getResolutionText() {
        return resolutionText;
    }

    public void setResolutionText(String resolutionText) {
        this.resolutionText = resolutionText;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}