// LINT_TAG FEAA49729818594A97470EFAD9F2486C410430AFF59D2757B4E4F8919BAC07B2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCalCriteria;

public class GtCalCritValidateDTO extends GtCalCriteria {
    private String validCrit;

    public String getValidCrit() {
        return validCrit;
    }

    public void setValidCrit(String validCrit) {
        this.validCrit = validCrit;
    }
}
