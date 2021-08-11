// LINT_TAG 8308013B6A0A6EDBA92B2FC49FD13CB47658AF02CA89BD169BC5AA5F076FC4E5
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
