// LINT_TAG E715B6BFFA04E2E9EDFA58293F4F97CE4091A1AF1C360656F5662CD5E5EFD5A2
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmSetup;

public class TmParametersResponseDTO extends BaseDTO {
    private TmSetup setup;

    public TmSetup getSetup() {
        return setup;
    }

    public void setSetup(TmSetup setup) {
        this.setup = setup;
    }
}
