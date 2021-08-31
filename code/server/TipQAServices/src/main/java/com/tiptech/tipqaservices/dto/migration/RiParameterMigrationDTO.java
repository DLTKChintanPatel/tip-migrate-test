// LINT_TAG 50FEA1C846AF06AA7553D994C7C33C0A9AB36D55E8D373A85B1C0666055A04DC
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
