// LINT_TAG 68E125F4BB448FC8DE0F40BA7832596FB194F637B2A7632B3A4000DCAF427BF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.StandardRemarkDTO;
import java.util.ArrayList;
import java.util.List;

public class TestInspectCreateSetupResponseDTO extends BaseDTO {

    private SnSetupDTO snSetup;
    private GOperation operation;
    private OperationCustomPopup operationCustomPopup;
    private GWorkOrders gWorkOrders;
    private String itemMasterPartRev;
    private String traceBySerialNumber;
    private List<GDefectCodes> defectCodeList;
    private List<StandardRemarkDTO> standardRemarksList;
    private List<SpecInstructionsDTO> specialInstructions;
    private String specialInstructionText;
    private Long attachmentGrp;
    private Long attachmentGrpViewable;
    private byte[] attachment;
    private String snSpecialInstructionText;
    private String snSpecialInstructionHtmlText;
    private List<GSkillsToEmp> skillsToEmpList;
    private long resultAttachmentGrp;

    public TestInspectCreateSetupResponseDTO() {
        defectCodeList = new ArrayList<>();
        standardRemarksList = new ArrayList<>();
        specialInstructions = new ArrayList<>();
        skillsToEmpList = new ArrayList<>();
    }

    public SnSetupDTO getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetupDTO snSetup) {
        this.snSetup = snSetup;
    }

    public GOperation getOperation() {
        return operation;
    }

    public void setOperation(GOperation operation) {
        this.operation = operation;
    }

    public OperationCustomPopup getOperationCustomPopup() {
        return operationCustomPopup;
    }

    public void setOperationCustomPopup(OperationCustomPopup operationCustomPopup) {
        this.operationCustomPopup = operationCustomPopup;
    }

    public GWorkOrders getgWorkOrders() {
        return gWorkOrders;
    }

    public void setgWorkOrders(GWorkOrders gWorkOrders) {
        this.gWorkOrders = gWorkOrders;
    }

    public String getItemMasterPartRev() {
        return itemMasterPartRev;
    }

    public void setItemMasterPartRev(String itemMasterPartRev) {
        this.itemMasterPartRev = itemMasterPartRev;
    }

    public List<GDefectCodes> getDefectCodeList() {
        return defectCodeList;
    }

    public void setDefectCodeList(List<GDefectCodes> defectCodeList) {
        this.defectCodeList = defectCodeList;
    }

    public List<StandardRemarkDTO> getStandardRemarksList() {
        return standardRemarksList;
    }

    public void setStandardRemarksList(List<StandardRemarkDTO> standardRemarksList) {
        this.standardRemarksList = standardRemarksList;
    }

    public List<SpecInstructionsDTO> getSpecialInstructions() {
        return specialInstructions;
    }

    public void setSpecialInstructions(List<SpecInstructionsDTO> specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    public String getSpecialInstructionText() {
        return specialInstructionText;
    }

    public void setSpecialInstructionText(String specialInstructionText) {
        this.specialInstructionText = specialInstructionText;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(Long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public byte[] getAttachment() {
        return attachment;
    }

    public void setAttachment(byte[] attachment) {
        this.attachment = attachment;
    }

    public String getSnSpecialInstructionText() {
        return snSpecialInstructionText;
    }

    public void setSnSpecialInstructionText(String snSpecialInstructionText) {
        this.snSpecialInstructionText = snSpecialInstructionText;
    }

    public List<GSkillsToEmp> getSkillsToEmpList() {
        return skillsToEmpList;
    }

    public void setSkillsToEmpList(List<GSkillsToEmp> skillsToEmpList) {
        this.skillsToEmpList = skillsToEmpList;
    }

    public String getSnSpecialInstructionHtmlText() {
        return snSpecialInstructionHtmlText;
    }

    public void setSnSpecialInstructionHtmlText(String snSpecialInstructionHtmlText) {
        this.snSpecialInstructionHtmlText = snSpecialInstructionHtmlText;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public long getResultAttachmentGrp() {
        return resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }
}
