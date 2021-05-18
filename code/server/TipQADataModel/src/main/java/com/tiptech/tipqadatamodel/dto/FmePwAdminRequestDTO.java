// LINT_TAG B86BD83EB4E90A991CB5EFB79DFD53DAB50743EED5DE20A35FA540B3B2F7FA9D
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmePwadmin;

public class FmePwAdminRequestDTO extends BaseRequestDTO {
    private FmePwadmin fmePwadmin;

    public FmePwadmin getFmePwadmin() {
        return fmePwadmin;
    }

    public void setFmePwadmin(FmePwadmin fmePwadmin) {
        this.fmePwadmin = fmePwadmin;
    }
}
