// LINT_TAG 261A32F411FE51A4A3DFDC26B2C8BBC32ED3EF3CC6E295574243E739700BC150
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SnDefectPopupDTO;
import java.math.BigDecimal;
import java.util.List;

public class TestInspectSaveRequestDTO extends TestInspectValidationRequestDTO {

    private String loginId;
    private Long ncsn;
    private String workCenter;
    private String itemMasterPartRev;
    private List<SpecInstructionsDTO> specialInstructions;
    private SnDefectPopupDTO snDefectPopupDTO;
    private BigDecimal inspectionQty;
    private long attachmentGrp;
    private boolean isAttachmentRevised;
    private String resultsMemo;
    private boolean isFailChain;
    private boolean needsFailChain;
    private Long failureSn;
    private Long failureGrouping;
    private Long failureParent;
    private String snPopupType;
    private Long customPopupRevision;
    private List<CustomElementDataDTO> customElementsData;
    private String operator;
    private boolean fromSFE;

    private String controlMfg;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public List<SpecInstructionsDTO> getSpecialInstructions() {
        return specialInstructions;
    }

    public void setSpecialInstructions(List<SpecInstructionsDTO> specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    public SnDefectPopupDTO getSnDefectPopupDTO() {
        return snDefectPopupDTO;
    }

    public void setSnDefectPopupDTO(SnDefectPopupDTO snDefectPopupDTO) {
        this.snDefectPopupDTO = snDefectPopupDTO;
    }

    public BigDecimal getInspectionQty() {
        return inspectionQty;
    }

    public void setInspectionQty(BigDecimal inspectionQty) {
        this.inspectionQty = inspectionQty;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public boolean isIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(boolean isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public String getResultsMemo() {
        return resultsMemo;
    }

    public void setResultsMemo(String resultsMemo) {
        this.resultsMemo = resultsMemo;
    }

    public boolean isIsFailChain() {
        return isFailChain;
    }

    public void setIsFailChain(boolean isFailChain) {
        this.isFailChain = isFailChain;
    }

    public boolean isNeedsFailChain() {
        return needsFailChain;
    }

    public void setNeedsFailChain(boolean needsFailChain) {
        this.needsFailChain = needsFailChain;
    }

    public Long getFailureSn() {
        return failureSn;
    }

    public void setFailureSn(Long failureSn) {
        this.failureSn = failureSn;
    }

    public Long getFailureGrouping() {
        return failureGrouping;
    }

    public void setFailureGrouping(Long failureGrouping) {
        this.failureGrouping = failureGrouping;
    }

    public Long getFailureParent() {
        return failureParent;
    }

    public void setFailureParent(Long failureParent) {
        this.failureParent = failureParent;
    }

    public String getSnPopupType() {
        return snPopupType;
    }

    public void setSnPopupType(String snPopupType) {
        this.snPopupType = snPopupType;
    }

    public Long getCustomPopupRevision() {
        return customPopupRevision;
    }

    public void setCustomPopupRevision(Long customPopupRevision) {
        this.customPopupRevision = customPopupRevision;
    }

    public String getItemMasterPartRev() {
        return itemMasterPartRev;
    }

    public void setItemMasterPartRev(String itemMasterPartRev) {
        this.itemMasterPartRev = itemMasterPartRev;
    }

    public List<CustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public boolean isFromSFE() {
        return fromSFE;
    }

    public void setFromSFE(boolean fromSFE) {
        this.fromSFE = fromSFE;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Test Inspection Save request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public String getControlMfg() {
        return controlMfg;
    }

    public void setControlMfg(String controlMfg) {
        this.controlMfg = controlMfg;
    }
}
