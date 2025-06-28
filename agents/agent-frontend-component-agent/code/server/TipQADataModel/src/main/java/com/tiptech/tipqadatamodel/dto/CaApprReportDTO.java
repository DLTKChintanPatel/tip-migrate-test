package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaAppr;
import com.tiptech.tipqadatamodel.domain.DomainBase;

import java.util.List;

public class CaApprReportDTO extends DomainBase {
    private List<String> caApprovalAttachments;
    private String caApprovalText;
    private List<CaAppr> approvalRows;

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

    public List<CaAppr> getApprovalRows() {
        return approvalRows;
    }

    public void setApprovalRows(List<CaAppr> approvalRows) {
        this.approvalRows = approvalRows;
    }
}
