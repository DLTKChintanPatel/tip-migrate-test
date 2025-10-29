// LINT_TAG EACCE8AB3B9F93109A9268A5878B281A66E8F23523E3A68E1B6A1319D7BC7DC5
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.List;


public class SpecificInstructionApiRequestDTO {
    private String partNumber;
    private String operationCode;
    private Long specInstOrder;
    private String routeCode;
    private String workOrder;
    private Long stepOrder;
    private Long stepOrderSub;
    private String partRevision;
    private Long routeNumber;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String alternate;
    private long changeEventNum;
    private long planNumber;
    private long planRevision;
    private String planApprovalStatus;
    private String recordChanged;
    private String specificInstructionText;
    private List<ApiAttachmentDTO> attachmentList;
    private ApiAttachmentDTO visibleAttachment;

    @JsonIgnore
    private Long specInstMtsn;
    @JsonIgnore
    private long attachmentGrp;
    @JsonIgnore
    private long attachmentGrpViewable;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getSpecInstOrder() {
        return specInstOrder;
    }

    public void setSpecInstOrder(Long specInstOrder) {
        this.specInstOrder = specInstOrder;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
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

    public long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(long changeEventNum) {
        this.changeEventNum = changeEventNum;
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

    public String getRecordChanged() {
        return recordChanged;
    }

    public void setRecordChanged(String recordChanged) {
        this.recordChanged = recordChanged;
    }

    public String getSpecificInstructionText() {
        return specificInstructionText;
    }

    public void setSpecificInstructionText(String specificInstructionText) {
        this.specificInstructionText = specificInstructionText;
    }

    public List<ApiAttachmentDTO> getAttachmentList() {
        return attachmentList;
    }

    public void setAttachmentList(List<ApiAttachmentDTO> attachmentList) {
        this.attachmentList = attachmentList;
    }

    public ApiAttachmentDTO getVisibleAttachment() {
        return visibleAttachment;
    }

    public void setVisibleAttachment(ApiAttachmentDTO visibleAttachment) {
        this.visibleAttachment = visibleAttachment;
    }

    public Long getSpecInstMtsn() {
        return specInstMtsn;
    }

    public void setSpecInstMtsn(Long specInstMtsn) {
        this.specInstMtsn = specInstMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }
}
