// LINT_TAG B858C737258930C06B364DC7CEE6D995922310B75943359A9CDFFF3352417A16
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ChTypeDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeExt;
import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.ChTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "ChTypeMigrationService")
public class ChTypeMigrationService extends BaseMigrationService {
    final String recordType = "CH Type";
    final String ImportExportKeyForList = "chTypeList";
    final String approvalGroupRelationLabel = "CH Type to ApprovalGroup Relation";
    final String caTypeRelationLabel = "CH Type to CaType Relation";
    final String causeCodeRelationLabel = "CH Type to CauseCode Relation";
    final String chSourceRelationLabel = "CH Type to ChSource Relation";
    final String complaintCodeRelationLabel = "CH Type to ComplaintCode Relation";
    final String processReportRelationLabel = "CH Type to ProcessReport Relation";
    final String productGroupRelationLabel = "CH Type to ProductGroup Relation";
    final String productSubGroupRelationLabel = "CH Type to ProductSubGroup Relation";
    final String programCodeRelationLabel = "CH Type to ProgramCode Relation";
    final List<String> screensForUILayout = Arrays.asList(
            "chIdentification",
            "chProductComplaint",
            "chEvaluation",
            "chCauseCorrectiveAction",
            "chClosure");

    @Autowired
    ChTypeDAO chTypeDAO;

    @Autowired
    CaTypeMigrationService caTypeMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    GManufacturerMigrationService gManufacturerMigrationService;

    @Autowired
    ChEventLocationMigrationService chEventLocationMigrationService;

    @Autowired
    ChSourceMigrationService chSourceMigrationService;

    @Autowired
    GCauseCodeMigrationService gCauseCodeMigrationService;

    @Autowired
    GComplaintCodeMigrationService gComplaintCodeMigrationService;

    @Autowired
    NcTypeMigrationService ncTypeMigrationService;

    @Autowired
    ChProcessReportMigrationService chProcessReportMigrationService;

    @Autowired
    ChProductGroupMigrationService chProductGroupMigrationService;

    @Autowired
    ChProductSubgroupMigrationService chProductSubgroupMigrationService;

    @Autowired
    GProgramCodeMigrationService gProgramCodeMigrationService;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    ZGlobalIdDAO zGlobalIdDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;

