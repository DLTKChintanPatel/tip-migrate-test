// LINT_TAG E07F951AE4A0AD690F4E650AA13FB2963E78B0E9B59A07868390D888CDC10C9A
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToApqType;

public class SecGrpToApqTypeRelDTO extends GSecToApqType {
    private String apqTypeDesc;

    public String getApqTypeDesc() {
        return apqTypeDesc;
    }

    public void setApqTypeDesc(String apqTypeDesc) {
        this.apqTypeDesc = apqTypeDesc;
    }
}
