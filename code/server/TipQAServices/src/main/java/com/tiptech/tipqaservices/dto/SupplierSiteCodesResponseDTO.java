// LINT_TAG 77896A2CD54EDED48518D23FB625D123894DFF36905B4B96C0A85F6E0DCF4D54
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SupplierSiteCodesResponseDTO extends BaseDTO{
    GVendor gVendor;
    List<String> siteCodes;

    public GVendor getgVendor() {
        return gVendor;
    }

    public void setgVendor(GVendor gVendor) {
        this.gVendor = gVendor;
    }

    public List<String> getSiteCodes() {
        return siteCodes;
    }

    public void setSiteCodes(List<String> siteCodes) {
        this.siteCodes = siteCodes;
    }

}
