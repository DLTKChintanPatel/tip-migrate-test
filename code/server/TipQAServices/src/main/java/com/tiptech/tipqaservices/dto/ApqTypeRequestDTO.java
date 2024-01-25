// LINT_TAG A9D720FD74B255318933931CE98E1931EDB660CCC022361F6ACA178FDDA8BCBC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqTypeRequestDTO extends BaseRequestDTO {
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
