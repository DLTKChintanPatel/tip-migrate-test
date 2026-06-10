// LINT_TAG GENERATED_BY_CLAUDE_CODE_TFS_2093935_JMW_0007_13
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

/**
 * GHostRouteOperationSteps - Outbound table for routing operation step records to be sent to host ERP system
 * TFS-2093935-JMW-0007.13
 */
public class GHostRouteOperationSteps extends DomainBase {

    private long gHostRouteOperationStepsPk;
    private String routeCode;
    private String operationCode;
    private long stepOrder;
    private Long auditTrailRevision;
    private BigDecimal operationHours;
    private String businessUnit;
    private String workCenter;
    private String deptCode;
    private String reworkType;
    private String priorityOverrideType;
    private String stepOrderDesc;
    private Long hostItemid;
    private String hostMrpType;
    private String hostOrganization;
    private long routeNumber;
    private Long stepOrderSub;
    private String reworkStep;
    private long routingSequenceId;
    private String routingRevision;
    private String stepType;
    private String operationType;
    private String laborSubcontract;
    private String operationReleaseStatus;
    private String processType;
    private String runType;
    private BigDecimal setupHours;
    private BigDecimal moveHours;
    private BigDecimal queueHours;
    private BigDecimal overlapHours;
    private String rateSource;
    private String keyResource;
    private String organization;
    private String orgAbbrev;
    private String entryUser;
    private Date entryDate;
    private String changeUser;
    private Date changeDate;
    private String transtat;
    private Date startDate;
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
