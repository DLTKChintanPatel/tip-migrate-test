//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SnDefectPopupDTO;
import java.math.BigDecimal;
import java.util.List;

public class TestInspectSaveRequestDTO extends TestInspectValidationRequestDTO{

    private String loginId;
    private Long ncsn;
    private String workCenter;
    private List<SpecInstructionsDTO> specialInstructions;
    private OperationCustomPopupDTO operationCustomPopupDTO;
    private SnDefectPopupDTO snDefectPopupDTO;
    private List<String> toolNum;
    private BigDecimal inspectionQty;
    private long attachmentGrp;
    private boolean isAttachmentRevised;
    private String resultsMemo;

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

    public OperationCustomPopupDTO getOperationCustomPopupDTO() {
        return operationCustomPopupDTO;
    }

    public void setOperationCustomPopupDTO(OperationCustomPopupDTO operationCustomPopupDTO) {
        this.operationCustomPopupDTO = operationCustomPopupDTO;
    }

    public SnDefectPopupDTO getSnDefectPopupDTO() {
        return snDefectPopupDTO;
    }

    public void setSnDefectPopupDTO(SnDefectPopupDTO snDefectPopupDTO) {
        this.snDefectPopupDTO = snDefectPopupDTO;
    }

    public List<String> getToolNum() {
        return toolNum;
    }

    public void setToolNum(List<String> toolNum) {
        this.toolNum = toolNum;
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
}
