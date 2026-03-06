// LINT_TAG 810621E7ECD794D2C0ECEC6CFFA1F3CA2EBAF24AEA81D88EDAD43575DA34F2CD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import org.apache.commons.lang3.StringUtils;
import org.apache.http.params.HttpParams;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author Paul
 */
public class QueryRequestDTO extends RequestDTO {

    private String queryType;
    private String conditions;
    private String rStatus;
    private Boolean queryLbu;
    private boolean showRouteOperations;
    private Boolean ignoreSupplierRestriction;
    private Boolean showLine;
    private Boolean showTrace;
    private Boolean limitToLevelOne; 
    private String radioChoice;
    private Boolean waitingInspection;
    private Boolean startedInspection;
    private Boolean completedInspection;
    private Boolean waitingSourceInspection;
    private Boolean startedSourceInspection;
    private Boolean completedSourceInspection;
    private String skippable;
    private String type;
    private String location;
    private String status;
    private List<String> strList;
    private String stockRoom;
    private String toolType;
    private String businessUnit;
    private String containerOpened;
    private String showGroupOp;
    private Boolean scheduledAssetsOnly;
    private Boolean showTaskPlanningDetail;
    private Boolean showDetail;
    private boolean isFromDashboard;
    private String loginId;
    private String approvalGroup;
    private boolean isActionItemQuery;
    private boolean isWitnessQuery;
    private boolean isInspectionQuery;
    private Boolean includeFailChain;
    private boolean isActionItemQueryForApprovalGroup;
    private Map<String, Set<String>> supplierSiteCodeMap;
    private boolean allowViewRecordsInpectedByOthers;
    private Long skipRows;
    private Long takeRows;
    private Boolean requireTotalCount;
    private Map<String, String> loadOptions;
    private Boolean exportingData;
    private Long subStepOrder;
    private Map<String, CustomDataFieldDTO> customDataFields;
    private String queryResultKey;


    public Long getSkipRows() {
        return skipRows;
    }

    public void setSkipRows(Long skipRows) {
        this.skipRows = skipRows;
    }

    public Long getTakeRows() {
        return takeRows;
    }

    public void setTakeRows(Long takeRows) {
        this.takeRows = takeRows;
    }

    public Boolean getRequireTotalCount() {
        return requireTotalCount;
    }

    public void setRequireTotalCount(Boolean requireTotalCount) {
        this.requireTotalCount = requireTotalCount;
    }

    public QueryRequestDTO() {
        this.ignoreSupplierRestriction = false;
    }

    public void setLimitToLevelOne(Boolean limitToLevelOne) {
        this.limitToLevelOne = limitToLevelOne;
    }

    public QueryRequestDTO(String queryType, String conditions) {
        this.queryType = queryType;
        this.conditions = conditions;
    }

