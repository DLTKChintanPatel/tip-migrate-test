// LINT_TAG A5D6D7207DE81DE61CD6E940B19ED2B03C058275308A0FD590E581533929092C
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
