// LINT_TAG DAD21BEE12BBF1A1AB04BA212541027E8D1505813EC59A4E95AC54373AF2314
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