    public Boolean getLimitToLevelOne() {
        return limitToLevelOne;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Boolean getIgnoreSupplierRestriction() {
        return ignoreSupplierRestriction;
    }

    public void setIgnoreSupplierRestriction(Boolean ignoreSupplierRestriction) {
        this.ignoreSupplierRestriction = ignoreSupplierRestriction;
    }

    public boolean isShowRouteOperations() {
        return showRouteOperations;
    }

    public void setShowRouteOperations(boolean showRouteOperations) {
        this.showRouteOperations = showRouteOperations;
    }

    public Boolean getShowLine() {
        return showLine;
    }

    public void setShowLine(Boolean showLine) {
        this.showLine = showLine;
    }

    public Boolean getShowTrace() {
        return showTrace;
    }

    public void setShowTrace(Boolean showTrace) {
        this.showTrace = showTrace;
    }

    public String getRadioChoice() {
        return radioChoice;
    }

    public void setRadioChoice(String radioChoice) {
        this.radioChoice = radioChoice;
    }

    public Boolean getWaitingInspection() {
        return waitingInspection;
    }

    public void setWaitingInspection(Boolean waitingInspection) {
        this.waitingInspection = waitingInspection;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Boolean getStartedInspection() {
        return startedInspection;
    }

    public void setStartedInspection(Boolean startedInspection) {
        this.startedInspection = startedInspection;
    }

    public Boolean getCompletedInspection() {
        return completedInspection;
    }

    public void setCompletedInspection(Boolean completedInspection) {
        this.completedInspection = completedInspection;
    }

    public Boolean getWaitingSourceInspection() {
        return waitingSourceInspection;
    }

    public void setWaitingSourceInspection(Boolean waitingSourceInspection) {
        this.waitingSourceInspection = waitingSourceInspection;
    }

    public Boolean getStartedSourceInspection() {
        return startedSourceInspection;
    }

    public void setStartedSourceInspection(Boolean startedSourceInspection) {
        this.startedSourceInspection = startedSourceInspection;
    }

    public Boolean getCompletedSourceInspection() {
        return completedSourceInspection;
    }

    public void setCompletedSourceInspection(Boolean completedSourceInspection) {
        this.completedSourceInspection = completedSourceInspection;
    }

    public String getSkippable() {
        return skippable;
    }

    public void setSkippable(String skippable) {
        this.skippable = skippable;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<String> getStrList() {
        return strList;
    }

    public void setStrList(List<String> strList) {
        this.strList = strList;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getToolType() {
        return toolType;
    }

    public void setToolType(String toolType) {
        this.toolType = toolType;
    }

    public String getContainerOpened() {
        return containerOpened;
    }

    public void setContainerOpened(String containerOpened) {
        this.containerOpened = containerOpened;
    }

    public String getShowGroupOp() {
        return showGroupOp;
    }

    public void setShowGroupOp(String showGroupOp) {
        this.showGroupOp = showGroupOp;
    }

    public Boolean getScheduledAssetsOnly() {
        return scheduledAssetsOnly;
    }

    public void setScheduledAssetsOnly(Boolean scheduledAssetsOnly) {
        this.scheduledAssetsOnly = scheduledAssetsOnly;
    }

    public Boolean getShowTaskPlanningDetail() {
        return showTaskPlanningDetail;
    }

    public void setShowTaskPlanningDetail(Boolean showTaskPlanningDetail) {
        this.showTaskPlanningDetail = showTaskPlanningDetail;
    }

    public Boolean getShowDetail() {
        return showDetail;
    }

    public void setShowDetail(Boolean showDetail) {
        this.showDetail = showDetail;
    }

    public boolean getIsFromDashboard() {
        return isFromDashboard;
    }

    public void setIsFromDashboard(boolean isFromDashboard) {
        this.isFromDashboard = isFromDashboard;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public boolean getIsActionItemQuery() {
        return isActionItemQuery;
    }

    public void setIsActionItemQuery(boolean isActionItemQuery) {
        this.isActionItemQuery = isActionItemQuery;
    }

    public boolean getIsWitnessQuery() {
        return isWitnessQuery;
    }

    public void setIsWitnessQuery(boolean isWitnessQuery) {
        this.isWitnessQuery = isWitnessQuery;
    }

    public boolean getIsInspectionQuery() {
        return isInspectionQuery;
    }

    public void setIsInspectionQuery(boolean isInspectionQuery) {
        this.isInspectionQuery = isInspectionQuery;
    }

    public Boolean getIncludeFailChain() {
        return includeFailChain;
    }

    public void setIncludeFailChain(Boolean includeFailChain) {
        this.includeFailChain = includeFailChain;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    public boolean getIsActionItemQueryForApprovalGroup() {
        return this.isActionItemQueryForApprovalGroup;
    }

    public void setIsActionItemQueryForApprovalGroup(boolean actionItemQueryForApprovalGroup) {
        this.isActionItemQueryForApprovalGroup = actionItemQueryForApprovalGroup;
    }

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public boolean isAllowViewRecordsInpectedByOthers() {
        return allowViewRecordsInpectedByOthers;
    }

    public void setAllowViewRecordsInpectedByOthers(boolean allowViewRecordsInpectedByOthers) {
        this.allowViewRecordsInpectedByOthers = allowViewRecordsInpectedByOthers;
    }

    public Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    public Boolean getExportingData() {
        return exportingData;
    }

    public void setExportingData(Boolean exportingData) {
        this.exportingData = exportingData;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public Map<String, CustomDataFieldDTO> getCustomDataFields() {
        return customDataFields;
    }

    public void setCustomDataFields(Map<String, CustomDataFieldDTO> customDataFields) {
        this.customDataFields = customDataFields;
    }

    public String getQueryResultKey() {
        return queryResultKey;
    }

    public void setQueryResultKey(String queryResultKey) {
        this.queryResultKey = queryResultKey;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getQueryType())) {
            message = addMessage(message, "\nQuery Type : ");
            message.append(getQueryType());
        }
        if(StringUtils.isEmpty(getConditions())) {
            message = addMessage(message, "\nConditions : ");
            message.append(getConditions());
        }
        return message;
    }

}
