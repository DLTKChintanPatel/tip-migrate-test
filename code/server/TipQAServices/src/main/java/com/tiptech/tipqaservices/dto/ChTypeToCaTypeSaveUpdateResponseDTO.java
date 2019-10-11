// LINT_TAG 9467A36D91D38E38586D421818CE4456F8D275BAF17D5B2DFB4D5744E1FE322E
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
