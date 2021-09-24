// LINT_TAG 40C052E4E9452361D7FE596D4122D8DFAC0DB5FA4A446F9DEF2EEABC5942D35E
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
