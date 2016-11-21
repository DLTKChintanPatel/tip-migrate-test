package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.StandardRemarkDTO;
import java.util.List;

public class TestInspectCreateSetupResponseDTO extends BaseDTO {
private SnSetup snSetup;
private GOperation operation;
private GOperationCustomPopup operationCustomPopup;
private GWorkOrders gWorkOrders;
private String itemMasterPartRev;
private List<GDefectCodes> defectCodeList;
private List<StandardRemarkDTO> standardRemarksList;
private List<SpecInstructionsDTO> specialInstructions;
private String specialInstructionText;
private Long attachmentGrp;
private Long attachmentGrpViewable;
private byte[] attachment;
private String snSpecialInstructionText;

    /**
     * @return the snSetup
     */
    public SnSetup getSnSetup() {
        return snSetup;
    }

    /**
     * @param snSetup the snSetup to set
     */
    public void setSnSetup(SnSetup snSetup) {
        this.snSetup = snSetup;
    }

    /**
     * @return the operation
     */
    public GOperation getOperation() {
        return operation;
    }

    /**
     * @param operation the operation to set
     */
    public void setOperation(GOperation operation) {
        this.operation = operation;
    }

    /**
     * @return the gWorkOrders
     */
    public GWorkOrders getgWorkOrders() {
        return gWorkOrders;
    }

    /**
     * @param gWorkOrders the gWorkOrders to set
     */
    public void setgWorkOrders(GWorkOrders gWorkOrders) {
        this.gWorkOrders = gWorkOrders;
    }

    
    /**
     * @return the operationCustomPopup
     */
    public GOperationCustomPopup getOperationCustomPopup() {
        return operationCustomPopup;
    }

    /**
     * @param operationCustomPopup the operationCustomPopup to set
     */
    public void setOperationCustomPopup(GOperationCustomPopup operationCustomPopup) {
        this.operationCustomPopup = operationCustomPopup;
    }

    
    
    /**
     * @return the itemMasterPartRev
     */
    public String getItemMasterPartRev() {
        return itemMasterPartRev;
    }

    /**
     * @param itemMasterPartRev the itemMasterPartRev to set
     */
    public void setItemMasterPartRev(String itemMasterPartRev) {
        this.itemMasterPartRev = itemMasterPartRev;
    }

    /**
     * @return the defectCodeList
     */
    public List<GDefectCodes> getDefectCodeList() {
        return defectCodeList;
    }

    /**
     * @param defectCodeList the defectCodeList to set
     */
    public void setDefectCodeList(List<GDefectCodes> defectCodeList) {
        this.defectCodeList = defectCodeList;
    }

    /**
     * @return the standardRemarksList
     */
    public List<StandardRemarkDTO> getStandardRemarksList() {
        return standardRemarksList;
    }

    /**
     * @param standardRemarksList the standardRemarksList to set
     */
    public void setStandardRemarksList(List<StandardRemarkDTO> standardRemarksList) {
        this.standardRemarksList = standardRemarksList;
    }

    /**
     * @return the specialInstructions
     */
    public List<SpecInstructionsDTO> getSpecialInstructions() {
        return specialInstructionText;
    }

    /**
     * @param specialInstructions the specialInstructions to set
     */
    public void setSpecialInstructions(List<SpecInstructionsDTO> specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    /**
     * @return the specialInstructionText
     */
    public String getSpecialInstructionText() {
        return specialInstructionText;
    }

    /**
     * @param specialInstructionText the specialInstructionText to set
     */
    public void setSpecialInstructionText(String specialInstructionText) {
        this.specialInstructionText = specialInstructionText;
    }

    /**
     * @return the attachmentGrp
     */
    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    /**
     * @param attachmentGrp the attachmentGrp to set
     */
    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    /**
     * @return the attachmentGrpViewable
     */
    public Long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    /**
     * @param attachmentGrpViewable the attachmentGrpViewable to set
     */
    public void setAttachmentGrpViewable(Long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    /**
     * @return the attachment
     */
    public byte[] getAttachment() {
        return attachment;
    }

    /**
     * @param attachment the attachment to set
     */
    public void setAttachment(byte[] attachment) {
        this.attachment = attachment;
    }

    /**
     * @return the snSpecialInstructionText
     */
    public String getSnSpecialInstructionText() {
        return snSpecialInstructionText;
    }

    /**
     * @param snSpecialInstructionText the snSpecialInstructionText to set
     */
    public void setSnSpecialInstructionText(String snSpecialInstructionText) {
        this.snSpecialInstructionText = snSpecialInstructionText;
    }
}
