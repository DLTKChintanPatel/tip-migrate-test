// LINT_TAG BD2579E1461343861C1F45D5E1779898443EFE1DA6A770C29096C20B7575E1A6
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class SaveInspectionRowRequestDTO extends UserLoginResponseDTO {

    private long ipsn;
    private boolean isCompleting;
    private boolean isSaving;
    private boolean isCriteriaRowSaving;
    private String inspStatus;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyMrb;
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    //private long revision;
    private String hostOrderNumber;
    private List<InspectionSaveCritDTO> ipCrit;
    private List<SerialNumberSaveDTO> serialNumbers;
    private String inspBy;
    private boolean isUpdatingOperation;

    private String faiComplete;
    private String faiPartType;
    private String faiFaiType;
    private String faiSerialNum;
    private String faiOrgCode;
    private String faiPoNumber;
    private String faiReason;

    private String inspectorRemarks;
    private boolean remarksUpdated;
    private Long inspectorAttachment;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateInsp;
    private String country;
    private String additionalChanges;

    // if the operation step related to inspection is last step and step is going to complete for this save
    // and Work order close verification failed then it will contains the failure message
    private String woCloseVerificationMsg;

    private List<String> criterionFailedCritList;
    private List<String> failedCritList;
    private List<String> passedCritList;
    private boolean ipCompletingFromLinkedNcClosing;

    private boolean operationStepComplete;
    private boolean fromSFE;
    private boolean allOpStepsCompleted;
    private String editClosedComment;
    private Long ncsn;

    public SaveInspectionRowRequestDTO(long ipsn, boolean isCompleting, String inspStatus, BigDecimal qtyAccepted, BigDecimal qtyRejected,
                                       BigDecimal qtyMrb, String hostOrderNumber, List<SerialNumberSaveDTO> serialNumbers, String inspBy, boolean remarksUpdated,
                                       Long inspectorAttachment, Date dateInsp, String country, String additionalChanges, boolean updatingIp) {
        this.ipsn = ipsn;
        this.setCompleting(isCompleting);
        this.inspStatus = inspStatus;
        this.qtyAccepted = qtyAccepted;
        this.qtyRejected = qtyRejected;
        this.qtyMrb = qtyMrb;
        this.hostOrderNumber = hostOrderNumber;
        this.serialNumbers = serialNumbers;
        this.inspBy = inspBy;
        this.remarksUpdated = remarksUpdated;
        this.inspectorAttachment = inspectorAttachment;
        this.dateInsp = dateInsp;
        this.country = country;
        this.additionalChanges = additionalChanges;
        this.setIsSaving(updatingIp);
    }

    public SaveInspectionRowRequestDTO() {
    }


    public boolean isRemarksUpdated() {
        return remarksUpdated;
    }

    public void setRemarksUpdated(boolean remarksUpdated) {
        this.remarksUpdated = remarksUpdated;
    }

    public String getInspectorRemarks() {
        return inspectorRemarks;
    }

    public void setInspectorRemarks(String inspectorRemarks) {
        this.inspectorRemarks = inspectorRemarks;
    }

    public Long getInspectorAttachment() {
        return inspectorAttachment;
    }

    public void setInspectorAttachment(Long inspectorAttachment) {
        this.inspectorAttachment = inspectorAttachment;
    }


    public boolean isIsUpdatingOperation() {
        return isUpdatingOperation();
    }

    public void setIsUpdatingOperation(boolean isUpdatingOperation) {
        this.setUpdatingOperation(isUpdatingOperation);
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public boolean isIsCompleting() {
        return isCompleting();
    }

    public void setIsCompleting(boolean isCompleting) {
        this.setCompleting(isCompleting);
    }

    public boolean isIsSaving() {
        return isSaving();
    }

    public void setIsSaving(boolean isSaving) {
        this.setSaving(isSaving);
    }

    public boolean isIsCriteriaRowSaving() {
        return isCriteriaRowSaving();
    }

    public void setIsCriteriaRowSaving(boolean isCriteriaRowSaving) {
        this.setCriteriaRowSaving(isCriteriaRowSaving);
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

//    public long getRevision() {
//        return revision;
//    }
//
//    public void setRevision(long revision) {
//        this.revision = revision;
//    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public List<InspectionSaveCritDTO> getIpCrit() {
        return ipCrit;
    }

    public void setIpCrit(List<InspectionSaveCritDTO> ipCrit) {
        this.ipCrit = ipCrit;
    }

    public List<SerialNumberSaveDTO> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<SerialNumberSaveDTO> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }
    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getFaiComplete () {
        return faiComplete;
    }

    public void setFaiComplete ( String faiComplete ) {
        this.faiComplete = faiComplete;
    }

    public String getFaiFaiType () {
        return faiFaiType;
    }

    public void setFaiFaiType ( String faiFaiType ) {
        this.faiFaiType = faiFaiType;
    }

    public String getFaiOrgCode () {
        return faiOrgCode;
    }

    public void setFaiOrgCode ( String faiOrgCode ) {
        this.faiOrgCode = faiOrgCode;
    }

    public String getFaiPartType () {
        return faiPartType;
    }

    public void setFaiPartType ( String faiPartType ) {
        this.faiPartType = faiPartType;
    }

    public String getFaiPoNumber () {
        return faiPoNumber;
    }

    public void setFaiPoNumber ( String faiPoNumber ) {
        this.faiPoNumber = faiPoNumber;
    }

    public String getFaiReason () {
        return faiReason;
    }

    public void setFaiReason ( String faiReason ) {
        this.faiReason = faiReason;
    }

    public String getFaiSerialNum () {
        return faiSerialNum;
    }

    public void setFaiSerialNum ( String faiSerialNum ) {
        this.faiSerialNum = faiSerialNum;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getAdditionalChanges() {
        return additionalChanges;
    }

    public void setAdditionalChanges(String additionalChanges) {
        this.additionalChanges = additionalChanges;
    }

    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n ipsn : ")
                .append(this.ipsn)
                .append("/n isCompleting : ")
                .append(this.isCompleting())
                .append("/n isSaving : ")
                .append(this.isSaving())
                .append("/n isCriteriaRowSaving : ")
                .append(this.isCriteriaRowSaving())
                .append("/n inspStatus : ")
                .append(this.inspStatus)
                .append("/n qtyAccepted : ")
                .append(this.qtyAccepted)
                .append("/n qtyRejected : ")
                .append(this.qtyRejected)
                .append("/n qtyMrb : ")
                .append(this.qtyMrb)
                .append("/n whoModified : ")
                .append(this.whoModified)
                .append("/n dateModified : ")
                .append(this.dateModified)
                .append("/n hostOrderNumber : ")
                .append(this.hostOrderNumber)
                .append("/n ipCrit size : ")
                .append(this.ipCrit == null ? "null": this.ipCrit.size())
                .append("/n serialNumbers size : ")
                .append(this.serialNumbers == null? "null" :this.serialNumbers.size())
                .append("/n inspBy : ")
                .append(this.inspBy);

            return strBu.toString();
    }

    public String getWoCloseVerificationMsg() {
        return woCloseVerificationMsg;
    }

    public void setWoCloseVerificationMsg(String woCloseVerificationMsg) {
        this.woCloseVerificationMsg = woCloseVerificationMsg;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Save Inspection Row request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public boolean isCompleting() {
        return isCompleting;
    }

    public void setCompleting(boolean completing) {
        isCompleting = completing;
    }

    public boolean isSaving() {
        return isSaving;
    }

    public void setSaving(boolean saving) {
        isSaving = saving;
    }

    public boolean isCriteriaRowSaving() {
        return isCriteriaRowSaving;
    }

    public void setCriteriaRowSaving(boolean criteriaRowSaving) {
        isCriteriaRowSaving = criteriaRowSaving;
    }

    public boolean isUpdatingOperation() {
        return isUpdatingOperation;
    }

    public void setUpdatingOperation(boolean updatingOperation) {
        isUpdatingOperation = updatingOperation;
    }

    public List<String> getCriterionFailedCritList() {
        return criterionFailedCritList;
    }

    public void setCriterionFailedCritList(List<String> criterionFailedCritList) {
        this.criterionFailedCritList = criterionFailedCritList;
    }

    public List<String> getFailedCritList() {
        return failedCritList;
    }

    public void setFailedCritList(List<String> failedCritList) {
        this.failedCritList = failedCritList;
    }

    public List<String> getPassedCritList() {
        return passedCritList;
    }

    public void setPassedCritList(List<String> passedCritList) {
        this.passedCritList = passedCritList;
    }

    public boolean isIpCompletingFromLinkedNcClosing() {
        return ipCompletingFromLinkedNcClosing;
    }

    public void setIpCompletingFromLinkedNcClosing(boolean ipCompletingFromLinkedNcClosing) {
        this.ipCompletingFromLinkedNcClosing = ipCompletingFromLinkedNcClosing;
    }

    public boolean isOperationStepComplete() {
        return operationStepComplete;
    }

    public void setOperationStepComplete(boolean operationStepComplete) {
        this.operationStepComplete = operationStepComplete;
    }

    public boolean isFromSFE() {
        return fromSFE;
    }

    public void setFromSFE(boolean fromSFE) {
        this.fromSFE = fromSFE;
    }

    public boolean isAllOpStepsCompleted() {
        return allOpStepsCompleted;
    }

    public void setAllOpStepsCompleted(boolean allOpStepsCompleted) {
        this.allOpStepsCompleted = allOpStepsCompleted;
    }

    public String getEditClosedComment() {
        return editClosedComment;
    }

    public void setEditClosedComment(String editClosedComment) {
        this.editClosedComment = editClosedComment;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    // Issue 2407204: Optimistic Locking Version Control
    private Long version;

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }
}