    public static String getKey(ChTypeMigrationDTO dto) {
        return dto.getChType().getChType();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> chTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, chTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {

        Set<String> newChTypes = chTypes.stream().filter(type -> !exportTracker.getChTypeSet().contains(type) && !isNull(type)).collect(Collectors.toSet());
        if (!newChTypes.isEmpty()) {
            try {
                List<String> newChTypesList = new ArrayList<>(newChTypes);
                exportTracker.getChTypeSet().addAll(newChTypesList);

                List<ChType> chTypeList = chTypeDAO.getChTypeList(new ArrayList<>(chTypes), businessUnitList, "A");
                mapAndExportChildData(resultantMigrationDTO, exportTracker, chTypeList, businessUnitList);

                Map<String, List<ChTypeCaTypeRel>> caTypeRelMap = getCaTypeRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChTypeToCause>> causeRelMap = getCauseRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChTypeToSource>> sourceRelMap = getChSourceRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChTypeToComplaint>> complaintRelMap = getComplaintRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChTypeRptTypeRel>> processReportMap = getProcessReportRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChTypeToProductGroup>> productGroupRelMap = getProductGroupRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChTypeToProductSubgroup>> productSubGroupRelMap = getProductSubGroupRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChTypeToProgramCode>> programCodeRelMap = getProgramCodeRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);
                Map<String, List<ChApprovals>> approvalsRelMap = getApprovalGroupRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList, isReadableSetup);

                for (ChType chType : chTypeList) {
                    ChTypeMigrationDTO dto = new ChTypeMigrationDTO();
                    dto.setChType(chType);

                    String mapKey = isReadableSetup ? chType.getRecordBusinessUnitKey() : chType.getChType();
                    dto.setChTypeCaTypeRelList(caTypeRelMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChTypeToCauseList(causeRelMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChTypeToSourceList(sourceRelMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChTypeToComplaintList(complaintRelMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChTypeRptTypeRelList(processReportMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChTypeToProductGroupList(productGroupRelMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChTypeToProductSubgroupList(productSubGroupRelMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChTypeToProgramCodeList(programCodeRelMap.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setChApprovalsList(approvalsRelMap.getOrDefault(mapKey, new ArrayList<>()));

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(
                                resultantMigrationDTO,
                                exportTracker,
                                dto,
                                chType.getChType(),
                                chType.getChTypeKey() == null ? 0 : chType.getChTypeKey(),
                                chType.getTypeRev(),
                                chType.getTypeRev(),
                                "CH",
                                screensForUILayout,
                                chType.getBusinessUnit(),
                                businessUnitList
                        );
                    }

                    dto.setChTypeCommentText(memoService.getMemoTextHtml(chType.getCommentsMtsn(), "CH", "A", chType.getBusinessUnit()));

                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, chType.getAttachmentGrp(), "CH", chType.getBusinessUnit());
                    }

                    resultantMigrationDTO.getChTypeList().add(dto);
                    exportTracker.logExportSuccess(recordType, chType.getChType());
                    newChTypes.remove(chType.getChType());
                }
                for (String type : newChTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newChTypes, ex);
                throw ex;
            }
        }
    }

    private void mapAndExportChildData(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                       List<ChType> chTypes, List<String> businessUnitList) throws SQLException {

        Set<String> templates = new HashSet<>();
        Set<String> manufacturers = new HashSet<>();
        Set<String> eventLocations = new HashSet<>();
        Set<String> sourceCodes = new HashSet<>();
        Set<String> approvalGroups = new HashSet<>();
        Set<String> ncTypes = new HashSet<>();
        for (ChType chType : chTypes) {
            templates.add(chType.getChTypeExt().getNotiTempltReassigned());
            templates.add(chType.getChTypeExt().getNotiTempltEscalation());
            templates.add(chType.getChTypeExt().getNotiTempltWarnUser());
            manufacturers.add(chType.getDfltManufactureSite());
            eventLocations.add(chType.getDfltEventLocation());
            sourceCodes.add(chType.getDfltSourceCode());
            approvalGroups.add(chType.getDfltApprGrpWe());
            approvalGroups.add(chType.getDfltApprGrpWca());
            approvalGroups.add(chType.getDfltApprGrpWcl());
            approvalGroups.add(chType.getTypeAdmin());
            ncTypes.add(chType.getNcType());
        }
        notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templates, "CH", businessUnitList);
        gManufacturerMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CH", manufacturers, businessUnitList);
        chEventLocationMigrationService.exportBatch(resultantMigrationDTO, exportTracker, eventLocations, businessUnitList);
        chSourceMigrationService.exportBatch(resultantMigrationDTO, exportTracker, sourceCodes, businessUnitList);
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
        ncTypeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, ncTypes, businessUnitList);
    }

    private Map<String, List<ChTypeCaTypeRel>> getCaTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                               List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        List<ChTypeCaTypeRel> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeCaTypeRel.class);
        caTypeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeCaTypeRel::getCaType).collect(Collectors.toSet()),
                businessUnitList,
                isReadableSetup
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeCaTypeRel::getParentRecordBusinessUnitKey : ChTypeCaTypeRel::getChType);
    }

    private Map<String, List<ChTypeToCause>> getCauseRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                            List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChTypeToCause> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToCause.class);
        gCauseCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                "CH",
                list.stream().map(ChTypeToCause::getCauseCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeToCause::getParentRecordBusinessUnitKey : ChTypeToCause::getChType);
    }

    private Map<String, List<ChTypeToSource>> getChSourceRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChTypeToSource> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToSource.class);
        chSourceMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToSource::getSourceCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeToSource::getParentRecordBusinessUnitKey : ChTypeToSource::getChType);
    }

    private Map<String, List<ChTypeToComplaint>> getComplaintRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                    List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChTypeToComplaint> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToComplaint.class);
        gComplaintCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                "CH",
                list.stream().map(ChTypeToComplaint::getComplaintCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeToComplaint::getParentRecordBusinessUnitKey : ChTypeToComplaint::getChType);
    }

    private Map<String, List<ChTypeRptTypeRel>> getProcessReportRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                       List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChTypeRptTypeRel> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeRptTypeRel.class);
        chProcessReportMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeRptTypeRel::getChRptType).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeRptTypeRel::getParentRecordBusinessUnitKey : ChTypeRptTypeRel::getChType);
    }

    private Map<String, List<ChTypeToProductGroup>> getProductGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                          List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChTypeToProductGroup> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToProductGroup.class);
        chProductGroupMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToProductGroup::getProductGroup).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeToProductGroup::getParentRecordBusinessUnitKey : ChTypeToProductGroup::getChType);
    }

    private Map<String, List<ChTypeToProductSubgroup>> getProductSubGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                                List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChTypeToProductSubgroup> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToProductSubgroup.class);
        chProductSubgroupMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToProductSubgroup::getProductSubgroup).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeToProductSubgroup::getParentRecordBusinessUnitKey : ChTypeToProductSubgroup::getChType);
    }

    private Map<String, List<ChTypeToProgramCode>> getProgramCodeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                        List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChTypeToProgramCode> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToProgramCode.class);
        gProgramCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToProgramCode::getProgramCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? ChTypeToProgramCode::getParentRecordBusinessUnitKey : ChTypeToProgramCode::getChType);
    }

    private Map<String, List<ChApprovals>> getApprovalGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                  List<String> chTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<ChApprovals> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChApprovals.class);
        Set<String> approvalGroups = list.stream().map(ChApprovals::getGroupId).collect(Collectors.toSet());
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? ChApprovals::getParentRecordBusinessUnitKey : ChApprovals::getChType);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChTypeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();

                List<ChTypeMigrationDTO> chTypeMigrationDTOList = resultantMigrationDTO.getChTypeList();
                List<String> types = chTypeMigrationDTOList.stream().map(ChTypeMigrationDTO::getChType).map(ChType::getChType).collect(Collectors.toList());
                Map<String, ChType> existingChTypeMap = ListUtils.listToMap(chTypeDAO.getChTypeList(types, businessUnitList, "A"), ChType::getChType);
                Map<String, RecordIdentityInfo> maxRevMap = chTypeDAO.getMaxRevChTypeIdentity(types, businessUnitList);
                importChildEntityRecords(importTracker, resultantMigrationDTO);

                for (ChTypeMigrationDTO chTypeMigrationDTO : chTypeMigrationDTOList) {
                    importSingleType(importTracker, resultantMigrationDTO, chTypeMigrationDTO, currentDate, existingChTypeMap, maxRevMap);
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(resultantMigrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            approvalGroupMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            chEventLocationMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gManufacturerMigrationService.importBatch(importTracker, resultantMigrationDTO);
            caTypeMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gCauseCodeMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            chSourceMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gComplaintCodeMigrationService.importBatch(importTracker, resultantMigrationDTO);
            chProcessReportMigrationService.importBatch(importTracker, resultantMigrationDTO);
            chProductGroupMigrationService.importBatch(importTracker, resultantMigrationDTO);
            chProductSubgroupMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gProgramCodeMigrationService.importBatch(importTracker, resultantMigrationDTO);
            ncTypeMigrationService.importBatch(importTracker, resultantMigrationDTO);
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleType(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, ChTypeMigrationDTO chTypeMigrationDTO,
                                  Date currentDate, Map<String, ChType> existingChTypeMap, Map<String, RecordIdentityInfo> maxRevMap) {
        importTracker.logProcessing(recordType, getKey(chTypeMigrationDTO));
        RecordAndStatus<ChTypeMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getChTypeMap(),
                getKey(chTypeMigrationDTO),
                chTypeMigrationDTO
        );
        ChType previousRecord = existingChTypeMap.get(getKey(chTypeMigrationDTO));
        RecordIdentityInfo revInfo = maxRevMap.getOrDefault(getKey(chTypeMigrationDTO), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(previousRecord != null, importTracker);

        if (!isNull(operationType)) {
            try {
                importChTypeRecord(importTracker, chTypeMigrationDTO, currentDate, previousRecord, revInfo, operationType);
                importApprovalGroupRels(importTracker, chTypeMigrationDTO);
                importCaTypeRels(importTracker, chTypeMigrationDTO);
                importCauseCodeRels(importTracker, chTypeMigrationDTO);
                importChSourceRels(importTracker, chTypeMigrationDTO);
                importComplaintCodeRels(importTracker, chTypeMigrationDTO);
                importProcessReportRels(importTracker, chTypeMigrationDTO);
                importProductGroupRels(importTracker, chTypeMigrationDTO);
                importProductSubGroupRels(importTracker, chTypeMigrationDTO);
                importProgramCodeRels(importTracker, chTypeMigrationDTO);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, getKey(chTypeMigrationDTO));
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        chTypeMigrationDTO.getChType().getChType(),
                        chTypeMigrationDTO.getChType().getChTypeKey(),
                        chTypeMigrationDTO.getChType().getTypeRev(),
                        chTypeMigrationDTO.getChType().getTypeRev(),
                        chTypeMigrationDTO.getChType().getBusinessUnit(),
                        chTypeMigrationDTO.getChType().getDateRevised(),
                        chTypeMigrationDTO.getgUiCustomRecords(),
                        chTypeMigrationDTO.getgUiRecordsToElementsList(),
                        chTypeMigrationDTO.getgUiLayoutList(),
                        importTracker
                );
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logSaveSuccessful(recordType, getKey(chTypeMigrationDTO), operationType);

            } catch (Exception ex) {
                importTracker.logException(recordType, getKey(chTypeMigrationDTO), ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            }
        } else {
            importTracker.logDuplicate(recordType, getKey(chTypeMigrationDTO));
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importChTypeRecord(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO, Date currentDate, ChType previousRecord,
                                    RecordIdentityInfo revInfo, ImportTracker.OPERATION_TYPE operationType) throws IOException {

        ChType chType = chTypeMigrationDTO.getChType();
        String srcBusinessUnit = chType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            previousRecord.setRStatus("I");
            previousRecord.setDateRevised(currentDate);
            previousRecord.setWhoModified(userInfo.getLoginId());
            chTypeDAO.saveOrUpdate(previousRecord);
            chType.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            chType.setBusinessUnit(userInfo.getBusinessUnit());
        }
        chType.setChTypePk(0);
        if (revInfo != null) {
            chType.setTypeRev(revInfo.getRevision() + 1);
            chType.setChTypeKey(revInfo.getTypeKey());
        } else {
            chType.setTypeRev(1);
            chType.setChTypeKey(zGlobalIdDAO.getNextId("CH_TYPE_KEY"));
        }
        chType.setDateRevised(currentDate);
        chType.setWhoModified(userInfo.getLoginId());

        chType.setTypeAdmin(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getTypeAdmin(), importTracker));
        chType.setDfltApprGrpWca(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getDfltApprGrpWca(), importTracker));
        chType.setDfltApprGrpWcl(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getDfltApprGrpWcl(), importTracker));
        chType.setDfltApprGrpWe(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getDfltApprGrpWe(), importTracker));
        chType.setDfltApprGrpWcaCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getDfltApprGrpWcaCc(), importTracker));
        chType.setDfltApprGrpWclCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getDfltApprGrpWclCc(), importTracker));
        chType.setDfltApprGrpWeCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getDfltApprGrpWeCc(), importTracker));
        chType.setDfltManufactureSite(validateImportedRecord(importTracker.getRecordMapForImport().getManufacturerMap(), chType.getDfltManufactureSite(), chType.getDfltManufactureSite()));
        chType.setDfltEventLocation(validateImportedRecord(importTracker.getRecordMapForImport().getChEventLocationMap(), chType.getDfltEventLocation(), chType.getDfltEventLocation()));
        chType.setDfltSourceCode(validateImportedRecord(importTracker.getRecordMapForImport().getChSourceMap(), chType.getDfltSourceCode(), chType.getDfltSourceCode()));
        chType.setNcType(validateImportedRecord(importTracker.getRecordMapForImport().getNcTypeMap(), chType.getNcType(), chType.getNcType()));
        chType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, chType.getAttachmentGrp(), "CH", srcBusinessUnit, chType.getBusinessUnit()));
        chType.setCommentsMtsn(memoService.saveMemoHtml("CH", chType.getBusinessUnit(), chTypeMigrationDTO.getChTypeCommentText(), 0L));

        ChTypeExt ext = chType.getChTypeExt();
        ext.setChType(chType);
        ext.setChTypePk(chType.getChTypePk());
        ext.setTypeRev(chType.getTypeRev());
        ext.setBusinessUnit(chType.getBusinessUnit());
        ext.setNotiTempltEscalation(validateNotificationTemplate(ext.getNotiTempltEscalation(), importTracker));
        ext.setNotiTempltReassigned(validateNotificationTemplate(ext.getNotiTempltReassigned(), importTracker));
        ext.setNotiTempltWarnUser(validateNotificationTemplate(ext.getNotiTempltWarnUser(), importTracker));
        chTypeDAO.saveOrUpdate(chType);
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "CH"), template);
    }

    private <T> void deleteChTypeRelations(List<String> businessUnitList, String chType, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            chTypeDAO.deleteChTypeRelations(businessUnitList, chType, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    private void importApprovalGroupRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChApprovals.class, approvalGroupRelationLabel, importTracker);
        for (ChApprovals rel : chTypeMigrationDTO.getChApprovalsList()) {
            try {
                RecordAndStatus<GApprGroups> recordAndStatus = importTracker.getRecordMapForImport().getApprovalGroupsMap().get(rel.getGroupId());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setChApprovalsPk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(approvalGroupRelationLabel, rel.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(approvalGroupRelationLabel, rel.getGroupId(), "Approval Group");
                }
            } catch (Exception ex) {
                importTracker.logException(approvalGroupRelationLabel, rel.getGroupId(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importCaTypeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeCaTypeRel.class, caTypeRelationLabel, importTracker);
        for (ChTypeCaTypeRel rel : chTypeMigrationDTO.getChTypeCaTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getCaTypeMap(), rel.getCaType())) {
                    rel.setChTypeCaTypeRelPk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(caTypeRelationLabel, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(caTypeRelationLabel, rel.getCaType(), "CA Type");
                }
            } catch (Exception ex) {
                importTracker.logException(caTypeRelationLabel, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importCauseCodeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToCause.class, causeCodeRelationLabel, importTracker);
        for (ChTypeToCause rel : chTypeMigrationDTO.getChTypeToCauseList()) {
            try {
                RecordAndStatus<GCauseCodes> recordAndStatus = importTracker.getRecordMapForImport().getCauseCodeMap().get(rel.getCauseCode());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setChTypeToCausePk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(causeCodeRelationLabel, rel.getCauseCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(causeCodeRelationLabel, rel.getCauseCode(), "Cause Code");
                }
            } catch (Exception ex) {
                importTracker.logException(causeCodeRelationLabel, rel.getCauseCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importChSourceRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToSource.class, chSourceRelationLabel, importTracker);
        for (ChTypeToSource rel : chTypeMigrationDTO.getChTypeToSourceList()) {
            try {
                RecordAndStatus<ChSource> recordAndStatus = importTracker.getRecordMapForImport().getChSourceMap().get(rel.getSourceCode());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setChTypeToSourcePk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(chSourceRelationLabel, rel.getSourceCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(chSourceRelationLabel, rel.getSourceCode(), "CH Source Code");
                }
            } catch (Exception ex) {
                importTracker.logException(chSourceRelationLabel, rel.getSourceCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importComplaintCodeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToComplaint.class, complaintCodeRelationLabel, importTracker);
        for (ChTypeToComplaint rel : chTypeMigrationDTO.getChTypeToComplaintList()) {
            try {
                RecordAndStatus<GComplaintCode> recordAndStatus = importTracker.getRecordMapForImport().getComplaintCodeMap().get(rel.getComplaintCode());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setChTypeToComplaintPk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(complaintCodeRelationLabel, rel.getComplaintCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(complaintCodeRelationLabel, rel.getComplaintCode(), "Complaint Code");
                }
            } catch (Exception ex) {
                importTracker.logException(complaintCodeRelationLabel, rel.getComplaintCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importProcessReportRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeRptTypeRel.class, processReportRelationLabel, importTracker);
        for (ChTypeRptTypeRel rel : chTypeMigrationDTO.getChTypeRptTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getChProcessReportMap(), rel.getChRptType())) {
                    rel.setChTypeRptTypeRelPk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(processReportRelationLabel, rel.getChRptType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(processReportRelationLabel, rel.getChRptType(), "CH Process Report Type");
                }
            } catch (Exception ex) {
                importTracker.logException(processReportRelationLabel, rel.getChRptType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importProductGroupRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToProductGroup.class, productGroupRelationLabel, importTracker);
        for (ChTypeToProductGroup rel : chTypeMigrationDTO.getChTypeToProductGroupList()) {
            try {
                RecordAndStatus<ChProductGroup> recordAndStatus = importTracker.getRecordMapForImport().getChProductGroupMap().get(rel.getProductGroup());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setChTypeToProductGroupPk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(productGroupRelationLabel, rel.getProductGroup(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(productGroupRelationLabel, rel.getProductGroup(), "Product Group");
                }
            } catch (Exception ex) {
                importTracker.logException(productGroupRelationLabel, rel.getProductGroup(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importProductSubGroupRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToProductSubgroup.class, productSubGroupRelationLabel, importTracker);
        for (ChTypeToProductSubgroup rel : chTypeMigrationDTO.getChTypeToProductSubgroupList()) {
            try {
                RecordAndStatus<ChProductSubgroup> recordAndStatus = importTracker.getRecordMapForImport().getChProductSubgroupMap().get(rel.getProductSubgroup());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setChTypeToProdSubgroupPk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(productSubGroupRelationLabel, rel.getProductSubgroup(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(productSubGroupRelationLabel, rel.getProductSubgroup(), "Product Sub Group");
                }
            } catch (Exception ex) {
                importTracker.logException(productSubGroupRelationLabel, rel.getProductSubgroup(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importProgramCodeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToProgramCode.class, programCodeRelationLabel, importTracker);
        for (ChTypeToProgramCode rel : chTypeMigrationDTO.getChTypeToProgramCodeList()) {
            try {
                RecordAndStatus<GProgramCode> recordAndStatus = importTracker.getRecordMapForImport().getProgramCodeMap().get(rel.getProgramCode());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setChTypeToProgramCodePk(0);
                    rel.setBusinessUnit(chType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    chTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(programCodeRelationLabel, rel.getProgramCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(programCodeRelationLabel, rel.getProgramCode(), "Program Code");
                }
            } catch (Exception ex) {
                importTracker.logException(programCodeRelationLabel, rel.getProgramCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}