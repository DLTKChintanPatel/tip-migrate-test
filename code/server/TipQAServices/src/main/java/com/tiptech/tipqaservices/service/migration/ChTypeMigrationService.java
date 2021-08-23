// LINT_TAG B293ED464CA40982A73CECFFA1994C68737CDD4BBB0C3269CA887B8A0EF9F276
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

        Set<String> newChTypes = chTypes.stream().filter(type -> !exportTracker.getChTypeSet().contains(type)).collect(Collectors.toSet());
        if (!newChTypes.isEmpty()) {
            try {
                List<String> newChTypesList = new ArrayList<>(newChTypes);
                exportTracker.getChTypeSet().addAll(newChTypesList);

                List<ChType> chTypeList = chTypeDAO.getChTypeList(new ArrayList<>(chTypes), businessUnitList, "A");
                // TODO:: Export NC TYPE
                mapNotifcationTempltAndExport(resultantMigrationDTO, exportTracker, chTypeList, businessUnitList);
                mapManufacturerAndExport(resultantMigrationDTO, exportTracker, chTypeList, businessUnitList);
                mapEventLocationAndExport(resultantMigrationDTO, exportTracker, chTypeList, businessUnitList);
                mapChSourceCodeAndExport(resultantMigrationDTO, exportTracker, chTypeList, businessUnitList);

                Map<String, List<ChTypeCaTypeRel>> caTypeRelMap = getCaTypeRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChTypeToCause>> causeRelMap = getCauseRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChTypeToSource>> sourceRelMap = getChSourceRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChTypeToComplaint>> complaintRelMap = getComplaintRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChTypeRptTypeRel>> processReportMap = getProcessReportRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChTypeToProductGroup>> productGroupRelMap = getProductGroupRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChTypeToProductSubgroup>> productSubGroupRelMap = getProductSubGroupRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChTypeToProgramCode>> programCodeRelMap = getProgramCodeRelMap(resultantMigrationDTO, exportTracker, newChTypesList, businessUnitList);
                Map<String, List<ChApprovals>> approvalsRelMap = getApprovalGroupRelMap(resultantMigrationDTO, exportTracker, chTypeList, businessUnitList);

                for (ChType chType : chTypeList) {
                    ChTypeMigrationDTO dto = new ChTypeMigrationDTO();
                    dto.setChType(chType);
                    dto.setChTypeCaTypeRelList(caTypeRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChTypeToCauseList(causeRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChTypeToSourceList(sourceRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChTypeToComplaintList(complaintRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChTypeRptTypeRelList(processReportMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChTypeToProductGroupList(productGroupRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChTypeToProductSubgroupList(productSubGroupRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChTypeToProgramCodeList(programCodeRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    dto.setChApprovalsList(approvalsRelMap.getOrDefault(chType.getChType(), new ArrayList<>()));
                    customElementMigrationService.populateUiLayoutInMigrationDTO(
                            resultantMigrationDTO,
                            exportTracker,
                            dto,
                            chType.getChType(),
                            chType.getChTypeKey(),
                            chType.getTypeRev(),
                            chType.getTypeRev(),
                            "CH",
                            screensForUILayout,
                            chType.getBusinessUnit(),
                            businessUnitList
                    );
                    dto.setChTypeCommentText(memoService.getMemoTextHtml(chType.getCommentsMtsn(), "CH", "A", chType.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, chType.getAttachmentGrp(), "CH", chType.getBusinessUnit());
                    resultantMigrationDTO.getChTypeList().add(dto);
                    exportTracker.logExportSuccess(recordType, chType.getChType());
                    newChTypes.remove(chType.getChType());
                }
                for (String type : newChTypes) {
                    exportTracker.logExportFailure(recordType, type, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newChTypes), ex);
                throw ex;
            }
        }
    }

    private void mapNotifcationTempltAndExport(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                               List<ChType> chTypes, List<String> businessUnitList) {
        Set<String> templates = new HashSet<>();
        for (ChType chType : chTypes) {
            templates.add(chType.getChTypeExt().getNotiTempltReassigned());
            templates.add(chType.getChTypeExt().getNotiTempltEscalation());
            templates.add(chType.getChTypeExt().getNotiTempltWarnUser());
        }
        notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templates, "CH", businessUnitList);
    }

    private void mapManufacturerAndExport(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                               List<ChType> chTypes, List<String> businessUnitList) {
        gManufacturerMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                "CH",
                chTypes.stream().map(ChType::getDfltManufactureSite).collect(Collectors.toSet()),
                businessUnitList
        );
    }

    private void mapEventLocationAndExport(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                           List<ChType> chTypes, List<String> businessUnitList) {
        chEventLocationMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                chTypes.stream().map(ChType::getDfltEventLocation).collect(Collectors.toSet()),
                businessUnitList
        );
    }

    private void mapChSourceCodeAndExport(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                           List<ChType> chTypes, List<String> businessUnitList) {
        chSourceMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                chTypes.stream().map(ChType::getDfltSourceCode).collect(Collectors.toSet()),
                businessUnitList
        );
    }

    private Map<String, List<ChTypeCaTypeRel>> getCaTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                          List<String> chTypes, List<String> businessUnitList) throws SQLException {
        List<ChTypeCaTypeRel> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeCaTypeRel.class);
        caTypeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeCaTypeRel::getCaType).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeCaTypeRel::getChType);
    }

    private Map<String, List<ChTypeToCause>> getCauseRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                               List<String> chTypes, List<String> businessUnitList) {
        List<ChTypeToCause> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToCause.class);
        gCauseCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                "CH",
                list.stream().map(ChTypeToCause::getCauseCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeToCause::getChType);
    }

    private Map<String, List<ChTypeToSource>> getChSourceRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                            List<String> chTypes, List<String> businessUnitList) {
        List<ChTypeToSource> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToSource.class);
        chSourceMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToSource::getSourceCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeToSource::getChType);
    }

    private Map<String, List<ChTypeToComplaint>> getComplaintRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                    List<String> chTypes, List<String> businessUnitList) {
        List<ChTypeToComplaint> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToComplaint.class);
        gComplaintCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                "CH",
                list.stream().map(ChTypeToComplaint::getComplaintCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeToComplaint::getChType);
    }

    private Map<String, List<ChTypeRptTypeRel>> getProcessReportRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                    List<String> chTypes, List<String> businessUnitList) {
        List<ChTypeRptTypeRel> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeRptTypeRel.class);
        chProcessReportMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeRptTypeRel::getChRptType).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeRptTypeRel::getChType);
    }

    private Map<String, List<ChTypeToProductGroup>> getProductGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                          List<String> chTypes, List<String> businessUnitList) {
        List<ChTypeToProductGroup> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToProductGroup.class);
        chProductGroupMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToProductGroup::getProductGroup).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeToProductGroup::getChType);
    }

    private Map<String, List<ChTypeToProductSubgroup>> getProductSubGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                             List<String> chTypes, List<String> businessUnitList) {
        List<ChTypeToProductSubgroup> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToProductSubgroup.class);
        chProductSubgroupMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToProductSubgroup::getProductSubgroup).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeToProductSubgroup::getChType);
    }

    private Map<String, List<ChTypeToProgramCode>> getProgramCodeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                                List<String> chTypes, List<String> businessUnitList) {
        List<ChTypeToProgramCode> list = chTypeDAO.getChTypeRelData(chTypes, businessUnitList, ChTypeToProgramCode.class);
        gProgramCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(ChTypeToProgramCode::getProgramCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, ChTypeToProgramCode::getChType);
    }

    private Map<String, List<ChApprovals>> getApprovalGroupRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                List<ChType> chTypes, List<String> businessUnitList) {
        List<ChApprovals> list = chTypeDAO.getChTypeRelData(
                chTypes.stream().map(ChType::getChType).collect(Collectors.toList()),
                businessUnitList,
                ChApprovals.class
        );
        Set<String> approvalGroups = list.stream().map(ChApprovals::getGroupId).collect(Collectors.toSet());
        approvalGroups.addAll(chTypes.stream().map(ChType::getTypeAdmin).collect(Collectors.toSet()));
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
        return ListUtils.groupList(list, ChApprovals::getChType);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChTypeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();

            List<ChTypeMigrationDTO> chTypeMigrationDTOList = resultantMigrationDTO.getChTypeList();
            List<String> types = chTypeMigrationDTOList.stream().map(ChTypeMigrationDTO::getChType).map(ChType::getChType).collect(Collectors.toList());
            Map<String, ChType> existingChTypeMap = ListUtils.listToMap(chTypeDAO.getChTypeList(types, businessUnitList, "A"), ChType::getChType);
            Map<String, RecordIdentityInfo> maxRevMap = chTypeDAO.getMaxRevChTypeIdentity(types, businessUnitList);
            importChildEntityRecords(importTracker, resultantMigrationDTO);

            try {
                for (ChTypeMigrationDTO chTypeMigrationDTO : chTypeMigrationDTOList) {
                    importSingleType(importTracker, resultantMigrationDTO, chTypeMigrationDTO, currentDate, existingChTypeMap, maxRevMap);
                }
            } catch (Exception ex) {
                importTracker.getMigrationLoggerService().error("Error occurred while processing CH types", ex);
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
            // TODO: Import NC TYPE
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    private void importSingleType(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, ChTypeMigrationDTO chTypeMigrationDTO,
                                  Date currentDate, Map<String, ChType> existingChTypeMap,  Map<String, RecordIdentityInfo> maxRevMap) {

        RecordAndStatus<ChTypeMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getChTypeMap(),
                getKey(chTypeMigrationDTO),
                chTypeMigrationDTO
        );
        ChType previousRecord = existingChTypeMap.get(chTypeMigrationDTO.getChType().getChType());
        RecordIdentityInfo revInfo = maxRevMap.getOrDefault(chTypeMigrationDTO.getChType().getChType(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(previousRecord != null, importTracker);

        if (!isNull(operationType)) {
            try {
                importCaTypeRecord(importTracker, chTypeMigrationDTO, currentDate, previousRecord, revInfo, operationType);
                importApprovalGroupRels(importTracker, chTypeMigrationDTO);
                importCaTypeRels(importTracker, chTypeMigrationDTO);
                importCauseCodeRels(importTracker, chTypeMigrationDTO);
                importChSourceRels(importTracker, chTypeMigrationDTO);
                importComplaintCodeRels(importTracker, chTypeMigrationDTO);
                importProcessReportRels(importTracker, chTypeMigrationDTO);
                importProductGroupRels(importTracker, chTypeMigrationDTO);
                importProductSubGroupRels(importTracker, chTypeMigrationDTO);
                importProgramCodeRels(importTracker, chTypeMigrationDTO);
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
                importTracker.logException(recordType, chTypeMigrationDTO.getChType().getChType(), ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                ex.printStackTrace();
            }
        } else {
            importTracker.logDuplicate(recordType, chTypeMigrationDTO.getChType().getChType());
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importCaTypeRecord(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO, Date currentDate, ChType previousRecord,
                                    RecordIdentityInfo revInfo, ImportTracker.OPERATION_TYPE operationType) throws IOException {

        ChType chType = chTypeMigrationDTO.getChType();
        String srcBusinessUnit = chType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            if (!isNull(previousRecord)) {
                previousRecord.setRStatus("I");
                previousRecord.setDateRevised(currentDate);
                previousRecord.setWhoModified(userInfo.getLoginId());
                chTypeDAO.saveOrUpdate(previousRecord);
            }
            chType.setTypeRev(revInfo.getRevision() + 1);
            chType.setChTypeKey(revInfo.getTypeKey());
            chType.setBusinessUnit(revInfo.getBusinessUnit());
        } else {
            chType.setTypeRev(1);
            chType.setChTypeKey(zGlobalIdDAO.getNextId("CH_TYPE_KEY"));
            chType.setBusinessUnit(userInfo.getBusinessUnit());
        }
        chType.setChTypePk(0);
        chType.setDateRevised(currentDate);
        chType.setWhoModified(userInfo.getLoginId());
        chType.setTypeAdmin(validateImportedRecord(importTracker.getRecordMapForImport().getApprovalGroupsMap(), chType.getTypeAdmin(), chType.getTypeAdmin()));
        chType.setDfltManufactureSite(validateImportedRecord(importTracker.getRecordMapForImport().getManufacturerMap(), chType.getDfltManufactureSite(), chType.getDfltManufactureSite()));
        chType.setDfltEventLocation(validateImportedRecord(importTracker.getRecordMapForImport().getChEventLocationMap(), chType.getDfltEventLocation(), chType.getDfltEventLocation()));
        chType.setDfltSourceCode(validateImportedRecord(importTracker.getRecordMapForImport().getChSourceMap(), chType.getDfltSourceCode(), chType.getDfltSourceCode()));
        // TODO: Validate NC Type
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

        chTypeDAO.saveObject(chType);
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "CH"), template);
    }

    private void importApprovalGroupRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChApprovals.class);
        for (ChApprovals rel : chTypeMigrationDTO.getChApprovalsList()) {
            RecordAndStatus<GApprGroups> recordAndStatus = importTracker.getRecordMapForImport().getApprovalGroupsMap().get(rel.getGroupId());
            if (!isNull(recordAndStatus) && recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL) {
                rel.setChApprovalsPk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importCaTypeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeCaTypeRel.class);
        for (ChTypeCaTypeRel rel : chTypeMigrationDTO.getChTypeCaTypeRelList()) {
           if (importedRecordPassed(importTracker.getRecordMapForImport().getCaTypeMap(), rel.getCaType())) {
                rel.setChTypeCaTypeRelPk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importCauseCodeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToCause.class);
        for (ChTypeToCause rel : chTypeMigrationDTO.getChTypeToCauseList()) {
            RecordAndStatus<GCauseCodes> recordAndStatus = importTracker.getRecordMapForImport().getCauseCodeMap().get(rel.getCauseCode());
            if (!isNull(recordAndStatus) && recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL) {
                rel.setChTypeToCausePk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importChSourceRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToSource.class);
        for (ChTypeToSource rel : chTypeMigrationDTO.getChTypeToSourceList()) {
            RecordAndStatus<ChSource> recordAndStatus = importTracker.getRecordMapForImport().getChSourceMap().get(rel.getSourceCode());
            if (!isNull(recordAndStatus) && recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL) {
                rel.setChTypeToSourcePk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importComplaintCodeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToComplaint.class);
        for (ChTypeToComplaint rel : chTypeMigrationDTO.getChTypeToComplaintList()) {
            RecordAndStatus<GComplaintCode> recordAndStatus = importTracker.getRecordMapForImport().getComplaintCodeMap().get(rel.getComplaintCode());
            if (!isNull(recordAndStatus) && recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL) {
                rel.setChTypeToComplaintPk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importProcessReportRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeRptTypeRel.class);
        for (ChTypeRptTypeRel rel : chTypeMigrationDTO.getChTypeRptTypeRelList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getChProcessReportMap(), rel.getChRptType())) {
                rel.setChTypeRptTypeRelPk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importProductGroupRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToProductGroup.class);
        for (ChTypeToProductGroup rel : chTypeMigrationDTO.getChTypeToProductGroupList()) {
            RecordAndStatus<ChProductGroup> recordAndStatus = importTracker.getRecordMapForImport().getChProductGroupMap().get(rel.getProductGroup());
            if (!isNull(recordAndStatus) && recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL) {
                rel.setChTypeToProductGroupPk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importProductSubGroupRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToProductSubgroup.class);
        for (ChTypeToProductSubgroup rel : chTypeMigrationDTO.getChTypeToProductSubgroupList()) {
            RecordAndStatus<ChProductSubgroup> recordAndStatus = importTracker.getRecordMapForImport().getChProductSubgroupMap().get(rel.getProductSubgroup());
            if (!isNull(recordAndStatus) && recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL) {
                rel.setChTypeToProdSubgroupPk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importProgramCodeRels(ImportTracker importTracker, ChTypeMigrationDTO chTypeMigrationDTO) {
        ChType chType = chTypeMigrationDTO.getChType();
        chTypeDAO.deleteChTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), chType.getChType(), "chType", ChTypeToProgramCode.class);
        for (ChTypeToProgramCode rel : chTypeMigrationDTO.getChTypeToProgramCodeList()) {
            RecordAndStatus<GProgramCode> recordAndStatus = importTracker.getRecordMapForImport().getProgramCodeMap().get(rel.getProgramCode());
            if (!isNull(recordAndStatus) && recordAndStatus.getStatus() != MigrationEnums.MigrationStatus.FAIL) {
                rel.setChTypeToProgramCodePk(0);
                rel.setBusinessUnit(chType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                chTypeDAO.saveOrUpdate(rel);
            }
        }
    }
}