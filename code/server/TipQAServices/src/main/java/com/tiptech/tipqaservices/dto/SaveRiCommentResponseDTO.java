package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SaveRiCommentResponseDTO extends BaseDTO {
    private Long auditCommentsMtsn;

    public Long getAuditCommentsMtsn() {
        return auditCommentsMtsn;
    }

    public void setAuditCommentsMtsn(Long auditCommentsMtsn) {
        this.auditCommentsMtsn = auditCommentsMtsn;
    }
}
