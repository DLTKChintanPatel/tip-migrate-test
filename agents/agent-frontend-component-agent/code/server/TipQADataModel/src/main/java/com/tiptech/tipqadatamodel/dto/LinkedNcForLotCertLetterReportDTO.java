// LINT_TAG 5FDF5B56FB28FEE1B631372E1A6C240D8F5F053F1FFBE1A173C82EB68396DEF9
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class LinkedNcForLotCertLetterReportDTO extends LinkedNcDTO {
    private String ncSummary;
    private Date ncDateCreat;

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }
}
