// LINT_TAG EA252DCB57886A7B2B7A1C55FF4206EBE6242547283E5A34178844D5E41E4E5C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetTcBomRecordsRequestDTO extends BaseRequestDTO {
    private String partNumber;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
}
