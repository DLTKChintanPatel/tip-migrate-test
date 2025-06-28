// LINT_TAG 7A90B1FC8EFDCCBF95586659A2514037AA40D45AD77886A1E3F192BCE048E4F4
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementsRelDTO;
import com.tiptech.tipqaservices.dto.RISetupRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GSamplePlanMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.RiParameterMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.ReceivingInspectionService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

@Service(value = "RiParameterMigrationService")
public class RiParameterMigrationService extends BaseMigrationService {
    final String recordType = "RI Parameters";
    final String ImportExportKeyForList = "riParameters";
    final List<String> screensForUILayout = Arrays.asList(
            "receivingInspectionIdentification",
            "nonTraceableResultRI",
            "traceableResultRI");

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    ReceivingInspectionService receivingInspectionService;

    @Autowired
    GSampleLevelMigrationService gSampleLevelMigrationService;

    @Autowired
    GSamplePlanMigrationService gSamplePlanMigrationService;

    @Autowired
    GOperationStatusMigrationService gOperationStatusMigrationService;

    @Autowired
    GAutoLevelMigrationService gAutoLevelMigrationService;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    CustomDataCaptureService customDataCaptureService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    ReceivingDAO receivingDAO;

    public static String getKey(RiParameterMigrationDTO dto) {
        return MigrationEnums.BU_MIGRATION_OBJECTS.RiParameters.getFileName() + "_" + dto.getRiSetupDTO().getRiSetup().getBusinessUnit();
    }

