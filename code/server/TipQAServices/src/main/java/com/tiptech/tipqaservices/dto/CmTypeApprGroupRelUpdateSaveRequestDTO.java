// LINT_TAG E6560F0905DF550183638B0700BC3C0606BC23424FFFD738A793E546789FFDD9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private CmTypeApprGroupRelDTO cmTypeApprGroupRelRecord;

    public CmTypeApprGroupRelDTO getCmTypeApprGroupRelRecord() {
        return cmTypeApprGroupRelRecord;
    }

    public void setCmTypeApprGroupRelRecord(CmTypeApprGroupRelDTO cmTypeApprGroupRelRecord) {
        this.cmTypeApprGroupRelRecord = cmTypeApprGroupRelRecord;
    }
}
