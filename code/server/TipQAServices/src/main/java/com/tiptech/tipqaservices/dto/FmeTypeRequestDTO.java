// LINT_TAG 140283F50FBA6D6C5BB139A070AC175311C5C9D63E37178B281539A4D6142AB1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeTypeRequestDTO extends BaseRequestDTO {
    private String type;
    private Long typeRev;

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }
}
