// LINT_TAG 5AFC992717DC6F256AE7AEEA65EF6840C3DAAACA62466949D850DFC883CAFA35
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeTypeDeleteRequestDTO extends BaseRequestDTO {
    private String type;
    private Long typeRev;
    private boolean override;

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

    public boolean isOverride() {
        return override;
    }

    public void setOverride(boolean override) {
        this.override = override;
    }
}
