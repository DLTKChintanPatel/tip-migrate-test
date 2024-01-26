// LINT_TAG 1BC0284CBF347240BB25CC75988D44BD3FB1C9C0C44F5F6A356AAF9415220467
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;

public class RskTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private RskTypeApprGroupRelDTO rskTypeApprGroupRelRecord;

    public RskTypeApprGroupRelDTO getRskTypeApprGroupRelRecord() {
        return rskTypeApprGroupRelRecord;
    }

    public void setRskTypeApprGroupRelRecord(RskTypeApprGroupRelDTO rskTypeApprGroupRelRecord) {
        this.rskTypeApprGroupRelRecord = rskTypeApprGroupRelRecord;
    }
}
