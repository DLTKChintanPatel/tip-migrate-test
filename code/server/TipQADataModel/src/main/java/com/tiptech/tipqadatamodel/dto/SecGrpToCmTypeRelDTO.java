// LINT_TAG 7C52DC8A54EE78FA21B18A2E2B12BD134317ED3E48F2EA4138B6730873FA189E
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToCmType;

public class SecGrpToCmTypeRelDTO extends GSecToCmType {

    private String cmTypeDesc;

    public String getCmTypeDesc() {
        return cmTypeDesc;
    }

    public void setCmTypeDesc(String cmTypeDesc) {
        this.cmTypeDesc = cmTypeDesc;
    }
}
