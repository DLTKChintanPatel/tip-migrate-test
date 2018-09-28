// LINT_TAG 2C44810B67605FA38B4AF4FE479A6A887F733DC1396B3DCCB1BBE5469DE3D9D8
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
