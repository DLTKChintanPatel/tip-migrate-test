package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SaveRiCommentRequestDTO extends BaseRequestDTO {
    private long risn;
    private String auditCommentsText;
    private Long auditCommentsMtsn;
    private String businessUnit;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getAuditCommentsText() {
        return auditCommentsText;
    }

    public void setAuditCommentsText(String auditCommentsText) {
        this.auditCommentsText = auditCommentsText;
    }

    public Long getAuditCommentsMtsn() {
        return auditCommentsMtsn;
    }

    public void setAuditCommentsMtsn(Long auditCommentsMtsn) {
        this.auditCommentsMtsn = auditCommentsMtsn;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
