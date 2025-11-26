// LINT_TAG GENERATED_BY_CLAUDE_CODE_TFS_2093935_JMW_0007_13
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 * GHostRouteCode - Outbound table for routing header records to be sent to host ERP system
 * TFS-2093935-JMW-0007.13
 */
public class GHostRouteCode extends DomainBase {

    private long gHostRouteCodePk;
    private String routeCode;
    private String routeDesc;
    private Long auditTrailRevision;
    private String rStatus;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String businessUnit;
    private Long lineNumber;
    private String origRouteCode;
    private String workOrder;
    private String routingRevision;
    private String supersedePrev;
    private String hostMrpType;
    private String hostOrganization;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date hostLastImportDate;
    private String routeType;
    private String routeReleased;
    private long routeNumber;
    private long routingSequenceId;
    private String alternate;
    private String obsolete;
    private String moType;
    private String transtat;
    private Long transid;
    private String personelId;

    public GHostRouteCode() {
        super();
    }

    public long getGHostRouteCodePk() {
        return gHostRouteCodePk;
    }

    public void setGHostRouteCodePk(long gHostRouteCodePk) {
        this.gHostRouteCodePk = gHostRouteCodePk;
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

    public Long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(Long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getRStatus() {
        return rStatus;
    }

    public void setRStatus(String rStatus) {
        this.rStatus = rStatus;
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

    public String getObsolete() {
        return obsolete;
    }

    public void setObsolete(String obsolete) {
        this.obsolete = obsolete;
    }

    public String getMoType() {
        return moType;
    }

    public void setMoType(String moType) {
        this.moType = moType;
    }

    public String getTranstat() {
        return transtat;
    }

    public void setTranstat(String transtat) {
        this.transtat = transtat;
    }

    public Long getTransid() {
        return transid;
    }

    public void setTransid(Long transid) {
        this.transid = transid;
    }

    public String getPersonelId() {
        return personelId;
    }

    public void setPersonelId(String personelId) {
        this.personelId = personelId;
    }
}
