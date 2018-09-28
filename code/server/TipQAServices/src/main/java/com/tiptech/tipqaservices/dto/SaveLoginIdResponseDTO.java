// LINT_TAG 35AD26B58BCCCE09F678ED5A7463894744F778039A9A4BC9E11FA64BA74BA2DB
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
