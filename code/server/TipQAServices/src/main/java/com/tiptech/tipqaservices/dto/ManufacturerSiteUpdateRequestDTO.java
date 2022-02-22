// LINT_TAG 862FDDD0813248D5800508486A162FC50CF01BF5AFD86F3474852BC61870CA41
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChManufacturerSite;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ManufacturerSiteUpdateRequestDTO extends BaseRequestDTO {

    private ChManufacturerSite manufacturerSite;
    private boolean isNew;
    private boolean isReactivating;

    public ChManufacturerSite getManufacturerSite() {
        return manufacturerSite;
    }

    public void setManufacturerSite(ChManufacturerSite manufacturerSite) {
        this.manufacturerSite = manufacturerSite;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
