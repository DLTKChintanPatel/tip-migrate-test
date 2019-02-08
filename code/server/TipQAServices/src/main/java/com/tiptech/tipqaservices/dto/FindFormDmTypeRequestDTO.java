// LINT_TAG AC4628F1D313DEB62E49FEB87D20EBB35C7CEC5429290C1756116E4DD6B67AE1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FindFormDmTypeRequestDTO extends BaseRequestDTO {

    private String dmTypeCode;
    private String typeDesc;

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

}
