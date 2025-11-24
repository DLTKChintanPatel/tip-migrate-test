// LINT_TAG F9626EAE7494B8ACEFDB466ED72E1FED70869E421AE3E766966CF03DA37E0E19
package com.tiptech.tipqaservices.dto;

import java.util.Date;
import java.util.List;

import com.tiptech.tipqadatamodel.dto.GRouteOperationStepsDetailsDTO;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;

public class ManufacturingPlanReportRouteDataDTO extends ManufacturingPlanReportApprovalDTO {
    private String routeCode;
    private String routeDesc;
    private String whoModified;
    // TFS-2434522 / TFS-2506384: Renamed from routeRev to auditTrailRevision to match GRouteCode entity
    private long auditTrailRevision;
    private Date dateModified;
    private String businessUnit;
    private String ncnumber;
    private String routeType;
    private long routeNumber;
    private long planNumber;
    private long planRevision;
    private String planApprovalStatus;
    private String routeReleased;
    private List<GRouteOperationStepsDetailsDTO> routingStep;

    //For Routing List
    private String alternate;

    public ManufacturingPlanReportRouteDataDTO() {
        super();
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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    // TFS-2434522 / TFS-2506384: Renamed from getRouteRev/setRouteRev to match GRouteCode entity
    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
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

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getRouteType() {
        return routeType;
    }

    public void setRouteType(String routeType) {
        this.routeType = routeType;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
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

    public String getRouteReleased() {
        return routeReleased;
    }

    public void setRouteReleased(String routeReleased) {
        this.routeReleased = routeReleased;
    }

    public List<GRouteOperationStepsDetailsDTO> getRoutingStep() {
        return routingStep;
    }

    public void setRoutingStep(List<GRouteOperationStepsDetailsDTO> routingStep) {
        this.routingStep = routingStep;
    }

    public void convertRouteTypeKeyToValue() {
        switch(this.routeType) {
            case "O":
                this.routeType = "Others";
                break;
            case "P":
                this.routeType = "Primary";
                break;
            case "S":
                this.routeType = "Standard";
                break;
            case "R":
                this.routeType = "Rework";
                break;
            default:
                break;
        }
    }



    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }
}
