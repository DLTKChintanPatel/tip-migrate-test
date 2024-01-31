// LINT_TAG 3B5211D0459C3DAEAA4DCFB6B9BCFC08786571D7C938E3D7DED433B2C5C508EB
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
