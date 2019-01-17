// LINT_TAG AEB1A2AD037700ED91666BC464213EB4D93DA59C2C723E6DEFAA1209AC628C79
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
