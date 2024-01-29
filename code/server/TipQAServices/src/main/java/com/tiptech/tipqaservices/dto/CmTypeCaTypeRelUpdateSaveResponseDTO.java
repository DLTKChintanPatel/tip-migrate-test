// LINT_TAG 305ECAD822AFC3947FA249F72F56B39B126F5D04315D1FEA3EBBD28ADE0172E7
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
