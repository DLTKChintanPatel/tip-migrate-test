package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SnSetupResponseDTO extends BaseDTO {

    private SnSetup snSetup;

    public SnSetupResponseDTO() {}


    public SnSetup getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetup snSetup) {
        this.snSetup = snSetup;
    }
}
