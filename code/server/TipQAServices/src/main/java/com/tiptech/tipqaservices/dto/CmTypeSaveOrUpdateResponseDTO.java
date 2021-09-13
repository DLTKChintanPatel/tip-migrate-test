// LINT_TAG 2A21538D861E5BDD14898C183CE5B76EB2D7AE65846CCD77D2C959BF71CE94D4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmTypeSaveOrUpdateResponseDTO extends BaseDTO {
    private CmType cmType;

    public CmType getCmType() {
        return cmType;
    }

    public void setCmType(CmType cmType) {
        this.cmType = cmType;
    }
}
