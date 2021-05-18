// LINT_TAG 5F4CCB777FD2F03BDBD496BFDF9FA797F230944839B10F2E6C368C24BD6A0E92
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToFmeType;

public class SecGrpToFmeTypeRelDTO extends GSecToFmeType {
    private String fmeTypeDesc;

    public String getFmeTypeDesc() {
        return fmeTypeDesc;
    }

    public void setFmeTypeDesc(String fmeTypeDesc) {
        this.fmeTypeDesc = fmeTypeDesc;
    }
}
