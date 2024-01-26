// LINT_TAG B1022F4469A65AD815C25040736882E7E7586B7CD0A3F7558338C3A772BC2A19
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;


public class RskCaTypeRelSaveUpdateResponseDTO extends BaseDTO {
    private RskTypeCaTypeRel rskTypeCaTypeRelRecord;

    public RskTypeCaTypeRel getRskTypeCaTypeRelRecord() {
        return rskTypeCaTypeRelRecord;
    }

    public void setRskTypeCaTypeRelRecord(RskTypeCaTypeRel rskTypeCaTypeRelRecord) {
        this.rskTypeCaTypeRelRecord = rskTypeCaTypeRelRecord;
    }
}
