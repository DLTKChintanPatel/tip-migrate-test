// LINT_TAG CC5AA8728359F935975CE788E5D5E8BCA0C9B32FA315FE3488F2A26C7361FF55
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskTypeDeleteRequestDTO extends BaseRequestDTO {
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
