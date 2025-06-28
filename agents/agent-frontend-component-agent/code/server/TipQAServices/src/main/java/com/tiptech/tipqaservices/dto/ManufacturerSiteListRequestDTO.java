// LINT_TAG 6182FD936F7CE254431B866AA211108E2FCB7C4C192B659DB0F2052CEAA89212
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
