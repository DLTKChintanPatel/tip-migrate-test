// LINT_TAG F5C89C0E372AFE2D46A6CA9D494403E78A601EBE74579AE9CDB1BC70565B3514

package com.tiptech.tipqadatamodel.dto;

public class SFEInstructionDataApiRequestDTO extends BaseRequestDTO{
    private String operationCode;
    private Long stepOrder;
    private Long subStepOrder;
    private String partNumber;
    private String partRevision;
    private String workOrder;
    private String routeCode;
    private Long routeNumber;
    private Long planNumber;
    private String rStatus;
    private long specInstSn;
    private long specInstRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String alternate;
    private boolean includeAllRevision;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    @Override
    public String getrStatus() {
        return rStatus;
    }

    @Override
    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public boolean getIncludeAllRevision() {
        return includeAllRevision;
    }

    public void setIncludeAllRevision(boolean includeAllRevision) {
        this.includeAllRevision = includeAllRevision;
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

    public long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public long getSpecInstRev() {
        return specInstRev;
    }

    public void setSpecInstRev(long specInstRev) {
        this.specInstRev = specInstRev;
    }

    @Override
    public boolean validate() throws Exception {
        super.validate();
        if (this.getOperationCode() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\noperationCode : " + getOperationCode();
            throw new IllegalArgumentException(message);
        }
        if (this.getrStatus() != null && !"AI".contains(this.getrStatus())) {
            String message = "rStatus needs to be A or I. Found: " + getrStatus();
            throw new IllegalArgumentException(message);
        }
        return true;
    }
}
