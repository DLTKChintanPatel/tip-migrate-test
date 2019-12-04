// LINT_TAG 738977E181F72D53FCE62459D39D97328B1B53B8856C3275631EFE5FDD4046D1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CopyWizardGtmasterRecordsSaveResponseDTO extends BaseDTO{
    List<GtMasterResponseDTO> responseList;

    public List<GtMasterResponseDTO> getResponseMessages() {
        return responseList;
    }

    public void setResponseMessages(List<GtMasterResponseDTO> responseMessages) {
        this.responseList = responseMessages;
    }
}
