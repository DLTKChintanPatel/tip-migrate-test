// LINT_TAG 6FAC7A0F93EF02599ED0381C415E1FD43EAF4963B61915540462556E202A5019
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeExt;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.NcTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.jsoup.Connection;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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

@Service(value = "NcTypeMigrationService")
public class NcTypeMigrationService extends BaseMigrationService {

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    final String recordType = "NC Type";
    final String ImportExportKeyForList = "ncTypeList";
    final String approvalGroupRelationLabel = "NC Type to ApprovalGroup Relation";
    final String taskPlanTemplateRelationLabel = "NC Type to TaskPlanTemplate Relation";
    final String reportTypeRelationLabel = "NC Type to ReportType Relation";
    final String causeCodeRelationLabel = "NC Type to CauseCode Relation";
    final String defectCodeRelationLabel = "NC Type to DefectCode Relation";
    final String dispCodeRelationLabel = "NC Type to DispCode Relation";
    final String caTypeRelationLabel = "NC Type to CaType Relation";
    final List<String> screensForUILayout = Arrays.asList(
            "ncIdentification",
            "ncDiscrepancy",
            "ncCauseCorrectiveAction",
            "ncDisposition",
            "ncClosure");

    @Autowired
    NcTypeDAO ncTypeDAO;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    GCauseCodeMigrationService gCauseCodeMigrationService;

    @Autowired
    GDispCodesMigrationService gDispCodesMigrationService;

    @Autowired
    GProcessCodeMigrationService gProcessCodeMigrationService;

    @Autowired
    GStandardTextMigrationService gStandardTextMigrationService;

    @Autowired
    NcTaskPlanTemplateMigrationService ncTaskPlanTemplateMigrationService;

    @Autowired
    NcProcessReportMigrationService ncProcessReportMigrationService;

    @Autowired
    CaTypeMigrationService caTypeMigrationService;

    @Autowired
    GDefectCodeMigrationService gDefectCodeMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;

