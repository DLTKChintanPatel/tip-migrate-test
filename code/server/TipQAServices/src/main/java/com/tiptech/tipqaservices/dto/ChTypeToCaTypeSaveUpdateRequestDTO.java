// LINT_TAG EEEA03943A6DF4455B5FD70EF2B5DE8BA5260D48ED884A48E54BCF1F6B428BAB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToCaTypeSaveUpdateRequestDTO extends BaseRequestDTO {
    private ChTypeCaTypeRel chTypeCaTypeRel;

    public ChTypeCaTypeRel getChTypeCaTypeRel() {
        return chTypeCaTypeRel;
    }

    public void setChTypeCaTypeRel(ChTypeCaTypeRel chTypeCaTypeRel) {
        this.chTypeCaTypeRel = chTypeCaTypeRel;
    }
}
