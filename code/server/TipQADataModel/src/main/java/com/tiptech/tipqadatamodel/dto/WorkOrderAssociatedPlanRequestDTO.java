// LINT_TAG 50E5029D2558E4A34FD1A8208ACEED624562C40D394C6F9280481A25E2151826
package com.tiptech.tipqadatamodel.dto;

public class WorkOrderAssociatedPlanRequestDTO extends BaseRequestDTO {
    private String partNumber;
    private String partRevision;
    private String alternate;
    private String mrpRouteRev;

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

    public String getMrpRouteRev() {
        return mrpRouteRev;
    }

    public void setMrpRouteRev(String mrpRouteRev) {
        this.mrpRouteRev = mrpRouteRev;
    }
}
