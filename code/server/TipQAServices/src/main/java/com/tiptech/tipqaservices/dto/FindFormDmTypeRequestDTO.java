// LINT_TAG FA1968F1B487709D944E5F36ED09F04D12FCBDA6461F73F01FE2863284F156B2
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
