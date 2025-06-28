// LINT_TAG 23E4714BFD7AD73E4D9A4B8CD0AB7CA507BE897C103A5C9E37A7233FA08B05D5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;

import java.util.List;

public class RskTypeApprGroupRelListResponseDTO extends BaseDTO {
    private List<RskTypeApprGroupRelDTO> rskTypeApprGroupRelList;

    public List<RskTypeApprGroupRelDTO> getRskTypeApprGroupRelList() {
        return rskTypeApprGroupRelList;
    }

    public void setRskTypeApprGroupRelList(List<RskTypeApprGroupRelDTO> rskTypeApprGroupRelList) {
        this.rskTypeApprGroupRelList = rskTypeApprGroupRelList;
    }
}
