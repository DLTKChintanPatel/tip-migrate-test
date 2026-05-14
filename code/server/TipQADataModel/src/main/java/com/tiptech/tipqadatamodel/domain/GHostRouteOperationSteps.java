// LINT_TAG GENERATED_BY_CLAUDE_CODE_TFS_2093935_JMW_0007_13
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 * GHostRouteOperationSteps - Outbound table for routing operation step records to be sent to host ERP system
 * TFS-2093935-JMW-0007.13
 */
@Entity
@Table(name = "G_HOST_ROUTE_OPERATION_STEPS")
public class GHostRouteOperationSteps extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_HOST_ROUTE_OPERATION_STEPS_PK")
    private long gHostRouteOperationStepsPk;
    @Column(name = "ROUTE_CODE", nullable = false, length = 50)
    private String routeCode;
    @Column(name = "OPERATION_CODE", nullable = false, length = 15)
    private String operationCode;
    @Column(name = "STEP_ORDER", nullable = false)
    private long stepOrder;
    @Column(name = "AUDIT_TRAIL_REVISION")
    private Long auditTrailRevision;
    @Column(name = "OPERATION_HOURS")
    private BigDecimal operationHours;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WORK_CENTER", length = 30)
    private String workCenter;
    @Column(name = "DEPT_CODE", length = 20)
    private String deptCode;
    @Column(name = "REWORK_TYPE", length = 1)
    private String reworkType;
    @Column(name = "PRIORITY_OVERRIDE_TYPE", length = 1)
    private String priorityOverrideType;
    @Column(name = "STEP_ORDER_DESC", length = 60)
    private String stepOrderDesc;
    @Column(name = "HOST_ITEMID")
    private Long hostItemid;
    @Column(name = "HOST_MRP_TYPE", length = 12)
    private String hostMrpType;
    @Column(name = "HOST_ORGANIZATION", length = 10)
    private String hostOrganization;
    @Column(name = "ROUTE_NUMBER", nullable = false)
    private long routeNumber;
    @Column(name = "STEP_ORDER_SUB")
    private Long stepOrderSub;
    @Column(name = "REWORK_STEP", length = 1)
    private String reworkStep;
    @Column(name = "ROUTING_SEQUENCE_ID", nullable = false)
    private long routingSequenceId;
    @Column(name = "ROUTING_REVISION", length = 20)
    private String routingRevision;
    @Column(name = "STEP_TYPE", length = 20)
    private String stepType;
    @Column(name = "OPERATION_TYPE", length = 20)
    private String operationType;
    @Column(name = "LABOR_SUBCONTRACT", length = 20)
    private String laborSubcontract;
    @Column(name = "OPERATION_RELEASE_STATUS", length = 20)
    private String operationReleaseStatus;
    @Column(name = "PROCESS_TYPE", length = 20)
    private String processType;
    @Column(name = "RUN_TYPE", length = 20)
    private String runType;
    @Column(name = "SETUP_HOURS")
    private BigDecimal setupHours;
    @Column(name = "MOVE_HOURS")
    private BigDecimal moveHours;
    @Column(name = "QUEUE_HOURS")
    private BigDecimal queueHours;
    @Column(name = "OVERLAP_HOURS")
    private BigDecimal overlapHours;
    @Column(name = "RATE_SOURCE", length = 20)
    private String rateSource;
    @Column(name = "KEY_RESOURCE", length = 20)
    private String keyResource;
    @Column(name = "ORGANIZATION", length = 10)
    private String organization;
    @Column(name = "ORG_ABBREV", length = 10)
    private String orgAbbrev;
    @Column(name = "ENTRY_USER", length = 8)
    private String entryUser;
    @Column(name = "ENTRY_DATE", length = 7)
    private Date entryDate;
    @Column(name = "CHANGE_USER", length = 8)
    private String changeUser;
    @Column(name = "CHANGE_DATE", length = 7)
    private Date changeDate;
    @Column(name = "TRANSTAT", length = 1)
    private String transtat;
    @Column(name = "START_DATE", length = 7)
    private Date startDate;
    @Column(name = "END_DATE", length = 7)
    private Date endDate;

    public GHostRouteOperationSteps() {
        super();
    }

    public long getGHostRouteOperationStepsPk() {
        return gHostRouteOperationStepsPk;
    }

    public void setGHostRouteOperationStepsPk(long gHostRouteOperationStepsPk) {
        this.gHostRouteOperationStepsPk = gHostRouteOperationStepsPk;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(Long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getReworkType() {
        return reworkType;
    }

    public void setReworkType(String reworkType) {
        this.reworkType = reworkType;
    }

    public String getPriorityOverrideType() {
        return priorityOverrideType;
    }

    public void setPriorityOverrideType(String priorityOverrideType) {
        this.priorityOverrideType = priorityOverrideType;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public Long getHostItemid() {
        return hostItemid;
    }

    public void setHostItemid(Long hostItemid) {
        this.hostItemid = hostItemid;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getStepType() {
        return stepType;
    }

    public void setStepType(String stepType) {
        this.stepType = stepType;
    }

    public String getOperationType() {
        return operationType;
    }

    public void setOperationType(String operationType) {
        this.operationType = operationType;
    }

    public String getLaborSubcontract() {
        return laborSubcontract;
    }

    public void setLaborSubcontract(String laborSubcontract) {
        this.laborSubcontract = laborSubcontract;
    }

    public String getOperationReleaseStatus() {
        return operationReleaseStatus;
    }

    public void setOperationReleaseStatus(String operationReleaseStatus) {
        this.operationReleaseStatus = operationReleaseStatus;
    }

    public String getProcessType() {
        return processType;
    }

    public void setProcessType(String processType) {
        this.processType = processType;
    }

    public String getRunType() {
        return runType;
    }

    public void setRunType(String runType) {
        this.runType = runType;
    }

    public BigDecimal getSetupHours() {
        return setupHours;
    }

    public void setSetupHours(BigDecimal setupHours) {
        this.setupHours = setupHours;
    }

    public BigDecimal getMoveHours() {
        return moveHours;
    }

    public void setMoveHours(BigDecimal moveHours) {
        this.moveHours = moveHours;
    }

    public BigDecimal getQueueHours() {
        return queueHours;
    }

    public void setQueueHours(BigDecimal queueHours) {
        this.queueHours = queueHours;
    }

    public BigDecimal getOverlapHours() {
        return overlapHours;
    }

    public void setOverlapHours(BigDecimal overlapHours) {
        this.overlapHours = overlapHours;
    }

    public String getRateSource() {
        return rateSource;
    }

    public void setRateSource(String rateSource) {
        this.rateSource = rateSource;
    }

    public String getKeyResource() {
        return keyResource;
    }

    public void setKeyResource(String keyResource) {
        this.keyResource = keyResource;
    }

    public String getOrganization() {
        return organization;
    }

    public void setOrganization(String organization) {
        this.organization = organization;
    }

    public String getOrgAbbrev() {
        return orgAbbrev;
    }

    public void setOrgAbbrev(String orgAbbrev) {
        this.orgAbbrev = orgAbbrev;
    }

    public String getEntryUser() {
        return entryUser;
    }

    public void setEntryUser(String entryUser) {
        this.entryUser = entryUser;
    }

    public Date getEntryDate() {
        return entryDate;
    }

    public void setEntryDate(Date entryDate) {
        this.entryDate = entryDate;
    }

    public String getChangeUser() {
        return changeUser;
    }

    public void setChangeUser(String changeUser) {
        this.changeUser = changeUser;
    }

    public Date getChangeDate() {
        return changeDate;
    }

    public void setChangeDate(Date changeDate) {
        this.changeDate = changeDate;
    }

    public String getTranstat() {
        return transtat;
    }

    public void setTranstat(String transtat) {
        this.transtat = transtat;
    }

    public Date getStartDate() {
        return startDate;
    }

    public void setStartDate(Date startDate) {
        this.startDate = startDate;
    }

    public Date getEndDate() {
        return endDate;
    }

    public void setEndDate(Date endDate) {
        this.endDate = endDate;
    }
}