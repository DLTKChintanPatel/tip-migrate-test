// LINT_TAG B3BF02E8BFC5A8D62A2BEA7A67731BB859C35E998AD3E5D6581EDF58D114E6CE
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
