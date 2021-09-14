// LINT_TAG 18E83A82271648F2417A2A672C63764CF5110B7946DEA1E0FA000DB8240CDFF4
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
