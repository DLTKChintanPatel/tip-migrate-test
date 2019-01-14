// LINT_TAG 33504B3718AAD6E1C5E5BE99A50EFAC1AAA7F4FD33E02C4B7983D1E8E5A5B7C6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChManufacturerSite;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ManufacturerSiteUpdateResponseDTO extends BaseDTO {

    private ChManufacturerSite manufacturerSite;

    public ChManufacturerSite getManufacturerSite() {
        return manufacturerSite;
    }

    public void setManufacturerSite(ChManufacturerSite manufacturerSite) {
        this.manufacturerSite = manufacturerSite;
    }
}
