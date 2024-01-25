// LINT_TAG 24016DC3FF543B82B2584759DA8B7F230B5ABC95D1FF4112F6C94177451B8BBE
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqaservices.dto.RISetupRequestDTO;

public class RiParameterMigrationDTO extends BaseUiLayoutMigrationDTO {
    private RISetupRequestDTO riSetupDTO;

    public RISetupRequestDTO getRiSetupDTO() {
        return riSetupDTO;
    }

    public void setRiSetupDTO(RISetupRequestDTO riSetupDTO) {
        this.riSetupDTO = riSetupDTO;
    }
}
