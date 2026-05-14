// LINT_TAG C8BC0F5B5FF080B488BED4573060D9B96B38C9E5A5BCF3A9CBC10CEFC1E12831
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "G_WORK_ORDERS_AUDIT")
public class GWorkOrdersAudit extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_WORK_ORDERS_AUDIT_PK")
    private long gWorkOrdersAuditPk;
    @Column(name = "G_WORK_ORDERS_PK", nullable = false)
    private long GWorkOrdersPk;
    @Column(name = "WORK_ORDER", nullable = false, length = 50)
    private String workOrder;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "SUBJOB_NUM", length = 10)
    private String subjobNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "ADDDATE", length = 7)
    private Date adddate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "JOBDATE", length = 7)
    private Date jobdate;
    @Column(name = "PROJECT", length = 50)
    private String project;
    @Column(name = "ORDER_QTY")
    private BigDecimal orderQty;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "PLANNER", length = 12)
    private String planner;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "SCH_COMPLETE_DATE", length = 7)
    private Date schCompleteDate;
    @Column(name = "TEMPLATE_ROUTE_CODE_USED", length = 50)
    private String templateRouteCodeUsed;
    @Column(name = "TEMPLATE_ROUTE_REV_USED")
    private Long templateRouteRevUsed;
    @Column(name = "CUSTOMER_ID", length = 30)
    private String customerId;
    @Column(name = "WO_PRIORITY")
    private Long woPriority;
    @Column(name = "WO_OFFSET")
    private BigDecimal woOffset;
    @Column(name = "SN_PATTERN", length = 40)
    private String snPattern;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "PART_STD_COST")
    private BigDecimal partStdCost;
    @Column(name = "WORK_ORDER_TYPE", nullable = false, length = 10)
    private String workOrderType;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "CONFIG_EFF_DATE", length = 7)
    private Date configEffDate;
    @Column(name = "BOM_CONFIG_ID", length = 20)
    private String bomConfigId;
    @Column(name = "PRODUCT_GROUP", length = 16)
    private String productGroup;
    @Column(name = "PRODUCT_SUBGROUP", length = 10)
    private String productSubgroup;
    @Column(name = "FRACAS_IDENTIFIER", length = 15)
    private String fracasIdentifier;
    @Column(name = "ACTUAL_COST")
    private BigDecimal actualCost;
    @Column(name = "WORK_SUPERVISOR", length = 8)
    private String workSupervisor;
    private String routingRevision;  // TFS-2506375: New property name (renamed from mrpRouteRev)
    private String workOrderTemplateUsed;  // TFS-2506375: Renamed from woRoutingTemplate
    @Column(name = "WO_ROUTING_TEMPLATE_REV")
    private Long woRoutingTemplateRev;
    @Column(name = "WHO_MODIFIED_ROUTING", length = 8)
    private String whoModifiedRouting;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED_ROUTING", length = 7)
    private Date dateModifiedRouting;
    @Column(name = "AUDIT_TRAIL_REVISION")
    private Long auditTrailRevision;
    @Column(name = "ROUTING_FROM_HOST", nullable = false, length = 1)
    private String routingFromHost;
    @Column(name = "ACCT_CLASS_CODE", length = 20)
    private String acctClassCode;
    @Column(name = "TOTAL_INCURRED_COST")
    private BigDecimal totalIncurredCost;
    @Column(name = "REPAIR_NUMBER", length = 30)
    private String repairNumber;
    @Column(name = "HOST_MRP_TYPE", length = 12)
    private String hostMrpType;
    @Column(name = "HOST_ORGANIZATION", length = 10)
    private String hostOrganization;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", length = 7)
    private Date hostLastImportDate;
    @Column(name = "WORK_ORDER_NOTE_MTSN", nullable = false)
    private long workOrderNoteMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "WORK_ORDER_STATUS", nullable = false, length = 3)
    private String workOrderStatus;
    @Column(name = "ROUTE_TYPE", nullable = false, length = 1)
    private String routeType;
    @Column(name = "ROUTE_RELEASED", nullable = false, length = 1)
    private String routeReleased;
    @Column(name = "TEMPLATE_ROUTE_NUMBER_USED", nullable = false)
    private long templateRouteNumberUsed;
    @Column(name = "CONTRACT", length = 130)
    private String contract;
    @Column(name = "FACTORY_CODE", length = 10)
    private String factoryCode;
    @Column(name = "TEMPLATE_ROUTING_SEQ_ID_USED")
    private Long templateRoutingSeqIdUsed;
    @Column(name = "WAREHOUSE", length = 8)
    private String warehouse;
    @Column(name = "COMPLETION_SUBINVENTORY", length = 10)
    private String completionSubinventory;
    @Column(name = "PROJECT_ID")
    private Long projectId;
    @Column(name = "TASK_ID")
    private Long taskId;
    @Column(name = "PLANNING_GROUP", length = 30)
    private String planningGroup;
    @Column(name = "PLAN_NUMBER", nullable = false)
    private long planNumber;
    @Column(name = "PLAN_REVISION", nullable = false)
    private long planRevision;
    @Column(name = "ALTERNATE", length = 60)
    private String alternate;
    @Column(name = "PLAN_APPROVAL_STATUS", length = 8)
    private String planApprovalStatus;
    @Column(name = "PLANNING_APPROVAL_TYPE", length = 50)
    private String planningApprovalType;
    @Column(name = "WORK_ORDER_REVISION", nullable = false)
    private long workOrderRevision;
    @Column(name = "CHANGE_EVENT_NUM")
    private long changeEventNum;
    @Column(name = "LOT_CODE", length = 80)
    private String lotCode;
    @Column(name = "HOST_WORK_ORDER_PRIORITY")
    private Long hostWorkOrderPriority;
    @Column(name = "HOLD_STEP_ORDER")
    private Long holdStepOrder;
    @Column(name = "HOLD_STEP_ORDER_SUB")
    private Long holdStepOrderSub;
    @Column(name = "APPROVAL_MTSN")
    private Long approvalMtsn;
    @Column(name = "ATTACH_GRP_APPR")
    private Long attachGrpAppr;
    @Column(name = "ROUTE_NUMBER")
    private long routeNumber;
    @Column(name = "CHANGE_EVENT_PARENT_WORK_ORDER", length = 50)
    private String changeEventParentWorkOrder;
    @Column(name = "BLD_INVT_ABBRV", length = 20)
    private String bldInvtAbbrv;
    @Column(name = "BLD_PROJ_ABBRV", length = 6)
    private String bldProjAbbvr;
    @Column(name = "SASY_INVT_ABBRV", length = 20)
    private String sasyInvtAbbrv;
    @Column(name = "RM_INVT_ABBRV", length = 20)
    private String rmInvtAbbrv;
    @Column(name = "CS_INVT_ABBRV", length = 20)
    private String csInvtAbbrv;
    @Column(name = "CHANGE_COMMENTS_MTSN")
    private Long changeCommentsMtsn;
    @Column(name = "ATTACH_GRP_CHANGE_COMMENTS")
    private Long attachGrpChangeComments;

    public GWorkOrdersAudit() {
        super();
        setDefaultValues();
    }

    private void setDefaultValues() {
        this.routeNumber = 0;
    }


    public void setgWorkOrdersAuditPk(long gWorkOrdersAuditPk) {
        this.gWorkOrdersAuditPk = gWorkOrdersAuditPk;
    }

    public void setGWorkOrdersPk(long GWorkOrdersPk) {
        this.GWorkOrdersPk = GWorkOrdersPk;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setSubjobNum(String subjobNum) {
        this.subjobNum = subjobNum;
    }

    public void setAdddate(Date adddate) {
        this.adddate = adddate;
    }

    public void setJobdate(Date jobdate) {
        this.jobdate = jobdate;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public void setOrderQty(BigDecimal orderQty) {
        this.orderQty = orderQty;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public void setSchCompleteDate(Date schCompleteDate) {
        this.schCompleteDate = schCompleteDate;
    }

    public void setTemplateRouteCodeUsed(String templateRouteCodeUsed) {
        this.templateRouteCodeUsed = templateRouteCodeUsed;
    }

    public void setTemplateRouteRevUsed(Long templateRouteRevUsed) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public void setWoPriority(Long woPriority) {
        this.woPriority = woPriority;
    }

    public void setWoOffset(BigDecimal woOffset) {
        this.woOffset = woOffset;
    }

    public void setSnPattern(String snPattern) {
        this.snPattern = snPattern;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public void setWorkOrderType(String workOrderType) {
        this.workOrderType = workOrderType;
    }

    public void setConfigEffDate(Date configEffDate) {
        this.configEffDate = configEffDate;
    }

    public void setBomConfigId(String bomConfigId) {
        this.bomConfigId = bomConfigId;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public void setActualCost(BigDecimal actualCost) {
        this.actualCost = actualCost;
    }

    public void setWorkSupervisor(String workSupervisor) {
        this.workSupervisor = workSupervisor;
    }

    // TFS-2506375: New setter (renamed from setMrpRouteRev)
    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    // TFS-2506375: Renamed from setWoRoutingTemplate
    public void setWorkOrderTemplateUsed(String workOrderTemplateUsed) {
        this.workOrderTemplateUsed = workOrderTemplateUsed;
    }

    public void setWoRoutingTemplateRev(Long woRoutingTemplateRev) {
        this.woRoutingTemplateRev = woRoutingTemplateRev;
    }

    public void setWhoModifiedRouting(String whoModifiedRouting) {
        this.whoModifiedRouting = whoModifiedRouting;
    }

    public void setDateModifiedRouting(Date dateModifiedRouting) {
        this.dateModifiedRouting = dateModifiedRouting;
    }

    public void setAuditTrailRevision(Long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public void setRoutingFromHost(String routingFromHost) {
        this.routingFromHost = routingFromHost;
    }

    public void setAcctClassCode(String acctClassCode) {
        this.acctClassCode = acctClassCode;
    }

    public void setTotalIncurredCost(BigDecimal totalIncurredCost) {
        this.totalIncurredCost = totalIncurredCost;
    }

    public void setRepairNumber(String repairNumber) {
        this.repairNumber = repairNumber;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public void setWorkOrderNoteMtsn(long workOrderNoteMtsn) {
        this.workOrderNoteMtsn = workOrderNoteMtsn;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public void setRouteType(String routeType) {
        this.routeType = routeType;
    }

    public void setRouteReleased(String routeReleased) {
        this.routeReleased = routeReleased;
    }

    public void setTemplateRouteNumberUsed(long templateRouteNumberUsed) {
        this.templateRouteNumberUsed = templateRouteNumberUsed;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public void setTemplateRoutingSeqIdUsed(Long templateRoutingSeqIdUsed) {
        this.templateRoutingSeqIdUsed = templateRoutingSeqIdUsed;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public void setCompletionSubinventory(String completionSubinventory) {
        this.completionSubinventory = completionSubinventory;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public long getgWorkOrdersAuditPk() {
        return gWorkOrdersAuditPk;
    }

    public long getGWorkOrdersPk() {
        return GWorkOrdersPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getSubjobNum() {
        return subjobNum;
    }

    public Date getAdddate() {
        return adddate;
    }

    public Date getJobdate() {
        return jobdate;
    }

    public String getProject() {
        return project;
    }

    public BigDecimal getOrderQty() {
        return orderQty;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public String getPlanner() {
        return planner;
    }

    public String getRStatus() {
        return RStatus;
    }

    public Date getSchCompleteDate() {
        return schCompleteDate;
    }

    public String getTemplateRouteCodeUsed() {
        return templateRouteCodeUsed;
    }

    public Long getTemplateRouteRevUsed() {
        return templateRouteRevUsed;
    }

    public String getCustomerId() {
        return customerId;
    }

    public Long getWoPriority() {
        return woPriority;
    }

    public BigDecimal getWoOffset() {
        return woOffset;
    }

    public String getSnPattern() {
        return snPattern;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public String getWorkOrderType() {
        return workOrderType;
    }

    public Date getConfigEffDate() {
        return configEffDate;
    }

    public String getBomConfigId() {
        return bomConfigId;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public BigDecimal getActualCost() {
        return actualCost;
    }

    public String getWorkSupervisor() {
        return workSupervisor;
    }


    // TFS-2506375: New getter (renamed from getMrpRouteRev)
    public String getRoutingRevision() {
        return routingRevision;
    }

    // TFS-2506375: Renamed from getWoRoutingTemplate
    public String getWorkOrderTemplateUsed() {
        return workOrderTemplateUsed;
    }

    public Long getWoRoutingTemplateRev() {
        return woRoutingTemplateRev;
    }

    public String getWhoModifiedRouting() {
        return whoModifiedRouting;
    }

    public Date getDateModifiedRouting() {
        return dateModifiedRouting;
    }

    public Long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public String getRoutingFromHost() {
        return routingFromHost;
    }

    public String getAcctClassCode() {
        return acctClassCode;
    }

    public BigDecimal getTotalIncurredCost() {
        return totalIncurredCost;
    }

    public String getRepairNumber() {
        return repairNumber;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public long getWorkOrderNoteMtsn() {
        return workOrderNoteMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public String getRouteType() {
        return routeType;
    }

    public String getRouteReleased() {
        return routeReleased;
    }

    public long getTemplateRouteNumberUsed() {
        return templateRouteNumberUsed;
    }

    public String getContract() {
        return contract;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public Long getTemplateRoutingSeqIdUsed() {
        return templateRoutingSeqIdUsed;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public String getCompletionSubinventory() {
        return completionSubinventory;
    }

    public Long getProjectId() {
        return projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public long getWorkOrderRevision() {
        return workOrderRevision;
    }

    public void setWorkOrderRevision(long workOrderRevision) {
        this.workOrderRevision = workOrderRevision;
    }

    public long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public Long getHostWorkOrderPriority() {
        return hostWorkOrderPriority;
    }

    public void setHostWorkOrderPriority(Long hostWorkOrderPriority) {
        this.hostWorkOrderPriority = hostWorkOrderPriority;
    }

    public Long getHoldStepOrder() {
        return holdStepOrder;
    }

    public void setHoldStepOrder(Long holdStepOrder) {
        this.holdStepOrder = holdStepOrder;
    }

    public Long getHoldStepOrderSub() {
        return holdStepOrderSub;
    }

    public void setHoldStepOrderSub(Long holdStepOrderSub) {
        this.holdStepOrderSub = holdStepOrderSub;
    }

    public Long getApprovalMtsn() {
        return approvalMtsn;
    }

    public void setApprovalMtsn(Long approvalMtsn) {
        this.approvalMtsn = approvalMtsn;
    }

    public Long getAttachGrpAppr() {
        return attachGrpAppr;
    }

    public void setAttachGrpAppr(Long attachGrpAppr) {
        this.attachGrpAppr = attachGrpAppr;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public String getChangeEventParentWorkOrder() {
        return changeEventParentWorkOrder;
    }

    public void setChangeEventParentWorkOrder(String changeEventParentWorkOrder) {
        this.changeEventParentWorkOrder = changeEventParentWorkOrder;
    }

    public String getBldInvtAbbrv() {
        return bldInvtAbbrv;
    }

    public void setBldInvtAbbrv(String bldInvtAbbrv) {
        this.bldInvtAbbrv = bldInvtAbbrv;
    }

    public String getBldProjAbbvr() {
        return bldProjAbbvr;
    }

    public void setBldProjAbbvr(String bldProjAbbvr) {
        this.bldProjAbbvr = bldProjAbbvr;
    }

    public String getSasyInvtAbbrv() {
        return sasyInvtAbbrv;
    }

    public void setSasyInvtAbbrv(String sasyInvtAbbrv) {
        this.sasyInvtAbbrv = sasyInvtAbbrv;
    }

    public String getRmInvtAbbrv() {
        return rmInvtAbbrv;
    }

    public void setRmInvtAbbrv(String rmInvtAbbrv) {
        this.rmInvtAbbrv = rmInvtAbbrv;
    }

    public String getCsInvtAbbrv() {
        return csInvtAbbrv;
    }

    public void setCsInvtAbbrv(String csInvtAbbrv) {
        this.csInvtAbbrv = csInvtAbbrv;
    }

    public Long getChangeCommentsMtsn() {
        return changeCommentsMtsn;
    }

    public void setChangeCommentsMtsn(Long changeCommentsMtsn) {
        this.changeCommentsMtsn = changeCommentsMtsn;
    }

    public Long getAttachGrpChangeComments() {
        return attachGrpChangeComments;
    }

    public void setAttachGrpChangeComments(Long attachGrpChangeComments) {
        this.attachGrpChangeComments = attachGrpChangeComments;
    }

    @Override
    public String toString() {
        return "GWorkOrdersAudit{" +
                "gWorkOrdersAuditPk=" + gWorkOrdersAuditPk +
                ", GWorkOrdersPk=" + GWorkOrdersPk +
                ", workOrder='" + workOrder + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", subjobNum='" + subjobNum + '\'' +
                ", adddate=" + adddate +
                ", jobdate=" + jobdate +
                ", project='" + project + '\'' +
                ", orderQty=" + orderQty +
                ", partRevision='" + partRevision + '\'' +
                ", planner='" + planner + '\'' +
                ", RStatus='" + RStatus + '\'' +
                ", schCompleteDate=" + schCompleteDate +
                ", templateRouteCodeUsed='" + templateRouteCodeUsed + '\'' +
                ", templateRouteRevUsed=" + templateRouteRevUsed +
                ", customerId='" + customerId + '\'' +
                ", woPriority=" + woPriority +
                ", woOffset=" + woOffset +
                ", snPattern='" + snPattern + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", partStdCost=" + partStdCost +
                ", workOrderType='" + workOrderType + '\'' +
                ", configEffDate=" + configEffDate +
                ", bomConfigId='" + bomConfigId + '\'' +
                ", productGroup='" + productGroup + '\'' +
                ", productSubgroup='" + productSubgroup + '\'' +
                ", fracasIdentifier='" + fracasIdentifier + '\'' +
                ", actualCost=" + actualCost +
                ", workSupervisor='" + workSupervisor + '\'' +
                ", routingRevision='" + routingRevision + '\'' +  // TFS-2506375: New field (renamed from mrpRouteRev)
                ", workOrderTemplateUsed='" + workOrderTemplateUsed + '\'' +  // TFS-2506375: Renamed from woRoutingTemplate
                ", woRoutingTemplateRev=" + woRoutingTemplateRev +
                ", whoModifiedRouting='" + whoModifiedRouting + '\'' +
                ", dateModifiedRouting=" + dateModifiedRouting +
                ", auditTrailRevision=" + auditTrailRevision +  // TFS-2506375: New field (renamed from auditTrailRevision;)
                ", routingFromHost='" + routingFromHost + '\'' +
                ", acctClassCode='" + acctClassCode + '\'' +
                ", totalIncurredCost=" + totalIncurredCost +
                ", repairNumber='" + repairNumber + '\'' +
                ", hostMrpType='" + hostMrpType + '\'' +
                ", hostOrganization='" + hostOrganization + '\'' +
                ", hostLastImportDate=" + hostLastImportDate +
                ", workOrderNoteMtsn=" + workOrderNoteMtsn +
                ", attachmentGrp=" + attachmentGrp +
                ", workOrderStatus='" + workOrderStatus + '\'' +
                ", routeType='" + routeType + '\'' +
                ", routeReleased='" + routeReleased + '\'' +
                ", templateRouteNumberUsed=" + templateRouteNumberUsed +
                ", contract='" + contract + '\'' +
                ", factoryCode='" + factoryCode + '\'' +
                ", templateRoutingSeqIdUsed=" + templateRoutingSeqIdUsed +
                ", warehouse='" + warehouse + '\'' +
                ", completionSubinventory='" + completionSubinventory + '\'' +
                ", projectId=" + projectId +
                ", taskId=" + taskId +
                ", planningGroup='" + planningGroup + '\'' +
                ", planNumber=" + planNumber +
                ", planRevision=" + planRevision +
                ", alternate='" + alternate + '\'' +
                ", planApprovalStatus='" + planApprovalStatus + '\'' +
                ", planningApprovalType='" + planningApprovalType + '\'' +
                ", workOrderRevision=" + workOrderRevision + '\'' +
                ", lotCode=" + lotCode + '\'' +
                ", hostWorkOrderPriority=" + hostWorkOrderPriority +
                '}';
    }
}