// LINT_TAG C3FC3BBEDFBA3B343D121A8E197F60EC64D7D2048935E5B4645BA014EC98DAAB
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
