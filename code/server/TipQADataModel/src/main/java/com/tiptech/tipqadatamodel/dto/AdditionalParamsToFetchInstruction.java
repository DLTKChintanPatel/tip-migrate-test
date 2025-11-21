// LINT_TAG 88FC87858B1598E97D6E1BD9EF2C2B9C8E483615E1A519EF25D11CB19BDFD7FE
package com.tiptech.tipqadatamodel.dto;

public class AdditionalParamsToFetchInstruction {
    private String operationCode;
    private String partNumber;
    private boolean naPartNumberAllowed;
    private String partRevision;
    private boolean naPartRevisionAllowed;
    private Long stepOrder;
    private boolean zeroStepOrderAllowed;
    private boolean nullStepOrderAllowed;
    private Long stepOrderSub;
    private boolean zeroStepOrderSubAllowed;
    private boolean nullStepOrderSubAllowed;
    private String routeCode;
    private boolean naRouteCodeAllowed;
    private boolean nullRouteCodeAllowed;
    private Long routeNumber;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String alternate;

    public AdditionalParamsToFetchInstruction() {
    }

    public AdditionalParamsToFetchInstruction(SFEInstructionDataRequestDTO req) {
        operationCode = req.getOperationCode();
        partNumber = req.getPartNumber();
        stepOrder = req.getStepOrder();
        stepOrderSub = req.getSubStepOrder();
    }

    public void setPartRevisionAndRoute(SFEInstructionDataRequestDTO req) {
        partRevision = req.getPartRevision();
        routeCode = req.getRouteCode();
        routeNumber = req.getRouteNumber();
    }
      // TFS-2506375: Renamed from setAlternateAndMrpRouteRev
    public void setAlternateAndRoutingRevision(SFEInstructionDataRequestDTO req) {
        routingRevision = req.getRoutingRevision();
        alternate = req.getAlternate();
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public boolean isNaPartNumberAllowed() {
        return naPartNumberAllowed;
    }

    public void setNaPartNumberAllowed(boolean naPartNumberAllowed) {
        this.naPartNumberAllowed = naPartNumberAllowed;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public boolean isNaPartRevisionAllowed() {
        return naPartRevisionAllowed;
    }

    public void setNaPartRevisionAllowed(boolean naPartRevisionAllowed) {
        this.naPartRevisionAllowed = naPartRevisionAllowed;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public boolean isZeroStepOrderAllowed() {
        return zeroStepOrderAllowed;
    }

    public void setZeroStepOrderAllowed(boolean zeroStepOrderAllowed) {
        this.zeroStepOrderAllowed = zeroStepOrderAllowed;
    }

    public boolean isNullStepOrderAllowed() {
        return nullStepOrderAllowed;
    }

    public void setNullStepOrderAllowed(boolean nullStepOrderAllowed) {
        this.nullStepOrderAllowed = nullStepOrderAllowed;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public boolean isZeroStepOrderSubAllowed() {
        return zeroStepOrderSubAllowed;
    }

    public void setZeroStepOrderSubAllowed(boolean zeroStepOrderSubAllowed) {
        this.zeroStepOrderSubAllowed = zeroStepOrderSubAllowed;
    }

    public boolean isNullStepOrderSubAllowed() {
        return nullStepOrderSubAllowed;
    }

    public void setNullStepOrderSubAllowed(boolean nullStepOrderSubAllowed) {
        this.nullStepOrderSubAllowed = nullStepOrderSubAllowed;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public boolean isNaRouteCodeAllowed() {
        return naRouteCodeAllowed;
    }

    public void setNaRouteCodeAllowed(boolean naRouteCodeAllowed) {
        this.naRouteCodeAllowed = naRouteCodeAllowed;
    }

    public boolean isNullRouteCodeAllowed() {
        return nullRouteCodeAllowed;
    }

    public void setNullRouteCodeAllowed(boolean nullRouteCodeAllowed) {
        this.nullRouteCodeAllowed = nullRouteCodeAllowed;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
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
}
