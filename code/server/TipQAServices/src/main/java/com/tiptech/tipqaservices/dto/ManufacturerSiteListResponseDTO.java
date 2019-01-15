// LINT_TAG 52A26B686D56FFD8719DD5E5598D93D7428A583C1CE8B53505479B0ABF48FFF2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChManufacturerSite;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ManufacturerSiteListResponseDTO extends BaseDTO {

    private List<ChManufacturerSite> manufacturerSiteList;

    public List<ChManufacturerSite> getManufacturerSiteList() {
        return manufacturerSiteList;
    }

    public void setManufacturerSiteList(List<ChManufacturerSite> manufacturerSiteList) {
        this.manufacturerSiteList = manufacturerSiteList;
    }
}
