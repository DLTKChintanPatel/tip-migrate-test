// LINT_TAG 614E094C2A79A85A2891ED31BFDCA20ED69307B1903F074EE7210A1E28C89A1A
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
