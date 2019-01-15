// LINT_TAG 24508D291659FB253412E5D077C1C913AD1326A92F77DADC2BD109ED5B01861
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
