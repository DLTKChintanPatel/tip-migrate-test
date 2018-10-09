// LINT_TAG 1010BF478E7B588709810781BD14E12D0659DF94F4D4E2AEA834D8D2EA42F7CA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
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
    private List<AcIdSecgrpRel> securityGroups;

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

    public List<AcIdSecgrpRel> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<AcIdSecgrpRel> securityGroups) {
        this.securityGroups = securityGroups;
    }
}
