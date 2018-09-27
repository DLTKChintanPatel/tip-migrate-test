// LINT_TAG CC07A6634A1E52158E93E116B2BDF8811B20AB300D3A6E963DF8516952620B2F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CurrentBusinessUnitDTO;


public class SaveLoginIdResponseDTO extends BaseDTO{
    private AcIdsDTO acIds;
    private CurrentBusinessUnitDTO currentBusinessUnit;

    public void setAcIds(AcIdsDTO acIds) {
        this.acIds = acIds;
    }

    public void setCurrentBusinessUnit(CurrentBusinessUnitDTO currentBusinessUnit) {
        this.currentBusinessUnit = currentBusinessUnit;
    }

    public AcIdsDTO getAcIds() {
        return acIds;
    }

    public CurrentBusinessUnitDTO getCurrentBusinessUnit() {
        return currentBusinessUnit;
    }
}
