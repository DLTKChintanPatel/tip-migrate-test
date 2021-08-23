// LINT_TAG 2EF7B0AEC5F7F28C3F4AA76A8F1ED5A6DB1B525BD50181B05151054FE9CF119D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    private CmType cmType;
    private boolean newRecord;
    private Boolean useHistory;

    public CmType getCmType() {
        return cmType;
    }

    public void setCmType(CmType cmType) {
        this.cmType = cmType;
    }

    public boolean isNewRecord() {
        return newRecord;
    }

    public void setNewRecord(boolean newRecord) {
        this.newRecord = newRecord;
    }

    public Boolean getUseHistory() {
        return useHistory;
    }

    public void setUseHistory(Boolean useHistory) {
        this.useHistory = useHistory;
    }
}
