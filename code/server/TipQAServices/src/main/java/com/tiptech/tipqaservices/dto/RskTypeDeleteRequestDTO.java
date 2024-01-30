// LINT_TAG 79AD6F204CD6E2D959937113513C85B123E38FD80C36D42EFB925EC2E9A263DF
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
