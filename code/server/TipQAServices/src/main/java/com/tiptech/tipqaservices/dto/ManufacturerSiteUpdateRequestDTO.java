// LINT_TAG 59C53560B8353464F1AF043EA215D9C8AD627969BEC0A603BC785258373478EF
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
