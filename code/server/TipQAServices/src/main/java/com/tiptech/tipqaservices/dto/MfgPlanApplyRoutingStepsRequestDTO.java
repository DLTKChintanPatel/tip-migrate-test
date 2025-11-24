// LINT_TAG 184B5F9E26A0DA0DA919381EF5F8E07F087BB2C5E73031FF9E638563848C7D3F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MfgPlanApplyRoutingStepsRequestDTO extends BaseRequestDTO{
    private Long planNumber;
    private Long planRevision;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private Long specInstSn;
    private String operationCode;
    private GRouteCode routeCode;
    private List<GRouteOperationSteps> operationSteps;
    private List<GRouteOperationSteps> initOperationSteps;
    private List<String> forceCloneOperationList;
    private boolean overwritePlanAlternate;
    private String copyAsHostForNonMatchingStepsFromHost;
    private List<GRouteOperationSteps> nonMatchingStepsFromHost;
    private boolean useHistory;

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public GRouteCode getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(GRouteCode routeCode) {
        this.routeCode = routeCode;
    }

    public List<GRouteOperationSteps> getOperationSteps() {
        return operationSteps;
    }

    public void setOperationSteps(List<GRouteOperationSteps> operationSteps) {
        this.operationSteps = operationSteps;
    }

    public Long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(Long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public List<String> getForceCloneOperationList() {
        return forceCloneOperationList;
    }

    public void setForceCloneOperationList(List<String> forceCloneOperationList) {
        this.forceCloneOperationList = forceCloneOperationList;
    }

    public List<GRouteOperationSteps> getInitOperationSteps() {
        return initOperationSteps;
    }

    public void setInitOperationSteps(List<GRouteOperationSteps> initOperationSteps) {
        this.initOperationSteps = initOperationSteps;
    }

    public boolean isOverwritePlanAlternate() {
        return overwritePlanAlternate;
    }

    public void setOverwritePlanAlternate(boolean overwritePlanAlternate) {
        this.overwritePlanAlternate = overwritePlanAlternate;
    }

    public String getCopyAsHostForNonMatchingStepsFromHost() {
        return copyAsHostForNonMatchingStepsFromHost;
    }

    public void setCopyAsHostForNonMatchingStepsFromHost(String copyAsHostForNonMatchingStepsFromHost) {
        this.copyAsHostForNonMatchingStepsFromHost = copyAsHostForNonMatchingStepsFromHost;
    }

    public List<GRouteOperationSteps> getNonMatchingStepsFromHost() {
        return nonMatchingStepsFromHost;
    }

    public void setNonMatchingStepsFromHost(List<GRouteOperationSteps> nonMatchingStepsFromHost) {
        this.nonMatchingStepsFromHost = nonMatchingStepsFromHost;
    }

    public boolean isUseHistory() {
        return useHistory;
    }

    public void setUseHistory(boolean useHistory) {
        this.useHistory = useHistory;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (this.getPlanNumber()== null) {
            String message = "Request expects a value for the following : \nReceived the values :\nPlan Number : " + getPlanNumber();
            throw new IllegalArgumentException(message);
        }
        if (this.getPlanRevision()== null) {
            String message = "Request expects a value for the following : \nReceived the values :\nPlan Revision : " + getPlanRevision();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "MfgPlanApplyRoutingStepsRequestDTO{" +
                "planNumber=" + planNumber +
                ", planRevision=" + planRevision +
                ", routingRevision='" + routingRevision + '\'' +  // TFS-2506375
                ", specInstSn=" + specInstSn +
                ", operationCode='" + operationCode + '\'' +
                ", routeCode=" + routeCode +
                ", operationSteps=" + operationSteps +
                ", initOperationSteps=" + initOperationSteps +
                ", forceCloneOperationList=" + forceCloneOperationList +
                ", overwritePlanAlternate=" + overwritePlanAlternate +
                '}';
    }
}
