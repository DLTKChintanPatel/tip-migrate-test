// LINT_TAG D40C0D1BA0A5F97A64EDA75CD1A8DD9014A7065155901B1216C49CA4CDDC3E88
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
