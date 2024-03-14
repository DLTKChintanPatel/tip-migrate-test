package com.tiptech.tipqadatamodel.dto;

public class SaveAmTypeToPfCodeRelRequestDTO extends BaseRequestDTO {
    private AmTypeToPfCodeRelDTO amTypeToPfCodeRelDTO;
    private String auditType;
    private boolean deleting;

    public AmTypeToPfCodeRelDTO getAmTypeToPfCodeRelDTO() {
        return amTypeToPfCodeRelDTO;
    }

    public void setAmTypeToPfCodeRelDTO(AmTypeToPfCodeRelDTO amTypeToPfCodeRelDTO) {
        this.amTypeToPfCodeRelDTO = amTypeToPfCodeRelDTO;
    }

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public boolean isDeleting() {
        return deleting;
    }

    public void setDeleting(boolean deleting) {
        this.deleting = deleting;
    }
}
