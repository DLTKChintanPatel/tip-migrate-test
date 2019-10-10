// LINT_TAG ED2E66E01770A7091D0BB7FED7D516486D9DBC0E0C8E79FCB1340AB54B25607C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeCaTypeDTO;

public class ChTypeToCaTypeSaveUpdateResponseDTO extends BaseDTO {
    private ChTypeCaTypeRel chTypeCaTypeRel;
    private ChTypeCaTypeDTO chTypeCaTypeRelWithDesc;

    public ChTypeCaTypeRel getChTypeCaTypeRel() {
        return chTypeCaTypeRel;
    }

    public void setChTypeCaTypeRel(ChTypeCaTypeRel chTypeCaTypeRel) {
        this.chTypeCaTypeRel = chTypeCaTypeRel;
    }

    public ChTypeCaTypeDTO getChTypeCaTypeRelWithDesc() {
        return chTypeCaTypeRelWithDesc;
    }

    public void setChTypeCaTypeRelWithDesc(ChTypeCaTypeDTO chTypeCaTypeRelWithDesc) {
        this.chTypeCaTypeRelWithDesc = chTypeCaTypeRelWithDesc;
    }
    
    
}
