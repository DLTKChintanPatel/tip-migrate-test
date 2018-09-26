// LINT_TAG FD08F022202430B8934B1E5F2BB2BB45893A40997044AAAD74BAFDD533D3CE71
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import java.util.List;


public class LoginIdResponseDTO extends BaseDTO{
    private AcIdsDTO acIds;
    private List<GCountryCode> countryCodeList;
    private CurrentBusinessUnitDTO currentBusinessUnit;

    public void setAcIds(AcIdsDTO acIds) {
        this.acIds = acIds;
    }

    public void setCountryCodeList(List<GCountryCode> countryCodeList) {
        this.countryCodeList = countryCodeList;
    }

    public void setCurrentBusinessUnit(CurrentBusinessUnitDTO currentBusinessUnit) {
        this.currentBusinessUnit = currentBusinessUnit;
    }

    public AcIdsDTO getAcIds() {
        return acIds;
    }

    public List<GCountryCode> getCountryCodeList() {
        return countryCodeList;
    }

    public CurrentBusinessUnitDTO getCurrentBusinessUnit() {
        return currentBusinessUnit;
    }
}
