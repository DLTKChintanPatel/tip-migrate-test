// LINT_TAG B1022F4469A65AD815C25040736882E7E7586B7CD0A3F7558338C3A772BC2A19
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;

public class FmeCaTypeRelSaveUpdateResponseDTO extends BaseDTO {
    private FmeTypeCaTypeRel fmeTypeCaTypeRelRecord;

    public FmeTypeCaTypeRel getFmeTypeCaTypeRelRecord() {
        return fmeTypeCaTypeRelRecord;
    }

    public void setFmeTypeCaTypeRelRecord(FmeTypeCaTypeRel fmeTypeCaTypeRelRecord) {
        this.fmeTypeCaTypeRelRecord = fmeTypeCaTypeRelRecord;
    }
}
