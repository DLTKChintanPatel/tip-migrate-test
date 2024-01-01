package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SecurityDAO;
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
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.SecurityGroupMigrationDTO;
import com.tiptech.tipqaservices.service.SecurityGroupService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "AcSecurityGroupMigrationService")
public class AcSecurityGroupMigrationService extends BaseMigrationService {
    final String recordType = "Security Groups";

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private SecurityGroupService securityGroupService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                               List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        boolean isSuccess = true;
        Set<String> newSecurityGrps = securityGroups.stream()
                .filter(item -> !exportTracker.getSecurityGroupSet().contains(item) && !StringHelper.isNullorEmpty(item))
                .collect(Collectors.toSet());


        if (!newSecurityGrps.isEmpty()) {
            try {
                List<String> newSecurityGroupList = new ArrayList<>(newSecurityGrps);
                exportTracker.getSecurityGroupSet().addAll(newSecurityGrps);
                List<AcSecurityGroup> securityGroupList = securityDAO.getSecGrpRelList(newSecurityGroupList, businessUnitList, AcSecurityGroup.class);
                Map<String, List<GSecToApprGrp>> securityGrpToApprovalRel = getGSecToApprGrpRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<SecGroupLoginRelDTO>> securityGroupLoginRel = getSecurityGroupLoginRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToNcType>> gSecToNcTypeRel = getGSecToNcTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToCaType>> gSecToCaTypeRel = getGSecToCaTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToAmType>> gSecToAmTypeRel = getGSecToAmTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToDmType>> gSecToDmTypeRel = getGSecToDmTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToChType>> gSecToChTypeRel = getGSecToChTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<AcGtAccess>> acGtAccessRel = getAcGtAccessRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<SecGrpToDispCdRelDTO>> gSecToDisCdRel = getGSecToDisCdRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<AcItemMasterUiConfig>> acItemMasterUiConfigRel = getItemMasterUiConfigRelMap(newSecurityGroupList);
                Map<String, List<GSecToApqType>> gSecToApqTypeRel = getGSecToApqTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToFmeType>> gSecToFmeTypeRel = getGSecToFmeTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToRskType>> gSecToRskTypeRel = getGSecToRskTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);
                Map<String, List<GSecToCmType>> gSecToCmTypeRel = getGSecToCmTypeRelMap(newSecurityGroupList, businessUnitList, isReadableSetup);


                for (AcSecurityGroup securityGroupRecord : securityGroupList) {
                    SecurityGroupMigrationDTO migrationDTO = new SecurityGroupMigrationDTO();
                    migrationDTO.setAcSecurityGroup(securityGroupRecord);

                    String mapKey = isReadableSetup ? securityGroupRecord.getRecordBusinessUnitKey() : securityGroupRecord.getSecurityGroup();
                    migrationDTO.setgSecToApprGrpList(securityGrpToApprovalRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setSecGroupLoginRelDTOList(securityGroupLoginRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToNcTypeList(gSecToNcTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToCaTypeList(gSecToCaTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToAmTypeList(gSecToAmTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToDmTypeList(gSecToDmTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToChTypeList(gSecToChTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setAcGtAccessList(acGtAccessRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToDisCdRelList(gSecToDisCdRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setAcItemMasterUiConfigList(acItemMasterUiConfigRel.getOrDefault(securityGroupRecord.getSecurityGroup(), new ArrayList<>()));
                    migrationDTO.setgSecToApqTypeList(gSecToApqTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToFmeTypeList(gSecToFmeTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToRskTypeList(gSecToRskTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    migrationDTO.setgSecToCmTypeList(gSecToCmTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    newSecurityGrps.remove(securityGroupRecord.getSecurityGroup());
                    exportTracker.logExportSuccess(recordType, securityGroupRecord.getSecurityGroup());
                    resultantMigrationDTO.getSecurityGroupMigrationDTOList().add(migrationDTO);
                }
                for (String securityGroup : newSecurityGrps) {
                    exportTracker.logNotFound(recordType, securityGroup);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newSecurityGrps, ex);
                throw ex;
            }
        }
        return isSuccess;
    }

    private Map<String, List<GSecToApprGrp>> getGSecToApprGrpRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToApprGrp> secGrpRelList = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToApprGrp.class);
        return ListUtils.groupList(secGrpRelList, isReadableSetup ? GSecToApprGrp::getParentRecordBusinessUnitKey : GSecToApprGrp::getSecurityGroup);
    }

    private Map<String, List<GSecToNcType>> getGSecToNcTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToNcType> secGrpToNcTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToNcType.class);
        return ListUtils.groupList(secGrpToNcTypes, isReadableSetup ? GSecToNcType::getParentRecordBusinessUnitKey : GSecToNcType::getSecurityGroup);
    }

    private Map<String, List<GSecToCaType>> getGSecToCaTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToCaType> secGrpToCaTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToCaType.class);
        return ListUtils.groupList(secGrpToCaTypes, isReadableSetup ? GSecToCaType::getParentRecordBusinessUnitKey : GSecToCaType::getSecurityGroup);
    }
    private Map<String, List<GSecToAmType>> getGSecToAmTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToAmType> secGrpToAmTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToAmType.class);
        return ListUtils.groupList(secGrpToAmTypes, isReadableSetup ? GSecToAmType::getParentRecordBusinessUnitKey : GSecToAmType::getSecurityGroup);
    }
    private Map<String, List<GSecToDmType>> getGSecToDmTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToDmType> secGrpToDmTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToDmType.class);
        return ListUtils.groupList(secGrpToDmTypes, isReadableSetup ? GSecToDmType::getParentRecordBusinessUnitKey : GSecToDmType::getSecurityGroup);
    }
    private Map<String, List<GSecToChType>> getGSecToChTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToChType> secGrpToChTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToChType.class);
        return ListUtils.groupList(secGrpToChTypes, isReadableSetup ? GSecToChType::getParentRecordBusinessUnitKey : GSecToChType::getSecurityGroup);
    }
    private Map<String, List<GSecToApqType>> getGSecToApqTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToApqType> secGrpToApqTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToApqType.class);
        return ListUtils.groupList(secGrpToApqTypes, isReadableSetup ? GSecToApqType::getParentRecordBusinessUnitKey : GSecToApqType::getSecurityGroup);
    }
    private Map<String, List<GSecToFmeType>> getGSecToFmeTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToFmeType> secGrpToFmeTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToFmeType.class);
        return ListUtils.groupList(secGrpToFmeTypes, isReadableSetup ? GSecToFmeType::getParentRecordBusinessUnitKey : GSecToFmeType::getSecurityGroup);
    }
    private Map<String, List<GSecToRskType>> getGSecToRskTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToRskType> secGrpToRskTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToRskType.class);
        return ListUtils.groupList(secGrpToRskTypes, isReadableSetup ? GSecToRskType::getParentRecordBusinessUnitKey : GSecToRskType::getSecurityGroup);
    }
    private Map<String, List<GSecToCmType>> getGSecToCmTypeRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToCmType> secGrpToCmTypes = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToCmType.class);
        return ListUtils.groupList(secGrpToCmTypes, isReadableSetup ? GSecToCmType::getParentRecordBusinessUnitKey : GSecToCmType::getSecurityGroup);
    }

    private Map<String, List<AcGtAccess>> getAcGtAccessRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<AcGtAccess> acGtAccessRels = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, AcGtAccess.class);
        return ListUtils.groupList(acGtAccessRels, isReadableSetup? AcGtAccess::getParentRecordBusinessUnitKey : AcGtAccess::getSecurityGroup);
    }

    private Map<String, List<SecGrpToDispCdRelDTO>> getGSecToDisCdRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<GSecToDisCdRel> securityToDisCodeRelList = securityDAO.getSecGrpRelList(securityGroups, businessUnitList, GSecToDisCdRel.class);
        List<SecGrpToDispCdRelDTO> secGrpToDisCdRels = securityGroupService.filterSecurityGroupToDispCodeRel(securityToDisCodeRelList);
        return ListUtils.groupList(secGrpToDisCdRels, isReadableSetup? GSecToDisCdRel::getParentRecordBusinessUnitKey : GSecToDisCdRel::getSecurityGroup);
    }

    private Map<String, List<AcItemMasterUiConfig>> getItemMasterUiConfigRelMap(List<String> securityGroups) {
        List<AcItemMasterUiConfig> itemMasterUiConfigRels = securityDAO.getMaxRevisionItemMasterUiConfigBySecurityGroups(securityGroups);
        return ListUtils.groupList(itemMasterUiConfigRels, AcItemMasterUiConfig::getSecurityGroup);
    }

    private Map<String, List<SecGroupLoginRelDTO>> getSecurityGroupLoginRelMap(List<String> securityGroups, List<String> businessUnitList, boolean isReadableSetup) {
        List<SecGroupLoginRelDTO> securityGroupLoginRels = securityDAO.getSecGrpToLoginIdList(securityGroups, businessUnitList);
        return ListUtils.groupList(securityGroupLoginRels, isReadableSetup ? SecGroupLoginRelDTO::getParentRecordBusinessUnitKey : SecGroupLoginRelDTO::getSecurityGroup);
    }
}
