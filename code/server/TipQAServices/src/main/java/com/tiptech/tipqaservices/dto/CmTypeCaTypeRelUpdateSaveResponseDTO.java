// LINT_TAG D85DCC5B4B37DA5730C2020E00E08996831C803771558089CE6E26680F92046B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmTypeCaTypeRelUpdateSaveResponseDTO extends BaseDTO {
    private CmTypeCaTypeRel cmTypeCaTypeRelRecord;

    public CmTypeCaTypeRel getCmTypeCaTypeRelRecord() {
        return cmTypeCaTypeRelRecord;
    }

    public void setCmTypeCaTypeRelRecord(CmTypeCaTypeRel cmTypeCaTypeRelRecord) {
        this.cmTypeCaTypeRelRecord = cmTypeCaTypeRelRecord;
    }
}
