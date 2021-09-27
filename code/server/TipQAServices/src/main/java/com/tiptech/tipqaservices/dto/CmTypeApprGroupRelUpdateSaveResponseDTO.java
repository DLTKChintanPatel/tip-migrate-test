// LINT_TAG 6FF0C486406A25018FB5DC596A1AC1281845513A17D54E8FE3D2E2C74FDE4DE5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    private CmTypeApprGroupRelDTO cmTypeApprGroupRelRecord;

    public CmTypeApprGroupRelDTO getCmTypeApprGroupRelRecord() {
        return cmTypeApprGroupRelRecord;
    }

    public void setCmTypeApprGroupRelRecord(CmTypeApprGroupRelDTO cmTypeApprGroupRelRecord) {
        this.cmTypeApprGroupRelRecord = cmTypeApprGroupRelRecord;
    }
}
