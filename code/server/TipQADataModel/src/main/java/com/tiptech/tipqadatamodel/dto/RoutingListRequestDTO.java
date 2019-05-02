// LINT_TAG 64C5B74DD535C61C003CF5C1B021F27BFEE6F3C67BFE49149E64FD33CD1A5723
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

/**
 *
 * @author rs
 */
public class RoutingListRequestDTO extends BaseRequestDTO{
    private String routeCode;
    private String description;
    private Long routingNumber;
    private String routingReleased;
    private Long routeRev;
    private String mrpRevision;
    private String alternate;
    private String hostOrganization;
    private String orgRouteCode;
    private String ncNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevisedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevisedTo;
    private String whoModified;
    private String routingType;
    private String operationCode;
    private String workCenter;
    private String departmentCode;
    private String processCode;
    private String toolNumber;
    private String skillLevel;
    private long routingSequenceId;
    private Long planNumber;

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

    public Long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(Long routeRev) {
        this.routeRev = routeRev;
    }

    public String getMrpRevision() {
        return mrpRevision;
    }

    public void setMrpRevision(String mrpRevision) {
        this.mrpRevision = mrpRevision;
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

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getRoutingType() {
        return routingType;
    }

    public void setRoutingType(String routingType) {
        this.routingType = routingType;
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

    public long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }
    
}
