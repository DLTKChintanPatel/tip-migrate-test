// LINT_TAG AAEE440E68BDCA3E5D85A21AD39991FC1529B72DE8310193446D004B7B949396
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
