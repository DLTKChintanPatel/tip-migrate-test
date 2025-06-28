package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class NcDispositionManagerSaveRequestDTO extends BaseDTO {

    private Long ncsn;
    private String ncLetter;
    private Long lineNumber;
    private String ncLine;
    private String businessUnit;
    private String disposition;
    private String taskCode;
    private String actionComplete;
    private String actionCompletedBy;
    private String inspectionComplete;
    private String inspectedBy;
    private Long revision;
    private Long attachmentGrpActionNeeded;
    private Long attachmentGrpActionTaken;
    private String whoModified;
    private Long ncDispManagerPk;
    private String actionNeededText;
    private String actionTakenText;
    private Boolean updateDateActionCompleted;
    private Boolean updateDateInspected;
    private Boolean modifyDateActionCompleted;
    private Boolean modifyDateInspected;
    private Long ncTransactSn;
    private Long ncLetterOrd;
    private Long actionNeededMtsn;
    private Long actionTakenMtsn;
    private String isActionNeededTextRevised;
    private String isActionTakenTextRevised;

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getNcLine() {
        return ncLine;
    }

    public void setNcLine(String ncLine) {
        this.ncLine = ncLine;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }

    public String getActionComplete() {
        return actionComplete;
    }

    public void setActionComplete(String actionComplete) {
        this.actionComplete = actionComplete;
    }

    public String getActionCompletedBy() {
        return actionCompletedBy;
    }

    public void setActionCompletedBy(String actionCompletedBy) {
        this.actionCompletedBy = actionCompletedBy;
    }

    public String getInspectionComplete() {
        return inspectionComplete;
    }

    public void setInspectionComplete(String inspectionComplete) {
        this.inspectionComplete = inspectionComplete;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public Long getAttachmentGrpActionNeeded() {
        return attachmentGrpActionNeeded;
    }

    public void setAttachmentGrpActionNeeded(Long attachmentGrpActionNeeded) {
        this.attachmentGrpActionNeeded = attachmentGrpActionNeeded;
    }

    public Long getAttachmentGrpActionTaken() {
        return attachmentGrpActionTaken;
    }

    public void setAttachmentGrpActionTaken(Long attachmentGrpActionTaken) {
        this.attachmentGrpActionTaken = attachmentGrpActionTaken;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getNcDispManagerPk() {
        return ncDispManagerPk;
    }

    public void setNcDispManagerPk(Long ncDispManagerPk) {
        this.ncDispManagerPk = ncDispManagerPk;
    }

    public String getActionNeededText() {
        return actionNeededText;
    }

    public void setActionNeededText(String actionNeededText) {
        this.actionNeededText = actionNeededText;
    }

    public String getActionTakenText() {
        return actionTakenText;
    }

    public void setActionTakenText(String actionTakenText) {
        this.actionTakenText = actionTakenText;
    }

    public Boolean getUpdateDateActionCompleted() {
        return updateDateActionCompleted;
    }

    public void setUpdateDateActionCompleted(Boolean updateDateActionCompleted) {
        this.updateDateActionCompleted = updateDateActionCompleted;
    }

    public Boolean getUpdateDateInspected() {
        return updateDateInspected;
    }

    public void setUpdateDateInspected(Boolean updateDateInspected) {
        this.updateDateInspected = updateDateInspected;
    }

    public Boolean getModifyDateActionCompleted() {
        return modifyDateActionCompleted;
    }

    public void setModifyDateActionCompleted(Boolean modifyDateActionCompleted) {
        this.modifyDateActionCompleted = modifyDateActionCompleted;
    }

    public Boolean getModifyDateInspected() {
        return modifyDateInspected;
    }

    public void setModifyDateInspected(Boolean modifyDateInspected) {
        this.modifyDateInspected = modifyDateInspected;
    }

    public Long getNcTransactSn() {
        return ncTransactSn;
    }

    public void setNcTransactSn(Long ncTransactSn) {
        this.ncTransactSn = ncTransactSn;
    }

    public Long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public Long getActionNeededMtsn() {
        return actionNeededMtsn;
    }

    public void setActionNeededMtsn(Long actionNeededMtsn) {
        this.actionNeededMtsn = actionNeededMtsn;
    }

    public Long getActionTakenMtsn() {
        return actionTakenMtsn;
    }

    public void setActionTakenMtsn(Long actionTakenMtsn) {
        this.actionTakenMtsn = actionTakenMtsn;
    }

    public String getIsActionNeededTextRevised() {
        return isActionNeededTextRevised;
    }

    public void setIsActionNeededTextRevised(String isActionNeededTextRevised) {
        this.isActionNeededTextRevised = isActionNeededTextRevised;
    }

    public String getIsActionTakenTextRevised() {
        return isActionTakenTextRevised;
    }

    public void setIsActionTakenTextRevised(String isActionTakenTextRevised) {
        this.isActionTakenTextRevised = isActionTakenTextRevised;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
