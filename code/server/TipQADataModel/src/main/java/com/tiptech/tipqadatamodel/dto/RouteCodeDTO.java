// LINT_TAG 3796D8C25281F9FCDBC224795D7A07FAA20163A4800101B2683DC6197F1AE16C

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

public class RouteCodeDTO extends BaseDTO{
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
   @JsonSerialize(using=JsonDateSerializer.class)
   @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date hostLastImportDate;
    private String routeType;
    private String routeReleased;
    private long routeNumber;
    private long routingSequenceId;
    private String alternate;
    private long planNumber;
    private long planRevision;
    private String planApprovalStatus;
    private Long approvalMtsn;
    private Long attachGrpAppr;
    private String hostManaged;

    //non db fields
    private String partNumber;
    private String partRevision;

    public RouteCodeDTO() {
    }
    
    public RouteCodeDTO(Object[] queryResult) {
        this.routeCode = (String)queryResult[0];
        this.routeDesc = (String)queryResult[1];
        if(queryResult[2] != null){
            this.auditTrailRevision = ((BigDecimal)queryResult[2]).longValue();
        }
        this.RStatus = queryResult[3] != null? queryResult[3].toString(): null;
        this.whoModified = (String)queryResult[4];
        this.dateModified = (Date)queryResult[5];
        this.businessUnit = (String)queryResult[6];
        if(queryResult[7] != null){
            this.ncsn = ((BigDecimal)queryResult[7]).longValue();
        }
        this.ncnumber = (String)queryResult[8];
        this.ncLetter = (String)queryResult[9];
        if(queryResult[10] != null){
            this.lineNumber = ((BigDecimal)queryResult[10]).longValue();
        }
        this.origRouteCode = (String)queryResult[11];
        this.workOrder = (String)queryResult[12];
        this.routingRevision = (String)queryResult[13];
        this.supersedePrev = (String)queryResult[14];
        this.hostMrpType = (String)queryResult[15];
        this.hostOrganization = (String)queryResult[16];
        this.hostLastImportDate = (Date)queryResult[17];
        this.routeType = (String)queryResult[18];
        this.routeReleased = (String)queryResult[19];
        if(queryResult[20] != null){
            this.routeNumber = ((BigDecimal)queryResult[20]).longValue();
        }
        if(queryResult[21] != null){
            this.routingSequenceId = ((BigDecimal)queryResult[21]).longValue();
        }
        this.alternate = (String)queryResult[22];
        if(queryResult[23] != null){
            this.GRouteCodePk = ((BigDecimal)queryResult[23]).longValue();
        }
        this.planNumber = queryResult[24] == null ? 0: ((Number) queryResult[24]).longValue();
        this.planRevision = queryResult[25] == null ?  0: ((Number) queryResult[25]).longValue();
        this.planApprovalStatus = (String)queryResult[26];
        this.approvalMtsn = queryResult[27] == null ? null : ((Number) queryResult[27]).longValue();
        this.attachGrpAppr = queryResult[28] == null ? null : ((Number) queryResult[28]).longValue();
        this.hostManaged = (String)queryResult[29];
        this.partNumber = (String)queryResult[30];
        this.partRevision = (String)queryResult[31];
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

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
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

    public String getHostManaged() {
        return hostManaged;
    }

    public void setHostManaged(String hostManaged) {
        this.hostManaged = hostManaged;
    }
}
