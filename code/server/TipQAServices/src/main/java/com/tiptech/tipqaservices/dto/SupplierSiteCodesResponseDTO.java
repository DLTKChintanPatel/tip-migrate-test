// LINT_TAG 21A307085AE9F96703C4DA98854DF4D5F4E4EC6C2CFC221D38F81F0874BA05AA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SupplierSiteCodesResponseDTO extends BaseDTO{
    GVendor gVendor;
    List<String> siteCodes;
    List<GVendorSites> gVendorSitesList;

    public GVendor getgVendor() {
        return gVendor;
    }

    public void setgVendor(GVendor gVendor) {
        this.gVendor = gVendor;
    }

    public List<GVendorSites> getgVendorSitesList() {
        return gVendorSitesList;
    }

    public void setgVendorSitesList(List<GVendorSites> gVendorSitesList) {
        this.gVendorSitesList = gVendorSitesList;
    }

    public List<String> getSiteCodes() {
        return siteCodes;
    }

    public void setSiteCodes(List<String> siteCodes) {
        this.siteCodes = siteCodes;
    }

}
