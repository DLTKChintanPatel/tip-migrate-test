// LINT_TAG A371D219AD02CF8B06057A258CE689624153A6C7B3C0E0D0085E3A6A78F8ACCC
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import java.util.List;


public class LoginIdResponseDTO extends BaseDTO{
    private AcIdsDTO acIds;
    private List<GCountryCode> countryCodeList;
    private List<AcIdAssociation> associationList;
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
    
    public List<AcIdAssociation> getAssociationList() {
        return associationList;
    }

    public void setAssociationList(List<AcIdAssociation> associationList) {
        this.associationList = associationList;
    }
}
