package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaAppr;

import java.util.List;

public class CaApprReportDTO extends CaAppr {
    private List<String> caApprovalAttachments;
    private String caApprovalText;

    public CaApprReportDTO() {
        super();
    }

    public List<String> getCaApprovalAttachments() {
        return caApprovalAttachments;
    }

    public void setCaApprovalAttachments(List<String> caApprovalAttachments) {
        this.caApprovalAttachments = caApprovalAttachments;
    }

    public String getCaApprovalText() {
        return caApprovalText;
    }

    public void setCaApprovalText(String caApprovalText) {
        this.caApprovalText = caApprovalText;
    }
}
