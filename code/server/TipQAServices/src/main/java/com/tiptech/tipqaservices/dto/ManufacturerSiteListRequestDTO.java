// LINT_TAG BB148DCEBDA60CD75E541EB1E2C283EB195DAA857AADD96175B124C869D7F5CB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ManufacturerSiteListRequestDTO extends BaseRequestDTO {

    private String manufactureSite;
    private String manufactureSiteDesc;

    public String getManufactureSite() {
        return manufactureSite;
    }

    public void setManufactureSite(String manufactureSite) {
        this.manufactureSite = manufactureSite;
    }

    public String getManufactureSiteDesc() {
        return manufactureSiteDesc;
    }

    public void setManufactureSiteDesc(String manufactureSiteDesc) {
        this.manufactureSiteDesc = manufactureSiteDesc;
    }

}