    public static String getKey(NcTypeMigrationDTO dto) {
        return dto.getNcType().getTypeCode();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> ncTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, ncTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {

        Set<String> newNcTypes = ncTypes.stream().filter(type -> !exportTracker.getNcTypeSet().contains(type) && !StringHelper.isNullorEmpty(type)).collect(Collectors.toSet());
        if (!newNcTypes.isEmpty()) {
            try {
                List<String> newNcTypesList = new ArrayList<>(newNcTypes);
                exportTracker.getNcTypeSet().addAll(newNcTypesList);

                List<NcType> ncTypeList = ncTypeDAO.getNcTypeRelData(businessUnitList, newNcTypesList, "typeCode", NcType.class);
                mapAndExportChildData(resultantMigrationDTO, exportTracker, ncTypeList, businessUnitList);

                Map<String, List<NcApprovals>> approvalsRel = getApprovalsRelMap(resultantMigrationDTO, exportTracker, newNcTypesList, businessUnitList, isReadableSetup);
                Map<String, List<NcTypeTaskPlanTemplate>> taskPlanTempRel = getTaskPlanTempRelMap(resultantMigrationDTO, exportTracker, newNcTypesList, businessUnitList, isReadableSetup);
                Map<String, List<NcTypeCaTypeRel>> caTypeRel = getCaTypeRelMap(resultantMigrationDTO, exportTracker, newNcTypesList, businessUnitList, isReadableSetup);
                Map<String, List<NcTypeRptTypeRel>> reportTypeRel = getReportTypeRelMap(resultantMigrationDTO, exportTracker, newNcTypesList, businessUnitList, isReadableSetup);
                Map<String, List<NcTypeCcCdRel>> causeCodeRel = getCauseCodeRelMap(resultantMigrationDTO, exportTracker, newNcTypesList, businessUnitList, isReadableSetup);
                Map<String, List<NcTypDefCdRel>> defectCodeRel = getDefectCodeRelMap(resultantMigrationDTO, exportTracker, newNcTypesList, businessUnitList, isReadableSetup);
                Map<String, List<NcTypDisCdRel>> dispCodeRel = getDispCodeRelmap(resultantMigrationDTO, exportTracker, newNcTypesList, businessUnitList, isReadableSetup);

                for (NcType ncType : ncTypeList) {
                    NcTypeMigrationDTO dto = new NcTypeMigrationDTO();
                    dto.setNcType(ncType);

                    String mapKey = isReadableSetup ? ncType.getRecordBusinessUnitKey() : ncType.getTypeCode();
                    dto.setNcApprovalsList(approvalsRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setNcTaskPlanTemplateList(taskPlanTempRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setNcTypeCaTypeRelList(caTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setNcTypeRptTypeRelList(reportTypeRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setNcTypeCcCdRelList(causeCodeRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setNcTypDefCdRelList(defectCodeRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setNcTypDisCdRelList(dispCodeRel.getOrDefault(mapKey, new ArrayList<>()));

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(
                                resultantMigrationDTO,
                                exportTracker,
                                dto,
                                ncType.getTypeCode(),
                                ncType.getNcTypePk(),
                                ncType.getTypeRev(),
                                ncType.getTypeRev(),
                                "NC",
                                screensForUILayout,
                                ncType.getBusinessUnit(),
                                businessUnitList
                        );
                    }

                    dto.setNcTypeCommentText(memoService.getMemoTextHtml(ncType.getCommentsMtsn(), "NC", "A", ncType.getBusinessUnit()));
                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, ncType.getAttachmentGrp(), "NC", ncType.getBusinessUnit());
                    }
                    resultantMigrationDTO.getNcTypeList().add(dto);
                    exportTracker.logExportSuccess(recordType, ncType.getTypeCode());
                    newNcTypes.remove(ncType.getTypeCode());
                }
                for (String type : newNcTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newNcTypes, ex);
                throw ex;
            }
        }
    }

    private void mapAndExportChildData(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                       List<NcType> ncTypes, List<String> businessUnitList) throws SQLException {
        Set<String> templates = new HashSet<>();
        Set<String> dispCodes = new HashSet<>();
        Set<String> causeCodes = new HashSet<>();
        Set<String> processCodes = new HashSet<>();
        Set<String> standardTexts = new HashSet<>();
        Set<String> chilNcTypes = new HashSet<>();
        Set<String> approvalGroups = new HashSet<>();
        for (NcType ncType : ncTypes) {
            templates.add(ncType.getNcTypeExt().getNotiTempltReassigned());
            templates.add(ncType.getNcTypeExt().getNotiTempltEscalation());
            templates.add(ncType.getNcTypeExt().getNotiTempltWarnUser());
            templates.add(ncType.getNcTypeExt().getNotiTempltApproved());
            templates.add(ncType.getNcTypeExt().getNotiTempltAssigned());
            templates.add(ncType.getNcTypeExt().getNotiTempltTaskCompleted());
            dispCodes.add(ncType.getForceDisPre());
            dispCodes.add(ncType.getDfltDispMngDispCode());
            causeCodes.add(ncType.getForceCcPre());
            chilNcTypes.add(ncType.getChildDocType());
            processCodes.add(ncType.getForceProcessPre());
            standardTexts.add(ncType.getNcTypeExt().getDiscrepancyDesc());
            standardTexts.add(ncType.getNcTypeExt().getDispositionDesc());
            approvalGroups.add(ncType.getDfltSupvr());
            approvalGroups.add(ncType.getDfltApprGrpWca());
            approvalGroups.add(ncType.getDfltApprGrpWpd());
            approvalGroups.add(ncType.getDfltApprGrpWd());
            approvalGroups.add(ncType.getDfltApprGrpWcl());
        }
        notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templates, "NC", businessUnitList);
        gDispCodesMigrationService.exportBatch(resultantMigrationDTO, exportTracker, dispCodes, businessUnitList);
        gCauseCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "NC", causeCodes, businessUnitList);
        gProcessCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "NC", processCodes, businessUnitList);
        gStandardTextMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "NC", standardTexts, businessUnitList);
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
        exportBatch(resultantMigrationDTO, exportTracker, chilNcTypes, businessUnitList);
    }

