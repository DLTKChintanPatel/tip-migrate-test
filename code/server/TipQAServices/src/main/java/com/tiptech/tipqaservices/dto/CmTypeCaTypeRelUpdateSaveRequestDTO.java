// LINT_TAG BD38BB3E8011B59A3504BE7403BA3E78BF8EBB0E682A5C79FCC307F6842E0824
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
