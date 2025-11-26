// LINT_TAG 627FBE90A02A7279098E1919D89BD3938700E94EC7C84F4298CBE8C14C2D51E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingListRequestDTO extends BaseRequestDTO{
    private String routeCode;
    private String description;
    private Long routingNumber;
    private String routingReleased;
    private Long auditTrailRevision;
    private String routingRevision;
    private String alternate;
    private String hostOrganization;
    private String hostManaged;
    private String orgRouteCode;
    private String ncNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevisedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevisedTo;
    private String whoModified;
    private List<String> routingTypeList;
    private String operationCode;
    private String workCenter;
    private String departmentCode;
    private String processCode;
    private String toolNumber;
    private String skillLevel;
    private long routingSequenceId;
    private Long planNumber;
    private Long planRevision;
    private String workCenterDesc;
    private boolean allowMaxRecordsLimit;
    private String routingRevisionSecond;
    private String partNumber;
    private String partRevision;
    private Boolean requireTotalCount;
    private java.util.Map<String, String> loadOptions;
    private Boolean exportingData;

    public String getWorkCenterDesc() {
        return workCenterDesc;
    }

    public void setWorkCenterDesc(String workCenterDesc) {
        this.workCenterDesc = workCenterDesc;
    }

    public long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public Date getDateRevisedFrom() {
        return dateRevisedFrom;
    }

    public void setDateRevisedFrom(Date dateRevisedFrom) {
        this.dateRevisedFrom = dateRevisedFrom;
    }

    public Date getDateRevisedTo() {
        return dateRevisedTo;
    }

    public void setDateRevisedTo(Date dateRevisedTo) {
        this.dateRevisedTo = dateRevisedTo;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getRoutingNumber() {
        return routingNumber;
    }

    public void setRoutingNumber(Long routingNumber) {
        this.routingNumber = routingNumber;
    }

    public String getRoutingReleased() {
        return routingReleased;
    }

    public void setRoutingReleased(String routingReleased) {
        this.routingReleased = routingReleased;
    }

    public Long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(Long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getHostManaged() {
        return hostManaged;
    }

    public void setHostManaged(String hostManaged) {
        this.hostManaged = hostManaged;
    }

    public String getOrgRouteCode() {
        return orgRouteCode;
    }

    public void setOrgRouteCode(String orgRouteCode) {
        this.orgRouteCode = orgRouteCode;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public List<String> getRoutingTypeList() {
        return routingTypeList;
    }

    public void setRoutingTypeList(List<String> routingTypeList) {
        this.routingTypeList = routingTypeList;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getDepartmentCode() {
        return departmentCode;
    }

    public void setDepartmentCode(String departmentCode) {
        this.departmentCode = departmentCode;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getToolNumber() {
        return toolNumber;
    }

    public void setToolNumber(String toolNumber) {
        this.toolNumber = toolNumber;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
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

    public boolean isAllowMaxRecordsLimit() {
        return allowMaxRecordsLimit;
    }

    public void setAllowMaxRecordsLimit(boolean allowMaxRecordsLimit) {
        this.allowMaxRecordsLimit = allowMaxRecordsLimit;
    }

    public String getRoutingRevisionSecond() {
        return routingRevisionSecond;
    }

    public void setRoutingRevisionSecond(String routingRevisionSecond) {
        this.routingRevisionSecond = routingRevisionSecond;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }


    public Boolean getRequireTotalCount() {
        return requireTotalCount;
    }

    public void setRequireTotalCount(Boolean requireTotalCount) {
        this.requireTotalCount = requireTotalCount;
    }

    public java.util.Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(java.util.Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    public Boolean getExportingData() {
        return exportingData;
    }

    public void setExportingData(Boolean exportingData) {
        this.exportingData = exportingData;
    }
}
