// LINT_TAG 194C9A458E788AB53F36781C8CE7830BB2CEB6BD705D69A60725DB80B1D170A1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class IpBlankCritRequestDTO extends BaseRequestDTO {
    private InspectionSaveCritDTO inspectionSaveCritDTO;
    private String blankCritDesc;
    private String blankInstText;
    private boolean blankInstChanged;
    private long instAttachmentGrp;

    public InspectionSaveCritDTO getInspectionSaveCritDTO() {
        return inspectionSaveCritDTO;
    }

    public void setInspectionSaveCritDTO(InspectionSaveCritDTO inspectionSaveCritDTO) {
        this.inspectionSaveCritDTO = inspectionSaveCritDTO;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public String getBlankInstText() {
        return blankInstText;
    }

    public void setBlankInstText(String blankInstText) {
        this.blankInstText = blankInstText;
    }

    public boolean isBlankInstChanged() {
        return blankInstChanged;
    }

    public void setBlankInstChanged(boolean blankInstChanged) {
        this.blankInstChanged = blankInstChanged;
    }

    public long getInstAttachmentGrp() {
        return instAttachmentGrp;
    }

    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
    }
}
