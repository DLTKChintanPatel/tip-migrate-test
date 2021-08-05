// LINT_TAG 645B6D7CB3D36D0A9DB98D73E5ED0755C7FD1A9B0B8F799013FFB19AF3EB5E7
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.CaTypeExt;
import com.tiptech.tipqadatamodel.domain.CaTypeFactoryCodeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeStdLnRel;
import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.CaTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "CaTypeMigrationService")
public class CaTypeMigrationService extends BaseMigrationService {
    final String recordType = "CA Type";
    final String ImportExportKeyForList = "caTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "caIdentification",
            "caCauseCorrectiveAction",
            "caDiscrepancy",
            "caFollowUp",
            "caClosure");


    @Autowired
    CaTypeDAO caTypeDAO;

    @Autowired
    GProcessCodeMigrationService gProcessCodeMigrationService;

    @Autowired
    GStandardTextMigrationService gStandardTextMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    GCategoryMigrationService gCategoryMigrationService;

    @Autowired
    GCauseCodeMigrationService gCauseCodeMigrationService;

    @Autowired
    GCaCodeMigrationService gCaCodeMigrationService;

    @Autowired
    GDefectLocationMigrationService gDefectLocationMigrationService;

    @Autowired
    GFactoryCodeMigrationService gFactoryCodeMigrationService;

    @Autowired
    CaTaskPlanTemplateMigrationService caTaskPlanTemplateMigrationService;
    
    @Autowired
    CaProcessReportMigrationService caProcessReportMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;


    public static String getKey(CaTypeMigrationDTO caType) {
        return caType.getCaType().getType();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> caTypes, List<String> businessUnitList) throws SQLException {
        Set<String> newCaTypes = caTypes.stream().filter(type -> !exportTracker.getCaTypeSet().contains(type)).collect(Collectors.toSet());
        if (!newCaTypes.isEmpty()) {
            try {
                List<String> newCaTypeList = new ArrayList<>(newCaTypes);
                exportTracker.getCaTypeSet().addAll(newCaTypes);

                List<CaType> caTypeList = caTypeDAO.getCaTypeListByTypes(newCaTypeList, businessUnitList);
                mapApprovalGrpsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
                mapProcessCodesAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
                mapStandardTextsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
                mapNotifcationsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);

                Map<String, List<CaApprovals>> caApprovalRelations = getCaApprovalsRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeCategoryCdRel>> caCategoryRelations = getCategoryCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeCcCdRel>> caCauseCodeRelations = getCauseCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeCaCdRel>> caCorrectiveActionRelations = getCorrectiveActionRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeDefectLocationRel>> caDefectLocationRelations = getDefectLocationRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeFactoryCodeRel>> caFactoryCodeRelations = getFactoryCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeProcessCdRel>> caProcessCodeRelations = getProcessCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeStdLnRel>> caStandardTextRelations = getStandardTextRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeTaskPlanTemplate>> caTaskPlanTempRelations = getTaskPlanTempRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeRptTypeRel>> caReportTypeRelations = getReportTypeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);

                for (CaType caType : caTypeList) {
                    CaTypeMigrationDTO caTypeMigrationDTO = new CaTypeMigrationDTO();
                    if (isNull(caType.getCaTypeExt())) {
                        caType.setCaTypeExt(getDefaultCaTypeExt(caType));
                    }
                    caTypeMigrationDTO.setCaType(caType);
                    caTypeMigrationDTO.setCaTypeApprovalsList(caApprovalRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeCategoryCodeList(caCategoryRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeCauseCodeList(caCauseCodeRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeCorrectCodeList(caCorrectiveActionRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeDefectLocationList(caDefectLocationRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeFactoryCodeList(caFactoryCodeRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeProcessCodeList(caProcessCodeRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeStandardTextList(caStandardTextRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeTaskPlanTemplateList(caTaskPlanTempRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    caTypeMigrationDTO.setCaTypeReportList(caReportTypeRelations.getOrDefault(caType.getType(), new ArrayList<>()));
                    customElementMigrationService.populateUiLayoutInMigrationDTO(
                            resultantMigrationDTO,
                            exportTracker,
                            caTypeMigrationDTO,
                            caType.getType(),
                            caType.getCaTypePk(),
                            caType.getTypeRev(),
                            caType.getTypeRev(),
                            "CA",
                            screensForUILayout,
                            caType.getBusinessUnit(),
                            businessUnitList);

                    caTypeMigrationDTO.setCaTypeCommentText(memoService.getMemoTextHtml(caType.getCommentsMtsn(), "CA", "A", caType.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, caType.getAttachmentGrp(), "CA", caType.getBusinessUnit());
                    resultantMigrationDTO.getCaTypeList().add(caTypeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, caType.getType());
                    newCaTypes.remove(caType.getType());
                }
                for (String type : newCaTypes) {
                    exportTracker.logExportFailure(recordType, type, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newCaTypes), ex);
                throw ex;
            }
        }
    }

    private CaTypeExt getDefaultCaTypeExt(CaType caType) {
        CaTypeExt caTypeExt = new CaTypeExt();
        caTypeExt.setTypeCode(caType.getType());
        caTypeExt.setTypeRev(caType.getTypeRev());
        caTypeExt.setCaTypePk(caTypeExt.getCaTypePk());
        caTypeExt.setBusinessUnit(caType.getBusinessUnit());
        return caTypeExt;
    }

    private void mapApprovalGrpsAndExport(ResultantMigrationDTO resultantMigrationDTO,
                                          ExportTracker exportTracker, List<CaType> caTypeList, List<String> businessUnitList) {

        Set<String> grps = new HashSet<>();
        for (CaType type : caTypeList) {
            grps.add(type.getWcaAssignmnt());
            grps.add(type.getFlwAssignmnt());
            grps.add(type.getWaitClsAssignmnt());
        }
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(grps), businessUnitList);
    }

    private void mapProcessCodesAndExport(ResultantMigrationDTO resultantMigrationDTO,
                                             ExportTracker exportTracker, List<CaType> caTypeList, List<String> businessUnitList) {
        Set<String> processCodes = caTypeList.stream().map(CaType::getForceProcessDis).collect(Collectors.toSet());
        gProcessCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", processCodes, businessUnitList);
    }

    private void mapStandardTextsAndExport(ResultantMigrationDTO resultantMigrationDTO,
                                           ExportTracker exportTracker, List<CaType> caTypeList, List<String> businessUnitList) {
        Set<String> standardTexts = new HashSet<>();
        for (CaType caType : caTypeList) {
            standardTexts.add(caType.getCaTypeExt().getDiscrepancyDesc());
            standardTexts.add(caType.getCaTypeExt().getFollowUpDesc());
        }
        gStandardTextMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", standardTexts, businessUnitList);
    }

    private void mapNotifcationsAndExport(ResultantMigrationDTO resultantMigrationDTO,
                                          ExportTracker exportTracker, List<CaType> caTypeList, List<String> businessUnitList) {
        Set<String> notificationTemplates = new HashSet<>();
        for (CaType caType : caTypeList) {
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltWarnUser());
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltAssigned());
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltReassigned());
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltEscalation());
        }
        notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "CA", businessUnitList);
    }

    private Map<String, List<CaApprovals>> getCaApprovalsRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaApprovals> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaApprovals.class);
        if (!relations.isEmpty()) {
            List<String> approvalGrps = relations.stream().map(CaApprovals::getGroupId).collect(Collectors.toList());
            approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, approvalGrps, businessUnitList);
        }
        return ListUtils.groupList(relations, CaApprovals::getCaType);
    }

    private Map<String, List<CaTypeCategoryCdRel>> getCategoryCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeCategoryCdRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeCategoryCdRel.class);
        if (!relations.isEmpty()) {
            Set<String> categoryCodes = relations.stream().map(CaTypeCategoryCdRel::getCaCategory).collect(Collectors.toSet());
            gCategoryMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", categoryCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeCategoryCdRel::getCaType);
    }

    private Map<String, List<CaTypeCcCdRel>> getCauseCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                         ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeCcCdRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeCcCdRel.class);
        if (!relations.isEmpty()) {
            Set<String> causeCodes = relations.stream().map(CaTypeCcCdRel::getCauseCode).collect(Collectors.toSet());
            gCauseCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", causeCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeCcCdRel::getCaType);
    }

    private Map<String, List<CaTypeCaCdRel>> getCorrectiveActionRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeCaCdRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeCaCdRel.class);
        if (!relations.isEmpty()) {
            Set<String> correctCodes = relations.stream().map(CaTypeCaCdRel::getCorrectCode).collect(Collectors.toSet());
            gCaCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", correctCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeCaCdRel::getCaType);
    }

    private Map<String, List<CaTypeDefectLocationRel>> getDefectLocationRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                       ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeDefectLocationRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeDefectLocationRel.class);
        if (!relations.isEmpty()) {
            Set<String> defectLocations = relations.stream().map(CaTypeDefectLocationRel::getDefectLocation).collect(Collectors.toSet());
            gDefectLocationMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", defectLocations, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeDefectLocationRel::getCaType);
    }

    private Map<String, List<CaTypeFactoryCodeRel>> getFactoryCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                               ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeFactoryCodeRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeFactoryCodeRel.class);
        if (!relations.isEmpty()) {
            Set<String> factoryCodes = relations.stream().map(CaTypeFactoryCodeRel::getFactoryCode).collect(Collectors.toSet());
            gFactoryCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", factoryCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeFactoryCodeRel::getCaType);
    }

    private Map<String, List<CaTypeProcessCdRel>> getProcessCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                         ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeProcessCdRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeProcessCdRel.class);
        if (!relations.isEmpty()) {
            Set<String> processCodes = relations.stream().map(CaTypeProcessCdRel::getProcessCode).collect(Collectors.toSet());
            gProcessCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", processCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeProcessCdRel::getCaType);
    }

    private Map<String, List<CaTypeStdLnRel>> getStandardTextRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                       ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeStdLnRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeStdLnRel.class);
        if (!relations.isEmpty()) {
            Set<String> standardTexts = relations.stream().map(CaTypeStdLnRel::getMessagenum).collect(Collectors.toSet());
            gStandardTextMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", standardTexts, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeStdLnRel::getCaType);
    }

    private Map<String, List<CaTypeTaskPlanTemplate>> getTaskPlanTempRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                    ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeTaskPlanTemplate> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeTaskPlanTemplate.class);
        if (!relations.isEmpty()) {
            Set<String> templateNames = relations.stream().map(CaTypeTaskPlanTemplate::getTemplateName).collect(Collectors.toSet());
            caTaskPlanTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeTaskPlanTemplate::getCaType);
    }

    private Map<String, List<CaTypeRptTypeRel>> getReportTypeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                            ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeRptTypeRel> relations = caTypeDAO.getCaTypeRelDataByCaTypes(caTypes, businessUnitList, CaTypeRptTypeRel.class);
        if (!relations.isEmpty()) {
            Set<String> reportTypes = relations.stream().map(CaTypeRptTypeRel::getCaRptType).collect(Collectors.toSet());
            caProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, reportTypes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeRptTypeRel::getCaType);
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(migrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            approvalGroupMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gCategoryMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gCauseCodeMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gCaCodeMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gDefectLocationMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gFactoryCodeMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gProcessCodeMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gStandardTextMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            caTaskPlanTemplateMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            caProcessReportMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getCaTypeList())
                && !resultantMigrationDTO.getCaTypeList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            List<CaTypeMigrationDTO> caTypeMigrationDTOList = resultantMigrationDTO.getCaTypeList();
            List<String> types = caTypeMigrationDTOList.stream().map(CaTypeMigrationDTO::getCaType).map(CaType::getType).collect(Collectors.toList());
            Map<String, RecordIdentityInfo> pkMap = caTypeDAO.getCaTypeIdentityInfo(types, importTracker.getConfiguration().getBusinessUnitList());
            Map<String, RecordIdentityInfo> typeRevAndBuMap = caTypeDAO.getCaTypeHistIdentityInfo(types, importTracker.getConfiguration().getBusinessUnitList());
            importChildEntityRecords(importTracker, resultantMigrationDTO);

            try {
                for (CaTypeMigrationDTO caTypeMigrationDTO : caTypeMigrationDTOList) {
                    importSingleType(importTracker, resultantMigrationDTO, caTypeMigrationDTO, currentDate, pkMap, typeRevAndBuMap);
                }
            } catch (Exception ex) {
                importTracker.getMigrationLoggerService().error("Error occurred while processing CA types", ex);
            }
        }
    }

    private void importSingleType(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, CaTypeMigrationDTO caTypeMigrationDTO,
                                  Date currentDate, Map<String, RecordIdentityInfo> pkMap, Map<String, RecordIdentityInfo> typeRevAndBuMap) {

        RecordAndStatus<CaTypeMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getCaTypeMap(),
                getKey(caTypeMigrationDTO),
                caTypeMigrationDTO);

        RecordIdentityInfo pkInfo = pkMap.getOrDefault(caTypeMigrationDTO.getCaType().getType(), null);
        RecordIdentityInfo revInfo = typeRevAndBuMap.getOrDefault(caTypeMigrationDTO.getCaType().getType(), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(pkInfo != null && pkInfo.getPk() > 0, importTracker);

        if (!isNull(operationType)) {
            try {
                importCaTypeRecord(importTracker, caTypeMigrationDTO, currentDate, pkInfo, revInfo, operationType);
                importApprovalGroupRels(importTracker, caTypeMigrationDTO, currentDate, operationType);
                importCategoryCodeRels(importTracker, caTypeMigrationDTO, operationType);
                importCauseCodeRels(importTracker, caTypeMigrationDTO, operationType);
                importCorrectiveActionRels(importTracker, caTypeMigrationDTO, operationType);
                importDefectLocationRels(importTracker, caTypeMigrationDTO, operationType);
                importFactoryCodeRels(importTracker, caTypeMigrationDTO, operationType);
                importProcessCodeRels(importTracker, caTypeMigrationDTO, operationType);
                importStandardTextRels(importTracker, caTypeMigrationDTO, operationType);
                importTaskPlanTempRels(importTracker, caTypeMigrationDTO, operationType);
                importReportTypeRels(importTracker, caTypeMigrationDTO, operationType);
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        caTypeMigrationDTO.getCaType().getType(),
                        caTypeMigrationDTO.getCaType().getCaTypePk(),
                        caTypeMigrationDTO.getCaType().getTypeRev(),
                        caTypeMigrationDTO.getCaType().getTypeRev(),
                        caTypeMigrationDTO.getCaType().getBusinessUnit(),
                        caTypeMigrationDTO.getCaType().getRevDate(),
                        caTypeMigrationDTO.getgUiCustomRecords(),
                        caTypeMigrationDTO.getgUiRecordsToElementsList(),
                        caTypeMigrationDTO.getgUiLayoutList(),
                        importTracker);

            } catch (Exception ex) {
                importTracker.logException(recordType, caTypeMigrationDTO.getCaType().getType(), ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                ex.printStackTrace();
            }
        } else {
            importTracker.logDuplicate(recordType, caTypeMigrationDTO.getCaType().getType());
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importCaTypeRecord(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, Date currentDate, RecordIdentityInfo pkInfo,
                                    RecordIdentityInfo revInfo, ImportTracker.OPERATION_TYPE operationType) throws IOException {

        CaType caType = caTypeMigrationDTO.getCaType();
        String srcBusinessUnit = caType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE && pkInfo != null) {
            caType.setCaTypePk(pkInfo.getPk());
            caType.setBusinessUnit(pkInfo.getBusinessUnit());
        } else {
            caType.setCaTypePk(0);
            caType.setBusinessUnit(importTracker.getConfiguration().getBusinessUnit());
        }
        caType.setRevDate(currentDate);
        caType.setWhoModified(userInfo.getLoginId());
        caType.setTypeRev(isNull(revInfo) ? 1 : revInfo.getRevision() + 1);
        caType.setForceProcessDis(validateImportedRecord(importTracker.getRecordMapForImport().getProcessCodesMap(),
                caType.getForceProcessDis(), caType.getForceProcessDis()));
        caType.setWcaAssignmnt(validateImportedRecord(importTracker.getRecordMapForImport().getApprovalGroupsMap(),
                caType.getWcaAssignmnt(), caType.getWcaAssignmnt()));
        caType.setFlwAssignmnt(validateImportedRecord(importTracker.getRecordMapForImport().getApprovalGroupsMap(),
                caType.getFlwAssignmnt(), caType.getFlwAssignmnt()));
        caType.setWaitClsAssignmnt(validateImportedRecord(importTracker.getRecordMapForImport().getApprovalGroupsMap(),
                caType.getWaitClsAssignmnt(), caType.getWaitClsAssignmnt()));
        caType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, caType.getAttachmentGrp(), "CA", srcBusinessUnit));
        caType.setCommentsMtsn(memoService.saveMemoHtml("CA", caType.getBusinessUnit(), caTypeMigrationDTO.getCaTypeCommentText(), 0L));

        CaTypeExt ext = caType.getCaTypeExt();
        if (!isNull(ext)) {
            ext.setCaType(caType);
            ext.setCaTypePk(caType.getCaTypePk());
            ext.setTypeRev(caType.getTypeRev());
            ext.setBusinessUnit(caType.getBusinessUnit());
            ext.setNotiTempltEscalation(validateNotificationTemplate(ext.getNotiTempltEscalation(), importTracker));
            ext.setNotiTempltAssigned(validateNotificationTemplate(ext.getNotiTempltAssigned(), importTracker));
            ext.setNotiTempltReassigned(validateNotificationTemplate(ext.getNotiTempltReassigned(), importTracker));
            ext.setNotiTempltWarnUser(validateNotificationTemplate(ext.getNotiTempltWarnUser(), importTracker));
            ext.setDiscrepancyDesc(validateImportedRecord(importTracker.getRecordMapForImport().getStandardTextMap(), ext.getDiscrepancyDesc(), ext.getDiscrepancyDesc()));
            ext.setFollowUpDesc(validateImportedRecord(importTracker.getRecordMapForImport().getStandardTextMap(), ext.getFollowUpDesc(), ext.getFollowUpDesc()));
        }
        caTypeDAO.updateSaveCaTypeRecord(caType, caType.getCaTypePk() == 0);
        importTracker.logSaveSuccessful(recordType, caType.getType(), operationType);
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "CA"), template);
    }

    private void importApprovalGroupRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, Date currentDate, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaApprovals.class);
        }
        for (CaApprovals rel : caTypeMigrationDTO.getCaTypeApprovalsList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getApprovalGroupsMap(), rel.getGroupId())) {
                rel.setCaApprovalsPk(0);
                rel.setDateModified(currentDate);
                rel.setWhoModified(userInfo.getLoginId());
                rel.setBusinessUnit(caType.getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importCategoryCodeRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeCategoryCdRel.class);
        }
        for (CaTypeCategoryCdRel rel : caTypeMigrationDTO.getCaTypeCategoryCodeList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getCategoryCodeMap(), rel.getCaCategory())) {
                RecordAndStatus<GCategory> recordAndStatus = importTracker.getRecordMapForImport().getCategoryCodeMap().get(rel.getCaCategory());
                rel.setCaTypeCategoryCdRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importCauseCodeRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeCcCdRel.class);
        }
        for (CaTypeCcCdRel rel : caTypeMigrationDTO.getCaTypeCauseCodeList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getCauseCodeMap(), rel.getCauseCode())) {
                RecordAndStatus<GCauseCodes> recordAndStatus = importTracker.getRecordMapForImport().getCauseCodeMap().get(rel.getCauseCode());
                rel.setCaTypeCcCdRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importCorrectiveActionRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeCaCdRel.class);
        }
        for (CaTypeCaCdRel rel : caTypeMigrationDTO.getCaTypeCorrectCodeList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getCorrectCodeMap(), rel.getCorrectCode())) {
                RecordAndStatus<GCaCode> recordAndStatus = importTracker.getRecordMapForImport().getCorrectCodeMap().get(rel.getCorrectCode());
                rel.setCaTypeCaCdRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importDefectLocationRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeDefectLocationRel.class);
        }
        for (CaTypeDefectLocationRel rel : caTypeMigrationDTO.getCaTypeDefectLocationList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getDefectLocationMap(), rel.getDefectLocation())) {
                RecordAndStatus<GDefectLocation> recordAndStatus = importTracker.getRecordMapForImport().getDefectLocationMap().get(rel.getDefectLocation());
                rel.setCaTypeDefectLocRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importFactoryCodeRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeFactoryCodeRel.class);
        }
        for (CaTypeFactoryCodeRel rel : caTypeMigrationDTO.getCaTypeFactoryCodeList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getFactoryCodeMap(), rel.getFactoryCode())) {
                RecordAndStatus<GFactoryCode> recordAndStatus = importTracker.getRecordMapForImport().getFactoryCodeMap().get(rel.getFactoryCode());
                rel.setCaTypeFactoryCodeRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importProcessCodeRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeProcessCdRel.class);
        }
        for (CaTypeProcessCdRel rel : caTypeMigrationDTO.getCaTypeProcessCodeList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getProcessCodesMap(), rel.getProcessCode())) {
                RecordAndStatus<GProcessCodes> recordAndStatus = importTracker.getRecordMapForImport().getProcessCodesMap().get(rel.getProcessCode());
                rel.setCaTypeProcessCdRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importStandardTextRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeStdLnRel.class);
        }
        for (CaTypeStdLnRel rel : caTypeMigrationDTO.getCaTypeStandardTextList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getStandardTextMap(), rel.getMessagenum())) {
                RecordAndStatus<GStandardText> recordAndStatus = importTracker.getRecordMapForImport().getStandardTextMap().get(rel.getMessagenum());
                rel.setCaTypeStdLnRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importTaskPlanTempRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeTaskPlanTemplate.class);
        }
        for (CaTypeTaskPlanTemplate rel : caTypeMigrationDTO.getCaTypeTaskPlanTemplateList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getCaTaskPlanTempMap(), rel.getTemplateName())) {
                rel.setCaTypeTaskPlanTemplatePk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }

    private void importReportTypeRels(ImportTracker importTracker, CaTypeMigrationDTO caTypeMigrationDTO, ImportTracker.OPERATION_TYPE operationType) {
        CaType caType = caTypeMigrationDTO.getCaType();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            caTypeDAO.deleteCaTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), caType.getType(), "caType", CaTypeRptTypeRel.class);
        }
        for (CaTypeRptTypeRel rel : caTypeMigrationDTO.getCaTypeReportList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getCaProcessReportMap(), rel.getCaRptType())) {
                rel.setCaTypeRptTypeRelPk(0);
                rel.setBusinessUnit(caType.getBusinessUnit());
                caTypeDAO.saveOrUpdate(rel);
            }
        }
    }
}
