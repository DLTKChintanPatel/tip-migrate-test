// LINT_TAG B52AC0D449790F9E9F872808FC8AB327E82B012BD3D98401EB1DACDE97BFE776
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
    private Boolean isPersonnelIdRecordModified;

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

    public Boolean getIsPersonnelIdRecordModified() {
        return isPersonnelIdRecordModified;
    }

    public void setIsPersonnelIdRecordModified(Boolean isPersonnelIdRecordModified) {
        this.isPersonnelIdRecordModified = isPersonnelIdRecordModified;
    }
    
    
}
