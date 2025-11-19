// LINT_TAG C5172A6D040A8425853BBC83EA3347CD143FB732F50D7BEBC653B8B8D405DB96
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.List;

public class GRouteOperationStepsDetailsDTO implements Comparable<GRouteOperationStepsDetailsDTO> {

    private Long stepOrder;
    private String stepOrderDesc;
    private Long stepOrderSub;
    private String operationCode;
    private String operationDesc;
    private String launchExternalType;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private Long opcodeRevision;
    private String reworkStep;
    private String altOperation;
    private String fromHost;
    private Long routingSequenceId;
    private Long routeNumber;
    private BigDecimal operationHours;
    private String businessUnit;
    private String commonOperation;
    private String reworkType;
    private String deptCode;
    private String workCenter;
    private String priorityOverrideType;
    private String routingRevision;
    private String alternate;
    private Long alternateGrp;

    // Non DB Field. Will be used for report preparation.
    private String isWas;
    private boolean deleted;
    private String preventIfPriorIncomplete;
    private Long GOperationHistPk;

    List<DataSegmentTypeReportDTO> dataSegmentTypeReportDTOList;

    public GRouteOperationStepsDetailsDTO() {
    }

    public GRouteOperationStepsDetailsDTO(Object[] element) {
        int i = 0;
        this.stepOrder = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.stepOrderDesc = (String) element[i++];
        this.stepOrderSub = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.operationCode = (String) element[i++];
        this.operationDesc = (String) element[i++];
        this.launchExternalType = (String) element[i++];
        this.opControlInspection = (String) element[i++];
        this.opControlManufacturing = (String) element[i++];
        this.opControlOsp = (String) element[i++];
        this.opcodeRevision = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.reworkStep = (String) element[i++];
        this.altOperation = (String) element[i++];
        this.fromHost = (String) element[i++];
        this.routingSequenceId = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.routeNumber = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.operationHours = element[i] != null ? new BigDecimal(((Number)element[i]).toString()) : BigDecimal.ZERO;
        i++;
        this.businessUnit = (String) element[i++];
        this.commonOperation = (String) element[i++];
        this.reworkType = (String) element[i++];
        this.deptCode = (String) element[i++];
        this.workCenter = (String) element[i++];
        this.priorityOverrideType = (String) element[i++];
        this.routingRevision = (String) element[i++];
        this.alternate = (String) element[i++];
        this.preventIfPriorIncomplete = (String) element[i++];
        this.alternateGrp = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.GOperationHistPk = element[i] == null ? null : ((Number) element[i]).longValue();
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    public Long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(Long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public String getAltOperation() {
        return altOperation;
    }

    public void setAltOperation(String altOperation) {
        this.altOperation = altOperation;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public Long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(Long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCommonOperation() {
        return commonOperation;
    }

    public void setCommonOperation(String commonOperation) {
        this.commonOperation = commonOperation;
    }

    public String getReworkType() {
        return reworkType;
    }

    public void setReworkType(String reworkType) {
        this.reworkType = reworkType;
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getPriorityOverrideType() {
        return priorityOverrideType;
    }

    public void setPriorityOverrideType(String priorityOverrideType) {
        this.priorityOverrideType = priorityOverrideType;
    }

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

    public String getIsWas() {
        return isWas;
    }

    public void setIsWas(String isWas) {
        this.isWas = isWas;
    }

    public boolean isDeleted() {
        return deleted;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }

    public String getPreventIfPriorIncomplete() {
        return preventIfPriorIncomplete;
    }

    public void setPreventIfPriorIncomplete(String preventIfPriorIncomplete) {
        this.preventIfPriorIncomplete = preventIfPriorIncomplete;
    }

    public Long getAlternateGrp() {
        return alternateGrp;
    }

    public void setAlternateGrp(Long alternateGrp) {
        this.alternateGrp = alternateGrp;
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    public List<DataSegmentTypeReportDTO> getDataSegmentTypeReportDTOList() {
        return dataSegmentTypeReportDTOList;
    }

    public void setDataSegmentTypeReportDTOList(List<DataSegmentTypeReportDTO> dataSegmentTypeReportDTOList) {
        this.dataSegmentTypeReportDTOList = dataSegmentTypeReportDTOList;
    }

    public int compareTo(GRouteOperationStepsDetailsDTO comparingObject) {
        if(((comparingObject.getStepOrder().equals(this.getStepOrder())) && comparingObject.getStepOrderSub() > this.getStepOrderSub()) ||
                comparingObject.getStepOrder() > this.getStepOrder()) {
            return -1;
        }
        if((comparingObject.getStepOrder().equals(this.getStepOrder()))  && (comparingObject.getStepOrderSub().equals(this.getStepOrderSub()))){
            return 0;
        }
        return 1;
    }
}
