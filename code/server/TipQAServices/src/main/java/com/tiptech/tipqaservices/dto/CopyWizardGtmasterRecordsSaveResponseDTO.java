// LINT_TAG 2F0F1E984778680459F375D538EFDB2944A9006E54C86E0E4F78DDC63E14A209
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
