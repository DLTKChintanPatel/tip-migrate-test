// LINT_TAG 12FCAB50460BA50165ADB161997EC47AEC2600B3AC0859D95BCEC0DDCD63BF52
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CurrentBusinessUnitDTO;
import java.util.List;


public class SaveLoginIdRequestDTO extends BaseRequestDTO {
    private String loginid;
    private AcIdsDTO acIds;
    private List<GCountryCode> addedCountryCodeList;
    private List<GCountryCode> deletedCountryCodeList;
    private List<AcIdAssociation> addedAssociationList;
    private List<AcIdAssociation> deletedAssociationList;
    private CurrentBusinessUnitDTO currentBusinessUnit;
    private List<AcIdSecgrpRel> securityGroups;
    private Boolean isPersonnelIdRecordModified;
    private boolean createPersonnelRecord;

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

    public List<AcIdAssociation> getAddedAssociationList() {
        return addedAssociationList;
    }

    public void setAddedAssociationList(List<AcIdAssociation> addedAssociationList) {
        this.addedAssociationList = addedAssociationList;
    }

    public List<AcIdAssociation> getDeletedAssociationList() {
        return deletedAssociationList;
    }

    public void setDeletedAssociationList(List<AcIdAssociation> deletedAssociationList) {
        this.deletedAssociationList = deletedAssociationList;
    }

    public boolean getCreatePersonnelRecord() {
        return createPersonnelRecord;
    }

    public void setCreatePersonnelRecord(boolean createPersonnelRecord) {
        this.createPersonnelRecord = createPersonnelRecord;
    }
}
