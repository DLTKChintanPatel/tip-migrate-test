// LINT_TAG ED2E66E01770A7091D0BB7FED7D516486D9DBC0E0C8E79FCB1340AB54B25607C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ChTypeToCaTypeSaveUpdateResponseDTO extends BaseDTO {
    private ChTypeCaTypeRel chTypeCaTypeRel;

    public ChTypeCaTypeRel getChTypeCaTypeRel() {
        return chTypeCaTypeRel;
    }

    public void setChTypeCaTypeRel(ChTypeCaTypeRel chTypeCaTypeRel) {
        this.chTypeCaTypeRel = chTypeCaTypeRel;
    }
}
