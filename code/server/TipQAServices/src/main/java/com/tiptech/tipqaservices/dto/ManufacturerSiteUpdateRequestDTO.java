// LINT_TAG A0D6374639A97D29E2631E4C7E67217739BF93FD71807B981483A7E3E49224BE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChManufacturerSite;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ManufacturerSiteUpdateRequestDTO extends BaseRequestDTO {

    private ChManufacturerSite manufacturerSite;
    private boolean isNew;

    public ChManufacturerSite getManufacturerSite() {
        return manufacturerSite;
    }

    public void setManufacturerSite(ChManufacturerSite manufacturerSite) {
        this.manufacturerSite = manufacturerSite;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
