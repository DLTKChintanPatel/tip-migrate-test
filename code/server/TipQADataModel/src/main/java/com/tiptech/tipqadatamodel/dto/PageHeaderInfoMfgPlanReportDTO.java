// LINT_TAG 3B213D800E96CE74B0F8D928A2A646E19F5B588703DD675CF31972D5140787DB
package com.tiptech.tipqadatamodel.dto;

public class PageHeaderInfoMfgPlanReportDTO {
    private long planNum;
    private long planRev;
    private String partNum;
    private String partRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String alternate;
    private String routeCode;
    private long routeNumber;

    public long getPlanNum() {
        return planNum;
    }

    public void setPlanNum(long planNum) {
        this.planNum = planNum;
    }

    public long getPlanRev() {
        return planRev;
    }

    public void setPlanRev(long planRev) {
        this.planRev = planRev;
    }

    public String getPartNum() {
        return partNum;
    }

    public void setPartNum(String partNum) {
        this.partNum = partNum;
    }

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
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

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }
}
