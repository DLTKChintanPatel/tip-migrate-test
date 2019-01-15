// LINT_TAG 4EBEBDA60103196BD871DBBEA5F1B11BCA59AE8347BDE6ADFB96F94D93B23723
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
