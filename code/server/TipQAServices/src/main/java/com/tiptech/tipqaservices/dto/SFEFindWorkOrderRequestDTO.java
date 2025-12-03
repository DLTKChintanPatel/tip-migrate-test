// LINT_TAG C5D4775DCD4F7D44435DAD88307D0120F0A3EE18E90EA826404EE846BA6E4589
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.PaginationRequestDTO;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author Paul
 */
public class SFEFindWorkOrderRequestDTO extends PaginationRequestDTO {

    private String workOrder;
    private String partNumber;
    private String serialnum;
    private String partRevision;
    private List<String> adddate;
    private List<String> jobdate;
    private String project;
    private String contract;
    private String priority;
    private List<String> schCompleteDate;
    private String workOrderType;
    private String acctClassCode;
    private BigDecimal orderQty;
    private String routeReleased;
    private List<String> workOrderStatus;
    private String planner;
    private String subjobNum;
    private String customerId;
    private Long woPriority;
    private BigDecimal woOffset;
    private String workSupervisor;
    private String templateRouteCodeUsed;
    private Long templateRouteRevUsed;
    private String routeType;
    private String traceMethod;
    private boolean excludeWorkOrderOpSteps;
    private String alternate;
    private boolean checkAlternate; // if true then will check alternate; if null then check for null alternate
    private String lotCode;
    private List<String> excludingWorkOrders;
    private Long projectId;
    private Long taskId;
    private String planningGroup;
    private String warehouse;
    private String hostOrganization;
    private List<String> parametersNeedToBeChecked;
    private String routingRev;
    private boolean checkMrpRouteRev;
    private Long planNumber;
    private Long planRevision;
    private String fromScreen;
    private Long routeNumber;
    private Map<String, Set<String>> supplierSiteCodeMap;
    private boolean requiresSerial;



    public SFEFindWorkOrderRequestDTO () {
    }

    public void setExcludeWorkOrderOpSteps(boolean excludeWorkOrderOpSteps) {
        this.excludeWorkOrderOpSteps = excludeWorkOrderOpSteps;
    }

    public boolean isExcludeWorkOrderOpSteps() {
        return excludeWorkOrderOpSteps;
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getSerialnum () {
        return serialnum;
    }

    public void setSerialnum ( String serialnum ) {
        this.serialnum = serialnum;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public List<String> getAdddate () {
        return adddate;
    }

    public void setAdddate ( List<String> adddate ) {
        this.adddate = adddate;
    }

    public List<String> getJobdate () {
        return jobdate;
    }

    public void setJobdate ( List<String> jobdate ) {
        this.jobdate = jobdate;
    }

    public String getProject () {
        return project;
    }

    public void setProject ( String project ) {
        this.project = project;
    }

    public String getContract () {
        return contract;
    }

    public void setContract ( String contract ) {
        this.contract = contract;
    }

    public String getPriority () {
        return priority;
    }

    public void setPriority ( String priority ) {
        this.priority = priority;
    }

    public List<String> getSchCompleteDate () {
        return schCompleteDate;
    }

    public void setSchCompleteDate ( List<String> schCompleteDate ) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getWorkOrderType () {
        return workOrderType;
    }

    public void setWorkOrderType ( String workOrderType ) {
        this.workOrderType = workOrderType;
    }

    public String getAcctClassCode () {
        return acctClassCode;
    }

    public void setAcctClassCode ( String acctClassCode ) {
        this.acctClassCode = acctClassCode;
    }

    public BigDecimal getOrderQty () {
        return orderQty;
    }

    public void setOrderQty ( BigDecimal orderQty ) {
        this.orderQty = orderQty;
    }

    public String getRouteReleased () {
        return routeReleased;
    }

    public void setRouteReleased ( String routeReleased ) {
        this.routeReleased = routeReleased;
    }

    public List<String> getWorkOrderStatus () {
        return workOrderStatus;
    }

    public void setWorkOrderStatus ( List<String> workOrderStatus ) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getPlanner () {
        return planner;
    }

    public void setPlanner ( String planner ) {
        this.planner = planner;
    }

    public String getSubjobNum () {
        return subjobNum;
    }

    public void setSubjobNum ( String subjobNum ) {
        this.subjobNum = subjobNum;
    }

    public String getCustomerId () {
        return customerId;
    }

    public void setCustomerId ( String customerId ) {
        this.customerId = customerId;
    }

    public Long getWoPriority () {
        return woPriority;
    }

    public void setWoPriority ( Long woPriority ) {
        this.woPriority = woPriority;
    }

    public BigDecimal getWoOffset () {
        return woOffset;
    }

    public void setWoOffset ( BigDecimal woOffset ) {
        this.woOffset = woOffset;
    }

    public String getWorkSupervisor () {
        return workSupervisor;
    }

    public void setWorkSupervisor ( String workSupervisor ) {
        this.workSupervisor = workSupervisor;
    }

    public String getTemplateRouteCodeUsed () {
        return templateRouteCodeUsed;
    }

    public void setTemplateRouteCodeUsed ( String templateRouteCodeUsed ) {
        this.templateRouteCodeUsed = templateRouteCodeUsed;
    }

    public Long getTemplateRouteRevUsed () {
        return templateRouteRevUsed;
    }

    public void setTemplateRouteRevUsed ( Long templateRouteRevUsed ) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public String getRouteType () {
        return routeType;
    }

    public void setRouteType ( String routeType ) {
        this.routeType = routeType;
    }

    public String getTraceMethod() {
        return traceMethod;
    }

    public void setTraceMethod(String traceMethod) {
        this.traceMethod = traceMethod;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public boolean isCheckAlternate() {
        return checkAlternate;
    }

    public void setCheckAlternate(boolean checkAlternate) {
        this.checkAlternate = checkAlternate;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public List<String> getExcludingWorkOrders() {
        return excludingWorkOrders;
    }

    public void setExcludingWorkOrders(List<String> excludingWorkOrders) {
        this.excludingWorkOrders = excludingWorkOrders;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public List<String> getParametersNeedToBeChecked() {
        return parametersNeedToBeChecked;
    }

    public void setParametersNeedToBeChecked(List<String> parametersNeedToBeChecked) {
        this.parametersNeedToBeChecked = parametersNeedToBeChecked;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getRoutingRevision() {
        return routingRev;
    }

    public void setRoutingRevision(String routingRev) {
        this.routingRev = routingRev;
    }

    public boolean isCheckMrpRouteRev() {
        return checkMrpRouteRev;
    }

    public void setCheckMrpRouteRev(boolean checkMrpRouteRev) {
        this.checkMrpRouteRev = checkMrpRouteRev;
    }

    public String getFromScreen() {
        return fromScreen;
    }

    public void setFromScreen(String fromScreen) {
        this.fromScreen = fromScreen;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    public boolean isRequiresSerial() {
        return requiresSerial;
    }

    public void setRequiresSerial(boolean requiresSerial) {
        this.requiresSerial = requiresSerial;
    }

}
