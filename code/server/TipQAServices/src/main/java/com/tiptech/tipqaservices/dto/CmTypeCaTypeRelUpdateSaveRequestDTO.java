// LINT_TAG 47986AEB559B608366AEB3CD40F7BA5FD04BC56AF5A1FBDC2DABD344CF10A144
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmTypeCaTypeRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private CmTypeCaTypeRel cmTypeCaTypeRelRecord;

    public CmTypeCaTypeRel getCmTypeCaTypeRelRecord() {
        return cmTypeCaTypeRelRecord;
    }

    public void setCmTypeCaTypeRelRecord(CmTypeCaTypeRel cmTypeCaTypeRelRecord) {
        this.cmTypeCaTypeRelRecord = cmTypeCaTypeRelRecord;
    }
}