    private Map<String, List<NcApprovals>> getApprovalsRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                              List<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup) {

        List<NcApprovals> list = ncTypeDAO.getNcTypeRelData(businessUnitList, ncTypes, "ncType", NcApprovals.class);
        Set<String> approvalGroups = new HashSet<>();
        Set<String> dispCodes = new HashSet<>();
        for (NcApprovals temp : list) {
            approvalGroups.add(temp.getApprovalGroup());
            dispCodes.add(temp.getDisposition());
        }
        gDispCodesMigrationService.exportBatch(resultantMigrationDTO, exportTracker, dispCodes, businessUnitList);
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? NcApprovals::getParentRecordBusinessUnitKey : NcApprovals::getNcType);
    }

    private Map<String, List<NcTypeTaskPlanTemplate>> getTaskPlanTempRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                            List<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup
                                                                            ) throws SQLException {

        List<NcTypeTaskPlanTemplate> list = ncTypeDAO.getNcTypeRelData(businessUnitList, ncTypes, "ncType", NcTypeTaskPlanTemplate.class);
        Set<String> templates = new HashSet<>();
        Set<String> dispCodes = new HashSet<>();
        for (NcTypeTaskPlanTemplate temp : list) {
            templates.add(temp.getTemplateName());
            dispCodes.add(temp.getDisposition());
        }
        gDispCodesMigrationService.exportBatch(resultantMigrationDTO, exportTracker, dispCodes, businessUnitList);
        ncTaskPlanTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templates, businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? NcTypeTaskPlanTemplate::getParentRecordBusinessUnitKey : NcTypeTaskPlanTemplate::getNcType);
    }

    private Map<String, List<NcTypeCaTypeRel>> getCaTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                               List<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {

        List<NcTypeCaTypeRel> list = ncTypeDAO.getNcTypeRelData(businessUnitList, ncTypes, "ncType", NcTypeCaTypeRel.class);
        Set<String> caTypes = list.stream().map(NcTypeCaTypeRel::getCaType).collect(Collectors.toSet());
        caTypeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, caTypes, businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? NcTypeCaTypeRel::getParentRecordBusinessUnitKey : NcTypeCaTypeRel::getNcType);
    }

    private Map<String, List<NcTypeRptTypeRel>> getReportTypeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                    List<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup) {

        List<NcTypeRptTypeRel> list = ncTypeDAO.getNcTypeRelData(businessUnitList, ncTypes, "ncType", NcTypeRptTypeRel.class);
        Set<String> reportTypes = list.stream().map(NcTypeRptTypeRel::getNcRptType).collect(Collectors.toSet());
        ncProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, reportTypes, businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? NcTypeRptTypeRel::getParentRecordBusinessUnitKey : NcTypeRptTypeRel::getNcType);
    }

    private Map<String, List<NcTypeCcCdRel>> getCauseCodeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                List<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup) {

        List<NcTypeCcCdRel> list = ncTypeDAO.getNcTypeRelData(businessUnitList, ncTypes, "ncType", NcTypeCcCdRel.class);
        Set<String> causeCodes = list.stream().map(NcTypeCcCdRel::getCauseCode).collect(Collectors.toSet());
        gCauseCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "NC", causeCodes, businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? NcTypeCcCdRel::getParentRecordBusinessUnitKey : NcTypeCcCdRel::getNcType);
    }

    private Map<String, List<NcTypDefCdRel>> getDefectCodeRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                 List<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup) {

        List<NcTypDefCdRel> list = ncTypeDAO.getNcTypeRelData(businessUnitList, ncTypes, "ncType", NcTypDefCdRel.class);
        Set<String> defectCodes = list.stream().map(NcTypDefCdRel::getDefectCode).collect(Collectors.toSet());
        gDefectCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(defectCodes), "NC", businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? NcTypDefCdRel::getParentRecordBusinessUnitKey : NcTypDefCdRel::getNcType);
    }

    private Map<String, List<NcTypDisCdRel>> getDispCodeRelmap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                               List<String> ncTypes, List<String> businessUnitList, boolean isReadableSetup) {

        List<NcTypDisCdRel> list = ncTypeDAO.getNcTypeRelData(businessUnitList, ncTypes, "ncType", NcTypDisCdRel.class);
        Set<String> dispCodes = list.stream().map(NcTypDisCdRel::getDisCode).collect(Collectors.toSet());
        gDispCodesMigrationService.exportBatch(resultantMigrationDTO, exportTracker, dispCodes, businessUnitList);
        return ListUtils.groupList(list, isReadableSetup ? NcTypDisCdRel::getParentRecordBusinessUnitKey : NcTypDisCdRel::getNcType);
    }

    public BaseDTO importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        BaseDTO response = new BaseDTO();
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getNcTypeList().isEmpty()) {
            GBusinessUnit userLoggedInBu = businessUnitDAO.getGBusinessUnit( userInfo.getBusinessUnit() );
            if ("T".equals(userLoggedInBu.getBuIsMasterBu())) {
                response.setMessage("NC_TYPES_CANNOT_BE_IMPORTED_TO_MASTER_BU");
                return response;
            }
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();

                List<NcTypeMigrationDTO> ncTypeMigrationDTOList = resultantMigrationDTO.getNcTypeList();
                List<String> types = ncTypeMigrationDTOList.stream().map(NcTypeMigrationDTO::getNcType).map(NcType::getTypeCode).collect(Collectors.toList());
                Map<String, NcType> existingNcTypeMap = ListUtils.listToMap(ncTypeDAO.getNcTypeRelData(businessUnitList, types, "typeCode", NcType.class), NcType::getTypeCode);
                Map<String, RecordIdentityInfo> maxRevMap = ncTypeDAO.getNcTypeHistIdentityInfo(types, businessUnitList);
                importChildEntityRecords(importTracker, resultantMigrationDTO);

                for (NcTypeMigrationDTO ncTypeMigrationDTO : ncTypeMigrationDTOList) {
                    importSingleType(importTracker, resultantMigrationDTO, ncTypeMigrationDTO, currentDate, existingNcTypeMap, maxRevMap);
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
        return response;
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(resultantMigrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            approvalGroupMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gCauseCodeMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gDefectCodeMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gStandardTextMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gProcessCodeMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gDispCodesMigrationService.importBatch(importTracker, resultantMigrationDTO);
            caTypeMigrationService.importBatch(importTracker, resultantMigrationDTO);
            ncProcessReportMigrationService.importBatch(importTracker, resultantMigrationDTO);
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleType(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, NcTypeMigrationDTO ncTypeMigrationDTO,
                                  Date currentDate, Map<String, NcType> existingNcTypeMap, Map<String, RecordIdentityInfo> maxRevMap) {
        importTracker.logProcessing(recordType, getKey(ncTypeMigrationDTO));
        RecordAndStatus<NcTypeMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getNcTypeMap(),
                getKey(ncTypeMigrationDTO),
                ncTypeMigrationDTO
        );

        NcType previousRecord = existingNcTypeMap.get(getKey(ncTypeMigrationDTO));
        RecordIdentityInfo revInfo = maxRevMap.getOrDefault(getKey(ncTypeMigrationDTO), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(previousRecord != null, importTracker);

        if (!isNull(operationType)) {
            try {
                importNcTypeRecord(importTracker, ncTypeMigrationDTO, currentDate, previousRecord, revInfo, operationType);
                importApprovalGroupRels(importTracker, ncTypeMigrationDTO, currentDate);
                importTaskPlanTemplateRels(importTracker, ncTypeMigrationDTO, currentDate);
                importReportTypeRels(importTracker, ncTypeMigrationDTO, currentDate);
                importCauseCodeRels(importTracker, ncTypeMigrationDTO, currentDate);
                importDefectCodeRels(importTracker, ncTypeMigrationDTO, currentDate);
                importDispCodeRels(importTracker, ncTypeMigrationDTO, currentDate);
                importCaTypeRels(importTracker, ncTypeMigrationDTO);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, getKey(ncTypeMigrationDTO));
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        ncTypeMigrationDTO.getNcType().getTypeCode(),
                        ncTypeMigrationDTO.getNcType().getNcTypePk(),
                        ncTypeMigrationDTO.getNcType().getTypeRev(),
                        ncTypeMigrationDTO.getNcType().getTypeRev(),
                        ncTypeMigrationDTO.getNcType().getBusinessUnit(),
                        ncTypeMigrationDTO.getNcType().getRevDate(),
                        ncTypeMigrationDTO.getgUiCustomRecords(),
                        ncTypeMigrationDTO.getgUiRecordsToElementsList(),
                        ncTypeMigrationDTO.getgUiLayoutList(),
                        importTracker
                );
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logSaveSuccessful(recordType, getKey(ncTypeMigrationDTO), operationType);

            } catch (Exception ex) {
                importTracker.logException(recordType, getKey(ncTypeMigrationDTO), ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            }
        } else {
            importTracker.logDuplicate(recordType, getKey(ncTypeMigrationDTO));
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importNcTypeRecord(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO, Date currentDate, NcType previousRecord,
                                    RecordIdentityInfo revInfo, ImportTracker.OPERATION_TYPE operationType) throws Exception {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        String srcBusinessUnit = ncType.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            ncType.setNcTypePk(previousRecord.getNcTypePk());
            ncType.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            ncType.setNcTypePk(0L);
            ncType.setBusinessUnit(userInfo.getBusinessUnit());
        }
        // Revision gets incremented in the saveOrUpdate method
        if (revInfo != null) {
            ncType.setTypeRev(revInfo.getRevision());
        } else {
            ncType.setTypeRev(0L);
        }
        ncType.setRevDate(currentDate);
        ncType.setWhoModified(userInfo.getLoginId());
        ncType.setForceDisPre(validateImportedRecord(importTracker.getRecordMapForImport().getDispCodesMap(), ncType.getForceDisPre(), ncType.getForceDisPre()));
        ncType.setDfltDispMngDispCode(validateImportedRecord(importTracker.getRecordMapForImport().getDispCodesMap(), ncType.getDfltDispMngDispCode(), ncType.getDfltDispMngDispCode()));
        ncType.setForceCcPre(validateImportedRecord(importTracker.getRecordMapForImport().getDispCodesMap(), ncType.getForceCcPre(), ncType.getForceCcPre()));
        ncType.setForceProcessPre(validateImportedRecord(importTracker.getRecordMapForImport().getProcessCodesMap(), ncType.getForceProcessPre(), ncType.getForceProcessPre()));

        ncType.setDfltSupvr(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltSupvr(), importTracker));
        ncType.setDfltApprGrpWca(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWca(), importTracker));
        ncType.setDfltApprGrpWpd(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWpd(), importTracker));
        ncType.setDfltApprGrpWd(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWd(), importTracker));
        ncType.setDfltApprGrpWcl(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWcl(), importTracker));

        ncType.setDfltSupvrCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltSupvrCc(), importTracker));
        ncType.setDfltApprGrpWcaCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWcaCc(), importTracker));
        ncType.setDfltApprGrpWpdCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWpdCc(), importTracker));
        ncType.setDfltApprGrpWdCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWdCc(), importTracker));
        ncType.setDfltApprGrpWclCc(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ncType.getDfltApprGrpWclCc(), importTracker));

        ncType.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, ncType.getAttachmentGrp(), "NC", srcBusinessUnit, ncType.getBusinessUnit()));
        ncType.setCommentsMtsn(memoService.saveMemoHtml("NC", ncType.getBusinessUnit(), ncTypeMigrationDTO.getNcTypeCommentText(), 0L));

        NcTypeExt ext = ncType.getNcTypeExt();
        ext.setNcType(ncType);
        ext.setNcTypePk(ncType.getNcTypePk());
        ext.setBusinessUnit(ncType.getBusinessUnit());

        ext.setNotiTempltEscalation(validateNotificationTemplate(ext.getNotiTempltEscalation(), importTracker));
        ext.setNotiTempltReassigned(validateNotificationTemplate(ext.getNotiTempltReassigned(), importTracker));
        ext.setNotiTempltWarnUser(validateNotificationTemplate(ext.getNotiTempltWarnUser(), importTracker));
        ext.setNotiTempltApproved(validateNotificationTemplate(ext.getNotiTempltApproved(), importTracker));
        ext.setNotiTempltAssigned(validateNotificationTemplate(ext.getNotiTempltAssigned(), importTracker));
        ext.setNotiTempltTaskCompleted(validateNotificationTemplate(ext.getNotiTempltTaskCompleted(), importTracker));

        ext.setDiscrepancyDesc(validateImportedRecord(importTracker.getRecordMapForImport().getStandardTextMap(), ext.getDiscrepancyDesc(), ext.getDiscrepancyDesc()));
        ext.setDispositionDesc(validateImportedRecord(importTracker.getRecordMapForImport().getStandardTextMap(), ext.getDispositionDesc(), ext.getDispositionDesc()));

        NcTypeExtDTO dto = new NcTypeExtDTO();
        PropertyHelper.copyProperties(ncType, dto);
        PropertyHelper.copyProperties(ncType.getNcTypeExt(), dto);
        dto = ncTypeDAO.saveOrUpdateNcType(null, dto, operationType == ImportTracker.OPERATION_TYPE.INSERT);
        PropertyHelper.copyProperties(dto, ncType);
        PropertyHelper.copyProperties(dto, ncType.getNcTypeExt());
    }

    private String validateNotificationTemplate(String template, ImportTracker tracker) {
        return validateImportedRecord(tracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(template, "NC"), template);
    }

    private <T> void deleteNcTypeRelations(List<String> businessUnitList, String ncType, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    private void importApprovalGroupRels(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO, Date currentDate) {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        deleteNcTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), ncType.getTypeCode(), "ncType", NcApprovals.class, approvalGroupRelationLabel, importTracker);
        for (NcApprovals rel : ncTypeMigrationDTO.getNcApprovalsList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getApprovalGroupsMap(), rel.getApprovalGroup())
                        && importedRecordPassed(importTracker.getRecordMapForImport().getDispCodesMap(), rel.getDisposition())) {
                    rel.setNcApprovalsPk(0);
                    rel.setDateModified(currentDate);
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(ncType.getBusinessUnit());
                    ncTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(approvalGroupRelationLabel, rel.getApprovalGroup(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(approvalGroupRelationLabel, rel.getApprovalGroup(), "Approval Group");
                }
            } catch (Exception ex) {
                importTracker.logException(approvalGroupRelationLabel, rel.getApprovalGroup(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importTaskPlanTemplateRels(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO, Date currentDate) {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        deleteNcTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), ncType.getTypeCode(), "ncType", NcTypeTaskPlanTemplate.class, taskPlanTemplateRelationLabel, importTracker);
        for (NcTypeTaskPlanTemplate rel : ncTypeMigrationDTO.getNcTaskPlanTemplateList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getNcTaskPlanMap(), rel.getTemplateName())
                        && importedRecordPassed(importTracker.getRecordMapForImport().getDispCodesMap(), rel.getDisposition())) {
                    rel.setNcTypeTaskPlanTemplatePk(0);
                    rel.setDateModified(currentDate);
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(ncType.getBusinessUnit());
                    ncTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(taskPlanTemplateRelationLabel, rel.getTemplateName(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(taskPlanTemplateRelationLabel, rel.getTemplateName(), "Task Plan Template");
                }
            } catch (Exception ex) {
                importTracker.logException(taskPlanTemplateRelationLabel, rel.getTemplateName(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importCaTypeRels(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO) {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        deleteNcTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), ncType.getTypeCode(), "ncType", NcTypeCaTypeRel.class, caTypeRelationLabel, importTracker);
        for (NcTypeCaTypeRel rel : ncTypeMigrationDTO.getNcTypeCaTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getCaTypeMap(), rel.getCaType())) {
                    rel.setNcTypeCaTypeRelPk(0);
                    rel.setBusinessUnit(ncType.getBusinessUnit());
                    ncTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(caTypeRelationLabel, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(caTypeRelationLabel, rel.getCaType(), "CA Type");
                }
            } catch (Exception ex) {
                importTracker.logException(caTypeRelationLabel, rel.getCaType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importReportTypeRels(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO, Date currentDate) {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        deleteNcTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), ncType.getTypeCode(), "ncType", NcTypeRptTypeRel.class, reportTypeRelationLabel, importTracker);
        for (NcTypeRptTypeRel rel : ncTypeMigrationDTO.getNcTypeRptTypeRelList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getNcProcessReportMap(), rel.getNcRptType())) {
                    rel.setNcTypeRptTypeRelPk(0);
                    rel.setDateModified(currentDate);
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(ncType.getBusinessUnit());
                    ncTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(reportTypeRelationLabel, rel.getNcRptType(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(reportTypeRelationLabel, rel.getNcRptType(), "NC Process Report Type");
                }
            } catch (Exception ex) {
                importTracker.logException(reportTypeRelationLabel, rel.getNcRptType(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importCauseCodeRels(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO, Date currentDate) {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        deleteNcTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), ncType.getTypeCode(), "ncType", NcTypeCcCdRel.class, causeCodeRelationLabel, importTracker);
        for (NcTypeCcCdRel rel : ncTypeMigrationDTO.getNcTypeCcCdRelList()) {
            try {
                RecordAndStatus<GCauseCodes> recordAndStatus = importTracker.getRecordMapForImport().getCauseCodeMap().get(rel.getCauseCode());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setNcTypeCcCdRelPk(0);
                    rel.setDateModified(currentDate);
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(ncType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    ncTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(causeCodeRelationLabel, rel.getCauseCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(causeCodeRelationLabel, rel.getCauseCode(), "Cause Code");
                }
            } catch (Exception ex) {
                importTracker.logException(causeCodeRelationLabel, rel.getCauseCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importDefectCodeRels(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO, Date currentDate) {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        deleteNcTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), ncType.getTypeCode(), "ncType", NcTypDefCdRel.class, defectCodeRelationLabel, importTracker);
        for (NcTypDefCdRel rel : ncTypeMigrationDTO.getNcTypDefCdRelList()) {
            RecordAndStatus<GDefectCodes> recordAndStatus = importTracker.getRecordMapForImport().getDefectCodesMap().get(rel.getDefectCode());
            try {
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setNcTypDefCdRelPk(0);
                    rel.setDateModified(currentDate);
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(ncType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    ncTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(defectCodeRelationLabel, rel.getDefectCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(defectCodeRelationLabel, rel.getDefectCode(), "Defect Code");
                }
            } catch (Exception ex) {
                importTracker.logException(defectCodeRelationLabel, rel.getDefectCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importDispCodeRels(ImportTracker importTracker, NcTypeMigrationDTO ncTypeMigrationDTO, Date currentDate) {
        NcType ncType = ncTypeMigrationDTO.getNcType();
        deleteNcTypeRelations(importTracker.getConfiguration().getBusinessUnitList(), ncType.getTypeCode(), "ncType", NcTypDisCdRel.class, dispCodeRelationLabel, importTracker);
        for (NcTypDisCdRel rel : ncTypeMigrationDTO.getNcTypDisCdRelList()) {
            try {
                RecordAndStatus<GDispCodes> recordAndStatus = importTracker.getRecordMapForImport().getDispCodesMap().get(rel.getDisCode());
                if (isRecordStatusPassed(recordAndStatus)) {
                    rel.setNcTypDisCdRelPk(0);
                    rel.setDateModified(currentDate);
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setBusinessUnit(ncType.getBusinessUnit());
                    rel.setOrigBusinessUnit(recordAndStatus.getRecord().getBusinessUnit());
                    ncTypeDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(dispCodeRelationLabel, rel.getDisCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(dispCodeRelationLabel, rel.getDisCode(), "Disposition Code");
                }
            } catch (Exception ex) {
                importTracker.logException(dispCodeRelationLabel, rel.getDisCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}
