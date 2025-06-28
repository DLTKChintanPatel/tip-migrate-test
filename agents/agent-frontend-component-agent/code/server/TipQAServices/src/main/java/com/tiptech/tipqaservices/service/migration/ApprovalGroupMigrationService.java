// LINT_TAG C7E6AF57A4E69D6E24D72DF8E67A5D013081E043BBC5D1DB6947EABA652B9DF3
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.ApprGroupsOverviewDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.GApprGroupMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.ApprovalGroupService;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "ApprovalGroupMigrationService")
public class ApprovalGroupMigrationService extends BaseMigrationService {
    final String recordType = "Approval Groups";
    final String ImportExportKeyForList = "apprGroupList";

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ApprovalGroupService approvalGroupService;


    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> apprGrps, List<String> businessUnitList) {
        return exportBatch(resultantMigrationDTO, exportTracker, apprGrps, businessUnitList, false);
    }

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                               List<String> apprGrps, List<String> businessUnitList, boolean isFromAcApprGroupModule) {
        boolean isSuccess = true;
        Set<String> newApprGrps = apprGrps.stream()
                .filter(item -> TipUtils.isApprovalGroup(item) && !exportTracker.getApprovalGroupSet().contains(item) && !StringHelper.isNullorEmpty(item))
                .collect(Collectors.toSet());

        if (!newApprGrps.isEmpty()) {
            try {
                exportTracker.getApprovalGroupSet().addAll(newApprGrps);
                List<GApprGroups> apprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(new ArrayList<>(newApprGrps), businessUnitList);
                List<GApprGroupsToLoginRel> apprGroupsToLoginRels = gApprovalGroupsDAO.getApprovalGroupToLoginRelList(new ArrayList<>(newApprGrps), businessUnitList);
                approvalGroupService.setFirstAndLastNameForApprGroupsToLoginRelation(apprGroupsToLoginRels);
                resultantMigrationDTO.getApprGroupsToLoginRelList().addAll(apprGroupsToLoginRels);
                List<GApprGroupMigrationDTO> apprGroupMigrationDTOList = new ArrayList<>();
                for (GApprGroups gApprGroups : apprGroupsList) {
                    resultantMigrationDTO.getApprGroupList().add(gApprGroups);
                    newApprGrps.remove(gApprGroups.getApprovalGroup());
                    exportTracker.logExportSuccess(recordType, gApprGroups.getApprovalGroup());
                    if (isFromAcApprGroupModule) {
                        GApprGroupMigrationDTO apprGroupMigrationDTO = getDataForApprovalGroupMigration(gApprGroups, apprGroupsToLoginRels);
                        apprGroupMigrationDTOList.add(apprGroupMigrationDTO);
                    }
                }
                for (String approvalGroup : newApprGrps) {
                    exportTracker.logNotFound(recordType, approvalGroup);
                }
                resultantMigrationDTO.setgApprGroupMigrationDTOList(apprGroupMigrationDTOList);
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newApprGrps, ex);
                throw ex;
            }
        }
        return isSuccess;
    }

    private Map<String, GApprGroups> getExistingApprGroupMap(List<GApprGroups> gApprGroupsList, List<String> businessUnitList) {
        List<String> apprGroups = gApprGroupsList.stream().map(GApprGroups::getApprovalGroup).collect(Collectors.toList());
        List<GApprGroups> existingApprGroups = gApprovalGroupsDAO.getApprovalGroupsList(apprGroups, businessUnitList);
        Map<String, GApprGroups> existingApprGroupMap = new HashMap<>();
        if (!isNull(existingApprGroups)) {
            existingApprGroupMap = ListUtils.listToMap(existingApprGroups, GApprGroups::getApprovalGroup);
        }
        return existingApprGroupMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getApprGroupList())
                && !resultantMigrationDTO.getApprGroupList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GApprGroups> existingApprGroups = getExistingApprGroupMap(resultantMigrationDTO.getApprGroupList(), businessUnitList);
                for (GApprGroups gApprGroups : resultantMigrationDTO.getApprGroupList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingApprGroups.get(gApprGroups.getApprovalGroup()) != null, importTracker);
                    RecordAndStatus<GApprGroups> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getApprovalGroupsMap(), gApprGroups.getApprovalGroup(), gApprGroups);
                    if (!isNull(operationType)) {
                        try {
                            importTracker.logProcessing(recordType, gApprGroups.getApprovalGroup());
                            String loginRelationLabel = "Approval To Login Relation";
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GApprGroups previousRecord = existingApprGroups.get(gApprGroups.getApprovalGroup());
                                gApprGroups.setGApprGroupsPk(previousRecord.getGApprGroupsPk());
                                gApprGroups.setBusinessUnit(previousRecord.getBusinessUnit());
                                // Delete existing Approval Group to Login ID relations when overwriting
                                try {
                                    gApprGroupsToLoginRelDAO.deleteGApprGroupsToLoginRels(previousRecord.getApprovalGroup(), previousRecord.getBusinessUnit());
                                    importTracker.logSaveSuccessful("Existing" + loginRelationLabel + "s", null, ImportTracker.OPERATION_TYPE.DELETE, true);
                                } catch (Exception ex) {
                                    importTracker.logException("Existing" + loginRelationLabel + "s", null, ImportTracker.OPERATION_TYPE.DELETE, ex);
                                }
                            } else {
                                gApprGroups.setGApprGroupsPk(0);
                                gApprGroups.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gApprovalGroupsDAO.saveOrUpdate(gApprGroups);

                            // Save Approval Group To Login ID relations
                            List<GApprGroupsToLoginRel> groupsToLoginRels = resultantMigrationDTO.getApprGroupsToLoginRelList().stream().
                                    filter(x -> x.getApprovalGroup().equals(gApprGroups.getApprovalGroup())).
                                    collect(Collectors.toList());

                            for (GApprGroupsToLoginRel groupsToLoginRel : groupsToLoginRels) {
                                try {
                                    if (validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), groupsToLoginRel.getLoginid(), importTracker) != null) {
                                        groupsToLoginRel.setGApprGroupsToLoginRelPk(0);
                                        groupsToLoginRel.setDateModified(currentDate);
                                        groupsToLoginRel.setWhoModified(userInfo.getLoginId());
                                        groupsToLoginRel.setBusinessUnit(gApprGroups.getBusinessUnit());
                                        gApprGroupsToLoginRelDAO.saveOrUpdate(groupsToLoginRel);
                                        importTracker.logSaveSuccessful(loginRelationLabel, groupsToLoginRel.getLoginid(), ImportTracker.OPERATION_TYPE.INSERT);
                                    } else {
                                        importTracker.logSkipRecord(loginRelationLabel, groupsToLoginRel.getLoginid(), "Approval Group or Login Id");
                                    }
                                } catch (Exception ex) {
                                    importTracker.logException(loginRelationLabel, groupsToLoginRel.getLoginid(), ImportTracker.OPERATION_TYPE.INSERT, ex);
                                }
                            }
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            importTracker.logSaveSuccessful(recordType, gApprGroups.getApprovalGroup(), operationType);

                        } catch (Exception ex) {
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            importTracker.logException(recordType, gApprGroups.getApprovalGroup(), operationType, ex);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gApprGroups.getApprovalGroup());
                        recordAndStatus.setRecord(existingApprGroups.get(gApprGroups.getApprovalGroup()));
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    public GApprGroupMigrationDTO getDataForApprovalGroupMigration(GApprGroups apprGroups, List<GApprGroupsToLoginRel> apprGroupsToLoginRelList) {
        GApprGroupMigrationDTO apprGroupMigrationDTO = new GApprGroupMigrationDTO();
        apprGroupMigrationDTO.setApprovalGroup(apprGroups);
        apprGroupMigrationDTO.setAmApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "AM"));
        apprGroupMigrationDTO.setCaApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "CA"));
        apprGroupMigrationDTO.setChApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "CH"));
        apprGroupMigrationDTO.setDmApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "DM"));
        apprGroupMigrationDTO.setNcApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "NC"));
        apprGroupMigrationDTO.setTmApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "TM"));
        apprGroupMigrationDTO.setApqApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "APQ"));
        apprGroupMigrationDTO.setRskApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "RSK"));
        apprGroupMigrationDTO.setFmeApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "FME"));
        apprGroupMigrationDTO.setCmApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "CM"));
        apprGroupMigrationDTO.setSfeApprGroupsToLoginRelList(filterApprGroupToLoginRelBasedOnModule(apprGroupsToLoginRelList, apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), "SFE"));

        List<ApprGroupsOverviewDTO> apprGroupsOverviewList = gApprGroupsToLoginRelDAO.getApprGroupsOverview(apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit());
        apprGroupMigrationDTO.setApprovalGroupOverviewList(apprGroupsOverviewList);

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(apprGroups.getBusinessUnit());
        List<ApprovalGroupSuppRelDTO> approvalGroupSuppRelList = gApprovalGroupsDAO.getApprGroupSuppAccessList(apprGroups.getApprovalGroup(), apprGroups.getBusinessUnit(), businessUnitList);
        apprGroupMigrationDTO.setApprovalGroupSuppRelList(approvalGroupSuppRelList);
        return apprGroupMigrationDTO;
    }

    List<GApprGroupsToLoginRel> filterApprGroupToLoginRelBasedOnModule(List<GApprGroupsToLoginRel> apprGroupsToLoginRelList, String approvalGroup, String businessUnit, String moduleName) {
        List<GApprGroupsToLoginRel> response = new ArrayList<>();
        if (apprGroupsToLoginRelList != null && !apprGroupsToLoginRelList.isEmpty()) {
            response = apprGroupsToLoginRelList.stream()
                    .filter(item -> approvalGroup.equals(item.getApprovalGroup())
                        && businessUnit.equals(item.getBusinessUnit())
                        && moduleName.equals(item.getAppliesToModule()))
                    .collect(Collectors.toList());

        }
        return response;
    }
}