    public void exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList) throws Exception {
        String exportRiParameters = exportTracker.getRequestParams().getExportRiParameters();
        if ("T".equals(exportRiParameters)) {
            try {
                BusinessUnitOnlyRequestDTO request = new BusinessUnitOnlyRequestDTO();
                request.setBusinessUnit(userInfo.getBusinessUnit());
                RiSetupResponseDTO riSetupResponseDTO = receivingInspectionService.getRiSetup(request);
                RiSetup riSetupLatest = riSetupResponseDTO.getRiSetup();
                if (isNull(riSetupLatest)) {
                    return;
                }

                mapAndExportChildData(resultantMigrationDTO, exportTracker, riSetupLatest, businessUnitList);
                RiParameterMigrationDTO riParameterMigrationDTO = new RiParameterMigrationDTO();
                RISetupRequestDTO riSetupRequestDTO = new RISetupRequestDTO();
                processRiParamsMemoTextExport(riSetupLatest, riSetupRequestDTO);
                // Attachments
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, riSetupLatest.getAttachmentGrp(), "RI", userInfo.getBusinessUnit());
                // Data Segments & UI Layouts
                addDataSegmentsAndUILayout(resultantMigrationDTO, exportTracker, riParameterMigrationDTO, businessUnitList);

                prepareRiSetupRequestDTO(riSetupLatest, riSetupRequestDTO);
                riParameterMigrationDTO.setRiSetupDTO(riSetupRequestDTO);
                resultantMigrationDTO.setRiParameters(riParameterMigrationDTO);
                exportTracker.logExportSuccess(recordType, "No Record Details");
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }

    private void processRiParamsMemoTextExport(RiSetup riSetupLatest, RISetupRequestDTO riSetupRequestDTO) {
        String moduleType = "RI";
        if (riSetupLatest.getCommentsMtsn() != null && riSetupLatest.getCommentsMtsn() > 0) {
            riSetupRequestDTO.setCommentsText(memoService.getMemoTextHtml(riSetupLatest.getCommentsMtsn(), moduleType, "A", userInfo.getBusinessUnit()));
            riSetupRequestDTO.setCommentsChanged(true);
        }
        if (riSetupLatest.getPageHeaderMtsn() != null && riSetupLatest.getPageHeaderMtsn() > 0) {
            riSetupRequestDTO.setPageHeaderText(memoService.getMemoTextHtml(riSetupLatest.getPageHeaderMtsn(), moduleType, "A", userInfo.getBusinessUnit()));
            riSetupRequestDTO.setPageHeaderChanged(true);
        }
        if (riSetupLatest.getPageFooterMtsn() != null && riSetupLatest.getPageFooterMtsn() > 0) {
            riSetupRequestDTO.setPageFooterText(memoService.getMemoTextHtml(riSetupLatest.getPageFooterMtsn(), moduleType, "A", userInfo.getBusinessUnit()));
            riSetupRequestDTO.setPageFooterChanged(true);
        }
    }

    private void mapAndExportChildData(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                       RiSetup riSetup, List<String> businessUnitList) throws Exception {
        String moduleType = "RI";
        Set<String> sampleLevels = new HashSet<>();
        Set<String> samplePlans = new HashSet<>();
        Set<String> operationStatuses = new HashSet<>();
        Set<String> autoLevels = new HashSet<>();
        Set<String> approvalGroups = new HashSet<>();

        sampleLevels.add(riSetup.getInitMinorSampLvl1916());
        sampleLevels.add(riSetup.getInitMajorSampLvl1916());
        sampleLevels.add(riSetup.getInspLevelDflt());
        sampleLevels.add(riSetup.getRiDfltInspLevel());
        gSampleLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, sampleLevels, businessUnitList);

        samplePlans.add(riSetup.getSampMthdDflt());
        samplePlans.add(riSetup.getAsSampMthdDflt());
        gSamplePlanMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, samplePlans, businessUnitList);

        operationStatuses.add(riSetup.getDfltCritStatus());
        gOperationStatusMigrationService.exportBatch(resultantMigrationDTO, exportTracker, operationStatuses, businessUnitList);

        autoLevels.add(riSetup.getRiInitAutoLevel());
        gAutoLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, autoLevels, businessUnitList);

        approvalGroups.add(riSetup.getApprovalGroup());
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
    }

    private void addDataSegmentsAndUILayout(ResultantMigrationDTO resultantMigrationDTO,
                                            ExportTracker exportTracker,
                                            RiParameterMigrationDTO riParameterMigrationDTO,
                                            List<String> businessUnitList) throws Exception {

        String moduleName = "RI";
        long sn = receivingDAO.getMaxRisetupSn(userInfo.getBusinessUnit());
        CustomElementsRelDTO relation = customDataCaptureService.getCustomElementsRelData(
                moduleName,
                1L,
                sn,
                sn,
                moduleName,
                screensForUILayout,
                userInfo.getBusinessUnit());

        if (!relation.getCustomElements().isEmpty() && "T".equals(exportTracker.getRequestParams().getExportDataSegments())) {
            Set<Long> elementPks = relation.getCustomElements().stream().map(CustomElementDTO::getGUiElementsPk).collect(Collectors.toSet());
            customElementMigrationService.exportBatch(resultantMigrationDTO, exportTracker, elementPks, moduleName, businessUnitList);
            riParameterMigrationDTO.setgUiCustomRecords(relation.getgUiCustomRecords());
            riParameterMigrationDTO.setgUiRecordsToElementsList(relation.getgUiRecordsToElementsList());
        }
        if ("T".equals(exportTracker.getRequestParams().getIncludeUiConfig())) {
            riParameterMigrationDTO.setgUiLayoutList(relation.getgUiLayoutList());
        }
    }

    private void prepareRiSetupRequestDTO(RiSetup riSetupLatest, RISetupRequestDTO riSetupRequestDTO) {
        prepareRiSetupRequestDTO(riSetupLatest, riSetupRequestDTO, false);
    }

    private void prepareRiSetupRequestDTO(RiSetup riSetupLatest, RISetupRequestDTO riSetupRequestDTO, boolean isReadableSetup) {
        riSetupLatest.setRiSetupPk(0L);
        if (!isReadableSetup) {
            riSetupLatest.setRisetupSn(0L);
        }
        riSetupLatest.setAutoSampRunDate(null);
        riSetupRequestDTO.setRiSetup(riSetupLatest);
    }

    public void importSingleRecord(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getRiParameters())) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            ImportTracker.OPERATION_TYPE operationType = ImportTracker.OPERATION_TYPE.OVERWRITE;

            importChildEntityRecords(importTracker, resultantMigrationDTO);
            RiParameterMigrationDTO riParameterMigrationDTO = resultantMigrationDTO.getRiParameters();
            try {
                saveOrUpdateRiParameterMigrationData(resultantMigrationDTO, riParameterMigrationDTO, importTracker);
                importTracker.logSaveSuccessful(recordType, "No Record Details", operationType);
            } catch (Throwable ex) {
                importTracker.logException(recordType, "No Record Details", operationType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            gSampleLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gSamplePlanMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gOperationStatusMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gAutoLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);
            approvalGroupMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            customElementMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void saveOrUpdateRiParameterMigrationData(ResultantMigrationDTO migrationDTO, RiParameterMigrationDTO riParameterMigrationDTO, ImportTracker importTracker) throws Exception, Throwable {

        RISetupRequestDTO riSetupDTO = riParameterMigrationDTO.getRiSetupDTO();
        RiSetup riSetup = riSetupDTO.getRiSetup();

        processRiParamsMemoTextImport(riSetupDTO);
        riSetup.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, riSetup.getAttachmentGrp(), "RI", riSetup.getBusinessUnit(), userInfo.getBusinessUnit()));
        riSetup.setApprovalGroup(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), riSetup.getApprovalGroup(), importTracker));
        riSetup.setSkipLotEmailTo(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), riSetup.getSkipLotEmailTo(), importTracker));

        riSetup.setInitMinorSampLvl1916(validateImportedRecord(importTracker.getRecordMapForImport().getgSampleLevelMap(), riSetup.getInitMinorSampLvl1916(), riSetup.getInitMajorSampLvl1916()));
        riSetup.setInitMajorSampLvl1916(validateImportedRecord(importTracker.getRecordMapForImport().getgSampleLevelMap(), riSetup.getInitMajorSampLvl1916(), riSetup.getInitMajorSampLvl1916()));
        riSetup.setInspLevelDflt(validateImportedRecord(importTracker.getRecordMapForImport().getgSampleLevelMap(), riSetup.getInspLevelDflt(), riSetup.getInspLevelDflt()));
        riSetup.setRiDfltInspLevel(validateImportedRecord(importTracker.getRecordMapForImport().getgSampleLevelMap(), riSetup.getRiDfltInspLevel(), riSetup.getRiDfltInspLevel()));

        RecordAndStatus<GSamplePlanMigrationDTO> recordAndStatusSampleDflt = importTracker.getRecordMapForImport().getgSamplePlanMap().get(riSetup.getSampMthdDflt());
        if (!isRecordStatusPassed(recordAndStatusSampleDflt)) {
            riSetup.setSampMthdDflt(null);
            riSetup.setAqlDflt(null);
        }
        RecordAndStatus<GSamplePlanMigrationDTO> recordAndStatusAsSampleDflt = importTracker.getRecordMapForImport().getgSamplePlanMap().get(riSetup.getAsSampMthdDflt());
        if (!isRecordStatusPassed(recordAndStatusAsSampleDflt)) {
            riSetup.setAsSampMthdDflt(null);
            riSetup.setAsAqlDflt(null);
        }

        riSetup.setDfltCritStatus(validateImportedRecord(importTracker.getRecordMapForImport().getgOperationStatusMap(), riSetup.getDfltCritStatus(), riSetup.getDfltCritStatus()));
        riSetup.setRiInitAutoLevel(validateImportedRecord(importTracker.getRecordMapForImport().getgAutoLevelMap(), riSetup.getRiInitAutoLevel(), riSetup.getRiInitAutoLevel()));

        BusinessUnitOnlyRequestDTO request = new BusinessUnitOnlyRequestDTO();
        request.setBusinessUnit(userInfo.getBusinessUnit());
        RiSetup riSetupCurr = receivingInspectionService.getRiSetup(request).getRiSetup();
        copyProperties(riSetup, riSetupCurr, getRiSetupIgnoreProperties());

        riSetupDTO.setRiSetup(riSetupCurr);
        receivingInspectionService.saveRiSetup(riSetupDTO);

        Date currentDate = dateUtils.getCurrentUTCDate();
        long sn = receivingDAO.getMaxRisetupSn(userInfo.getBusinessUnit());
        importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, null);
        customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                migrationDTO,
                "RI",
                1,
                sn,
                sn,
                userInfo.getBusinessUnit(),
                currentDate,
                riParameterMigrationDTO.getgUiCustomRecords(),
                riParameterMigrationDTO.getgUiRecordsToElementsList(),
                riParameterMigrationDTO.getgUiLayoutList(),
                importTracker);
    }

    private void processRiParamsMemoTextImport(RISetupRequestDTO riSetupDTO) throws Exception {
        RiSetup riSetup = riSetupDTO.getRiSetup();
        String moduleType = "RI";
        riSetup.setCommentsMtsn(memoService.saveMemoHtml(moduleType, userInfo.getBusinessUnit(), riSetupDTO.getCommentsText(), 0L));
        riSetup.setPageHeaderMtsn(memoService.saveMemoHtml(moduleType, userInfo.getBusinessUnit(), riSetupDTO.getPageHeaderText(), 0L));
        riSetup.setPageFooterMtsn(memoService.saveMemoHtml(moduleType, userInfo.getBusinessUnit(), riSetupDTO.getPageFooterText(), 0L));
    }

    private String[] getRiSetupIgnoreProperties() {
        String[] propertiesToIgnore = {
                "riSetupPk",
                "risetupSn",
                "businessUnit",
                "skipLotRunDate",
                "autoSampRunDate"
        };
        return propertiesToIgnore;
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            List<String> businessUnitList, boolean isReadableSetup) throws Exception {
        String exportRiParameters = exportTracker.getRequestParams().getExportRiParameters();
        if ("T".equals(exportRiParameters)) {
            try {
                List<RiSetupResponseDTO> riSetupResponseDTOList = receivingInspectionService.getRiSetupResponseDTOList(businessUnitList);
                if (isNull(riSetupResponseDTOList) || riSetupResponseDTOList.isEmpty()) {
                    return;
                }
                List<RiParameterMigrationDTO> resultantRiParameterList = new ArrayList<>();
                for (RiSetupResponseDTO riSetupResponseDTO : riSetupResponseDTOList) {
                    RiSetup riSetupLatest = riSetupResponseDTO.getRiSetup();
                    if (!isReadableSetup) {
                        mapAndExportChildData(resultantMigrationDTO, exportTracker, riSetupLatest, businessUnitList);
                    }
                    RiParameterMigrationDTO riParameterMigrationDTO = new RiParameterMigrationDTO();
                    RISetupRequestDTO riSetupRequestDTO = new RISetupRequestDTO();
                    processRiParamsMemoTextExport(riSetupLatest, riSetupRequestDTO);
                    if (!isReadableSetup) {
                        // Attachments
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, riSetupLatest.getAttachmentGrp(), "RI", riSetupLatest.getBusinessUnit());
                        // Data Segments & UI Layouts
                        addDataSegmentsAndUILayout(resultantMigrationDTO, exportTracker, riParameterMigrationDTO, businessUnitList);
                    }

                    prepareRiSetupRequestDTO(riSetupLatest, riSetupRequestDTO, isReadableSetup);
                    riParameterMigrationDTO.setRiSetupDTO(riSetupRequestDTO);
                    resultantRiParameterList.add(riParameterMigrationDTO);
                }
                resultantMigrationDTO.setRiParameterList(resultantRiParameterList);
                exportTracker.logExportSuccess(recordType, "No Record Details");
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }
}
