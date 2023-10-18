package com.tiptech.tipqadatamodel.domain;

import java.util.List;

public class CaApprReport extends CaAppr {
    private List<String> caApprovalAttachments;
    private String caApprovalText;

    public CaApprReport() {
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
