// LINT_TAG 96E6C3C1CB535EEF59A4320ECFBADAF9D1970A4CEE6CEBC736E071E29D6844BB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.CurrentBusinessUnitDTO;
import java.util.List;


public class SaveLoginIdRequestDTO {
    private String loginid;
    private AcIdsDTO acIds;
    private List<GCountryCode> addedCountryCodeList;
    private List<GCountryCode> deletedCountryCodeList;
    private CurrentBusinessUnitDTO currentBusinessUnit;

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setAcIds(AcIdsDTO acIds) {
        this.acIds = acIds;
    }

    public void setAddedCountryCodeList(List<GCountryCode> addedCountryCodeList) {
        this.addedCountryCodeList = addedCountryCodeList;
    }

    public void setDeletedCountryCodeList(List<GCountryCode> deletedCountryCodeList) {
        this.deletedCountryCodeList = deletedCountryCodeList;
    }

    public void setCurrentBusinessUnit(CurrentBusinessUnitDTO currentBusinessUnit) {
        this.currentBusinessUnit = currentBusinessUnit;
    }

    public String getLoginid() {
        return loginid;
    }

    public AcIdsDTO getAcIds() {
        return acIds;
    }

    public List<GCountryCode> getAddedCountryCodeList() {
        return addedCountryCodeList;
    }

    public List<GCountryCode> getDeletedCountryCodeList() {
        return deletedCountryCodeList;
    }

    public CurrentBusinessUnitDTO getCurrentBusinessUnit() {
        return currentBusinessUnit;
    }
}
