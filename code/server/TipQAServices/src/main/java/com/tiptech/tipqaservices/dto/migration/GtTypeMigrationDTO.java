package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GtType;

public class GtTypeMigrationDTO extends BaseUiLayoutMigrationDTO{
    private GtType gtType;
    private String commentsMtsnText;
    private String certReportMtsnText;

    public GtType getGtType() {
        return gtType;
    }

    public void setGtType(GtType gtType) {
        this.gtType = gtType;
    }

    public String getCommentsMtsnText() {
        return commentsMtsnText;
    }

    public void setCommentsMtsnText(String commentsMtsnText) {
        this.commentsMtsnText = commentsMtsnText;
    }

    public String getCertReportMtsnText() {
        return certReportMtsnText;
    }

    public void setCertReportMtsnText(String certReportMtsnText) {
        this.certReportMtsnText = certReportMtsnText;
    }
}
