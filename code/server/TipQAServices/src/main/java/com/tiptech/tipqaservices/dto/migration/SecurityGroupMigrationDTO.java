package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcItemMasterUiConfig;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GSecToAmType;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSecToApqType;
import com.tiptech.tipqadatamodel.domain.GSecToCaType;
import com.tiptech.tipqadatamodel.domain.GSecToChType;
import com.tiptech.tipqadatamodel.domain.GSecToCmType;
import com.tiptech.tipqadatamodel.domain.GSecToDisCdRel;
import com.tiptech.tipqadatamodel.domain.GSecToDmType;
import com.tiptech.tipqadatamodel.domain.GSecToFmeType;
import com.tiptech.tipqadatamodel.domain.GSecToNcType;
import com.tiptech.tipqadatamodel.domain.GSecToRskType;
import com.tiptech.tipqadatamodel.dto.SecGroupLoginRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDispCdRelDTO;

import java.util.List;

public class SecurityGroupMigrationDTO extends BaseUiLayoutMigrationDTO {
    private AcSecurityGroup acSecurityGroup;

    private List<GSecToApprGrp> gSecToApprGrpList;
    private List<SecGroupLoginRelDTO> secGroupLoginRelDTOList;
    private List<GSecToNcType> gSecToNcTypeList;
    private List<GSecToCaType> gSecToCaTypeList;
    private List<GSecToAmType> gSecToAmTypeList;
    private List<GSecToDmType> gSecToDmTypeList;
    private List<GSecToChType> gSecToChTypeList;
    private List<AcGtAccess> acGtAccessList;
    private List<SecGrpToDispCdRelDTO> gSecToDisCdRelList;
    private List<AcItemMasterUiConfig> acItemMasterUiConfigList;
    private List<GSecToApqType> gSecToApqTypeList;
    private List<GSecToFmeType> gSecToFmeTypeList;
    private List<GSecToRskType> gSecToRskTypeList;
    private List<GSecToCmType> gSecToCmTypeList;

    public AcSecurityGroup getAcSecurityGroup() {
        return acSecurityGroup;
    }

    public void setAcSecurityGroup(AcSecurityGroup acSecurityGroup) {
        this.acSecurityGroup = acSecurityGroup;
    }

    public List<GSecToApprGrp> getgSecToApprGrpList() {
        return gSecToApprGrpList;
    }

    public void setgSecToApprGrpList(List<GSecToApprGrp> gSecToApprGrpList) {
        this.gSecToApprGrpList = gSecToApprGrpList;
    }

    public List<GSecToNcType> getgSecToNcTypeList() {
        return gSecToNcTypeList;
    }

    public void setgSecToNcTypeList(List<GSecToNcType> gSecToNcTypeList) {
        this.gSecToNcTypeList = gSecToNcTypeList;
    }

    public List<GSecToCaType> getgSecToCaTypeList() {
        return gSecToCaTypeList;
    }

    public void setgSecToCaTypeList(List<GSecToCaType> gSecToCaTypeList) {
        this.gSecToCaTypeList = gSecToCaTypeList;
    }

    public List<GSecToAmType> getgSecToAmTypeList() {
        return gSecToAmTypeList;
    }

    public void setgSecToAmTypeList(List<GSecToAmType> gSecToAmTypeList) {
        this.gSecToAmTypeList = gSecToAmTypeList;
    }

    public List<GSecToDmType> getgSecToDmTypeList() {
        return gSecToDmTypeList;
    }

    public void setgSecToDmTypeList(List<GSecToDmType> gSecToDmTypeList) {
        this.gSecToDmTypeList = gSecToDmTypeList;
    }

    public List<GSecToChType> getgSecToChTypeList() {
        return gSecToChTypeList;
    }

    public void setgSecToChTypeList(List<GSecToChType> gSecToChTypeList) {
        this.gSecToChTypeList = gSecToChTypeList;
    }

    public List<AcGtAccess> getAcGtAccessList() {
        return acGtAccessList;
    }

    public void setAcGtAccessList(List<AcGtAccess> acGtAccessList) {
        this.acGtAccessList = acGtAccessList;
    }

    public List<SecGrpToDispCdRelDTO> getgSecToDisCdRelList() {
        return gSecToDisCdRelList;
    }

    public void setgSecToDisCdRelList(List<SecGrpToDispCdRelDTO> gSecToDisCdRelList) {
        this.gSecToDisCdRelList = gSecToDisCdRelList;
    }

    public List<AcItemMasterUiConfig> getAcItemMasterUiConfigList() {
        return acItemMasterUiConfigList;
    }

    public void setAcItemMasterUiConfigList(List<AcItemMasterUiConfig> acItemMasterUiConfigList) {
        this.acItemMasterUiConfigList = acItemMasterUiConfigList;
    }

    public List<GSecToApqType> getgSecToApqTypeList() {
        return gSecToApqTypeList;
    }

    public void setgSecToApqTypeList(List<GSecToApqType> gSecToApqTypeList) {
        this.gSecToApqTypeList = gSecToApqTypeList;
    }

    public List<GSecToFmeType> getgSecToFmeTypeList() {
        return gSecToFmeTypeList;
    }

    public void setgSecToFmeTypeList(List<GSecToFmeType> gSecToFmeTypeList) {
        this.gSecToFmeTypeList = gSecToFmeTypeList;
    }

    public List<GSecToRskType> getgSecToRskTypeList() {
        return gSecToRskTypeList;
    }

    public void setgSecToRskTypeList(List<GSecToRskType> gSecToRskTypeList) {
        this.gSecToRskTypeList = gSecToRskTypeList;
    }

    public List<GSecToCmType> getgSecToCmTypeList() {
        return gSecToCmTypeList;
    }

    public void setgSecToCmTypeList(List<GSecToCmType> gSecToCmTypeList) {
        this.gSecToCmTypeList = gSecToCmTypeList;
    }

    public List<SecGroupLoginRelDTO> getSecGroupLoginRelDTOList() {
        return secGroupLoginRelDTOList;
    }

    public void setSecGroupLoginRelDTOList(List<SecGroupLoginRelDTO> secGroupLoginRelDTOList) {
        this.secGroupLoginRelDTOList = secGroupLoginRelDTOList;
    }
}
