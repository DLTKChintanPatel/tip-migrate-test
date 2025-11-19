// LINT_TAG A7FCD1D8C63B73EC5747B454E0ECC821D6C6075585F42D875D3044CFE8031D4D
package com.tiptech.tipqadatamodel.dto;

public class WorkOrderAssociatedPlanRequestDTO extends BaseRequestDTO {
    private String partNumber;
    private String partRevision;
    private String alternate;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private long routeNumber;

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

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }
}
