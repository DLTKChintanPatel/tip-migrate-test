// LINT_TAG 4F04540F2A5B7592E55EE104FB9B501D941834C1F903E685ECC578F0DFB12F91
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GManufacturerExt;

public class GManufacturerMigrationDTO {
    private GManufacturer gManufacturer;
    private GManufacturerExt gManufacturerExt;

    public GManufacturer getgManufacturer() {
        return gManufacturer;
    }

    public void setgManufacturer(GManufacturer gManufacturer) {
        this.gManufacturer = gManufacturer;
    }

    public GManufacturerExt getgManufacturerExt() {
        return gManufacturerExt;
    }

    public void setgManufacturerExt(GManufacturerExt gManufacturerExt) {
        this.gManufacturerExt = gManufacturerExt;
    }
}
