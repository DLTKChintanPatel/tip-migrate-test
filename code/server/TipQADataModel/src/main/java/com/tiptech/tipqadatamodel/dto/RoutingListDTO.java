// LINT_TAG FFCF889D079381BC62202E6E741C531DE50C6C2419FC3F27243E164C9FAB5CCA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class RoutingListDTO {
    
     private long GRouteCodePk;
     private String routeCode;
     private String routeDesc;
     private long auditTrailRevision;
     private String RStatus;
     private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
     private Date dateModified;
     private String businessUnit;
     private Long ncsn;
     private String ncnumber;
     private String ncLetter;
     private Long lineNumber;
     private String origRouteCode;
     private String workOrder;
     private String routingRevision;
     private String supersedePrev;
     private String hostMrpType;
     private String hostOrganization;
     private String hostManaged;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date hostLastImportDate;
     private String routeType;
     private String routeReleased;
     private long routeNumber;
     private long routingSequenceId;
     private String alternate;
     private Long planNumber;
     private Long planRevision;
     private String workCenter;
     private String workCenterDesc;
     private String partNumber;
     private String partRevision;
    
     public RoutingListDTO(Object[] queryResult) {
         int i = 0;
         this.routeCode = (String)queryResult[i++];
         this.routeDesc = (String)queryResult[i++];
         if(queryResult[i] != null){
             this.auditTrailRevision = ((BigDecimal)queryResult[i]).longValue();
         }
         i++;
         this.RStatus = queryResult[i] instanceof String? (String)queryResult[i++] : queryResult[i++].toString();
         this.whoModified = (String)queryResult[i++];
         this.dateModified = (Date)queryResult[i++];
         this.businessUnit = (String)queryResult[i++];
         if(queryResult[i] != null){
             this.ncsn = ((BigDecimal)queryResult[i]).longValue();
         }
         i++;
         this.ncnumber = (String)queryResult[i++];
         this.ncLetter = (String)queryResult[i++];
         if(queryResult[i] != null){
             this.lineNumber = ((BigDecimal)queryResult[i]).longValue();
         }
         i++;
         this.origRouteCode = (String)queryResult[i++];
         this.workOrder = (String)queryResult[i++];
         this.routingRevision = (String)queryResult[i++];
         this.supersedePrev = (String)queryResult[i++];
         this.hostMrpType = (String)queryResult[i++];
         this.hostOrganization = (String)queryResult[i++];
         this.hostLastImportDate = (Date)queryResult[i++];
         this.routeType = (String)queryResult[i++];
         this.routeReleased = (String)queryResult[i++];
         if(queryResult[i] != null){
             this.routeNumber = ((BigDecimal)queryResult[i]).longValue();
         }
         i++;
         if(queryResult[i] != null){
             this.routingSequenceId = ((BigDecimal)queryResult[i]).longValue();
         }
         i++;
         this.alternate = (String)queryResult[i++];
         if(queryResult[i] != null){
             this.GRouteCodePk = ((BigDecimal)queryResult[i]).longValue();
         }
         i++;
         this.planNumber = queryResult[i] == null ? 0L : ((Number) queryResult[i++]).longValue();
         this.planRevision = queryResult[i] == null ? 0L : ((Number) queryResult[i++]).longValue();
         this.partNumber = (String)queryResult[i++];
         this.partRevision = (String)queryResult[i++];
         this.hostManaged = (String)queryResult[i];
     }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getWorkCenterDesc() {
        return workCenterDesc;
    }

    public void setWorkCenterDesc(String workCenterDesc) {
        this.workCenterDesc = workCenterDesc;
    }

    public long getGRouteCodePk() {
        return GRouteCodePk;
    }

    public void setGRouteCodePk(long GRouteCodePk) {
        this.GRouteCodePk = GRouteCodePk;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getRouteDesc() {
        return routeDesc;
    }

    public void setRouteDesc(String routeDesc) {
        this.routeDesc = routeDesc;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getOrigRouteCode() {
        return origRouteCode;
    }

    public void setOrigRouteCode(String origRouteCode) {
        this.origRouteCode = origRouteCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getSupersedePrev() {
        return supersedePrev;
    }

    public void setSupersedePrev(String supersedePrev) {
        this.supersedePrev = supersedePrev;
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

    public String getHostManaged() {
        return hostManaged;
    }

    public void setHostManaged(String hostManaged) {
        this.hostManaged = hostManaged;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getRouteType() {
        return routeType;
    }

    public void setRouteType(String routeType) {
        this.routeType = routeType;
    }

    public String getRouteReleased() {
        return routeReleased;
    }

    public void setRouteReleased(String routeReleased) {
        this.routeReleased = routeReleased;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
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
}
