// LINT_TAG B57CF20983F282C2DD7B5F8590C7D02150FB50933AB7808E174C983E0A3719BA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SupplierSiteCodesResponseDTO extends BaseDTO{
    List<String> siteCodes;

    public List<String> getSiteCodes() {
        return siteCodes;
    }

    public void setSiteCodes(List<String> siteCodes) {
        this.siteCodes = siteCodes;
    }

}
