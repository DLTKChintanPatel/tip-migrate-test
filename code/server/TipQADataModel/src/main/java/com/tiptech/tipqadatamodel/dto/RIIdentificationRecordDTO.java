// LINT_TAG 3EC13A960D9C7170A82CBE48047B72B6B6B6161FDB4F3A849353BAC670E7704C
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class RIIdentificationRecordDTO extends BaseDTO {

    private RiRecord riRecord;
    private Long risn;
    private String businessUnit;
    private boolean completeInspection;
    private boolean inspectorMemoChanged;
    private boolean approvalToggle;
    private String partIsOnHold;
    private String partDesc;
    private String partCriticalityDesc;
    private String vname;
    private String contractHeader;
    private Long contractLineItem;
    private String priorityRating;
    private List<SrReceiver> deliveryDateDetail;
    private List<RiTransactDTO> transactList;
    private List<LinkedNcDTO> linkedNcRecords;
    private String auditCommentsText;
    private String traceBySerialNumber;
    private String modelNumber;
    private String projectDesc;
    private String traceByInventoryItemNumber;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date calculatedShelfLifeExpirationDate;
    private boolean validationNotRequired = false;
    private String editClosedComment;
    private boolean fromRiMaint;

    public String getEditClosedComment() {
        return editClosedComment;
    }

    public void setEditClosedComment(String editClosedComment) {
        this.editClosedComment = editClosedComment;
    }

    private List<String> userAcceptedWarnings;

    public RIIdentificationRecordDTO() {
    }

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isCompleteInspection() {
        return completeInspection;
    }

    public void setCompleteInspection(boolean completeInspection) {
        this.completeInspection = completeInspection;
    }

    public boolean isInspectorMemoChanged() {
        return inspectorMemoChanged;
    }

    public void setInspectorMemoChanged(boolean inspectorMemoChanged) {
        this.inspectorMemoChanged = inspectorMemoChanged;
    }

    public boolean isApprovalToggle() {
        return approvalToggle;
    }

    public void setApprovalToggle(boolean approvalToggle) {
        this.approvalToggle = approvalToggle;
    }

    public String getPartIsOnHold() {
        return partIsOnHold;
    }

    public void setPartIsOnHold(String partIsOnHold) {
        this.partIsOnHold = partIsOnHold;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartCriticalityDesc() {
        return partCriticalityDesc;
    }

    public void setPartCriticalityDesc(String partCriticalityDesc) {
        this.partCriticalityDesc = partCriticalityDesc;
    }

    public String getVname() {
        return vname;
    }

    public void setVname(String vname) {
        this.vname = vname;
    }

    public String getContractHeader() {
        return contractHeader;
    }

    public void setContractHeader(String contractHeader) {
        this.contractHeader = contractHeader;
    }

    public Long getContractLineItem() {
        return contractLineItem;
    }

    public void setContractLineItem(Long contractLineItem) {
        this.contractLineItem = contractLineItem;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public List<SrReceiver> getDeliveryDateDetail() {
        return deliveryDateDetail;
    }

    public void setDeliveryDateDetail(List<SrReceiver> deliveryDateDetail) {
        this.deliveryDateDetail = deliveryDateDetail;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public List<RiTransactDTO> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransactDTO> transactList) {
        this.transactList = transactList;
    }

    public String getAuditCommentsText() {
        return auditCommentsText;
    }

    public void setAuditCommentsText(String auditCommentsText) {
        this.auditCommentsText = auditCommentsText;
    }

    public List<LinkedNcDTO> getLinkedNcRecords() {
        return linkedNcRecords;
    }

    public void setLinkedNcRecords(List<LinkedNcDTO> linkedNcRecords) {
        this.linkedNcRecords = linkedNcRecords;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public Date getCalculatedShelfLifeExpirationDate() {
        return calculatedShelfLifeExpirationDate;
    }

    public void setCalculatedShelfLifeExpirationDate(Date calculatedShelfLifeExpirationDate) {
        this.calculatedShelfLifeExpirationDate = calculatedShelfLifeExpirationDate;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public boolean isValidationNotRequired() {
        return validationNotRequired;
    }

    public void setValidationNotRequired(boolean validationNotRequired) {
        this.validationNotRequired = validationNotRequired;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public boolean isFromRiMaint() {
        return fromRiMaint;
    }

    public void setFromRiMaint(boolean fromRiMaint) {
        this.fromRiMaint = fromRiMaint;
    }

    @Override
    public String toString() {
        return "RIIdentificationRecordDTO{" +
                "riRecord=" + riRecord +
                ", risn=" + risn +
                ", businessUnit='" + businessUnit + '\'' +
                ", completeInspection=" + completeInspection +
                ", inspectorMemoChanged=" + inspectorMemoChanged +
                ", approvalToggle=" + approvalToggle +
                ", partIsOnHold='" + partIsOnHold + '\'' +
                ", partDesc='" + partDesc + '\'' +
                ", partCriticalityDesc='" + partCriticalityDesc + '\'' +
                ", vname='" + vname + '\'' +
                ", contractHeader='" + contractHeader + '\'' +
                ", contractLineItem=" + contractLineItem +
                ", priorityRating='" + priorityRating + '\'' +
                ", deliveryDateDetail=" + deliveryDateDetail +
                ", transactList=" + transactList +
                ", linkedNcRecords=" + linkedNcRecords +
                ", auditCommentsText='" + auditCommentsText + '\'' +
                ", traceBySerialNumber='" + traceBySerialNumber + '\'' +
                ", modelNumber='" + modelNumber + '\'' +
                ", projectDesc='" + projectDesc + '\'' +
                ", calculatedShelfLifeExpirationDate=" + calculatedShelfLifeExpirationDate +
                ", validationNotRequired=" + validationNotRequired +
                ", userAcceptedWarnings=" + userAcceptedWarnings +
                '}';
    }
}
