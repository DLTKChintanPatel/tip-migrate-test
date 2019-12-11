// LINT_TAG 966F41350506D15D5BCA7335EDC0E3D852A6FEF1DA04D4679ACAC0F4AEBAAA21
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
