// LINT_TAG 752485033B0EC118BE59860D95DCA6EED36D19CB79BADC8A9FDC0EF1389DF40
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ChTypeSaveUpdateResponseDTO extends BaseDTO {
    private ChType chType;

    public ChType getChType() {
        return chType;
    }

    public void setChType(ChType chType) {
        this.chType = chType;
    }
}
