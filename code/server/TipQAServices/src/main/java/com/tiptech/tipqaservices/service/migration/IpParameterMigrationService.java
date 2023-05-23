// LINT_TAG 27DFBB1FC57035281BEFE0C80BD6EC124F3A4D53DA8E8FE9D68BA5CE27FAD16D
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.IpSetupDAO;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.IpSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GSamplePlanMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.IpGlobalParamsSetupService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

@Service(value = "IpParameterMigrationService")
public class IpParameterMigrationService extends BaseMigrationService {
    final String recordType = "IP Parameters";
    final String ImportExportKeyForList = "ipParameters";

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    GSampleLevelMigrationService gSampleLevelMigrationService;

    @Autowired
    GSamplePlanMigrationService gSamplePlanMigrationService;

    @Autowired
    GClassCodeMigrationService gClassCodeMigrationService;

    @Autowired
    GAutoLevelMigrationService gAutoLevelMigrationService;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    IpSetupDAO ipSetupDAO;

    @Autowired
    IpGlobalParamsSetupService ipGlobalParamsSetupService;

    @Autowired
    private BusinessUnitService businessUnitService;

    public static String getKey(IpSetupUpdateRequestDTO dto) {
        return MigrationEnums.BU_MIGRATION_OBJECTS.IpParameters.getFileName() + "_" + dto.getIpSetup().getBusinessUnit();
    }

    public void exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList) throws Exception {
        String exportIpParameters = exportTracker.getRequestParams().getExportIpParameters();
        if ("T".equals(exportIpParameters)) {
            try {
                IpSetup ipSetup = ipSetupDAO.getIpSetupObject(userInfo.getBusinessUnit());
                if (isNull(ipSetup)) {
                    return;
                }

                String moduleType = "IP";
                if (ipSetup.getCommentsMtsn() != null && ipSetup.getCommentsMtsn() > 0) {
                    ipSetup.setCommentText(memoService.getMemoTextHtml(ipSetup.getCommentsMtsn(), moduleType, "A", userInfo.getBusinessUnit()));
                    ipSetup.setIsCommentRevised("T");
                }
                // Attachments
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, ipSetup.getAttachmentGrp(), moduleType, userInfo.getBusinessUnit());

                mapAndExportChildData(resultantMigrationDTO, exportTracker, ipSetup, businessUnitList);

                resultantMigrationDTO.setIpParameters(prepareIpSetupRequestDTO(ipSetup));
                exportTracker.logExportSuccess(recordType, "");
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "", ex);
                throw ex;
            }
        }
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            List<String> businessUnitList, boolean isReadableSetup) throws Exception {
        String exportIpParameters = exportTracker.getRequestParams().getExportIpParameters();
        if ("T".equals(exportIpParameters)) {
            try {
                List<IpSetup> ipSetupList = ipSetupDAO.getIpSetupList(businessUnitList);
                if (isNull(ipSetupList)) {
                    return;
                }

                List<IpSetupUpdateRequestDTO> ipSetupResponseList = new ArrayList<>();

                for(IpSetup ipSetup: ipSetupList) {
                    String moduleType = "IP";
                    if (ipSetup.getCommentsMtsn() != null && ipSetup.getCommentsMtsn() > 0) {
                        ipSetup.setCommentText(memoService.getMemoTextHtml(ipSetup.getCommentsMtsn(), moduleType, "A", ipSetup.getBusinessUnit()));
                        ipSetup.setIsCommentRevised("T");
                    }
                    if (!isReadableSetup) {
                        // Attachments
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, ipSetup.getAttachmentGrp(), moduleType, ipSetup.getBusinessUnit());

                        List<String> currentBusinessUnitList = businessUnitService.getBusinessUnitList(exportTracker.getBusinessUnit());
                        mapAndExportChildData(resultantMigrationDTO, exportTracker, ipSetup, currentBusinessUnitList);
                    }
                    ipSetupResponseList.add(prepareIpSetupRequestDTO(ipSetup, isReadableSetup));
                }
                resultantMigrationDTO.setIpParametersList(ipSetupResponseList);
                exportTracker.logExportSuccess(recordType, "");

            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "", ex);
                throw ex;
            }
        }
    }

    private void mapAndExportChildData(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                       IpSetup ipSetup, List<String> businessUnitList) throws Exception {
        String moduleType = "IP";
        Set<String> sampleLevels = new HashSet<>();
        Set<String> samplePlans = new HashSet<>();
        Set<String> classCodes = new HashSet<>();
        Set<String> autoLevels = new HashSet<>();
        Set<String> approvalGroups = new HashSet<>();

        sampleLevels.add(ipSetup.getInspLevelDflt());
        sampleLevels.add(ipSetup.getIpDfltInspLevel());
        gSampleLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, sampleLevels, businessUnitList);

        samplePlans.add(ipSetup.getSampMthdDflt());
        gSamplePlanMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, samplePlans, businessUnitList);

        autoLevels.add(ipSetup.getIpInitAutoLevel());
        gAutoLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, autoLevels, businessUnitList);

        classCodes.add(ipSetup.getDfltClassification());
        gClassCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(classCodes), businessUnitList);

        approvalGroups.add(ipSetup.getApprovalGroup());
        approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(approvalGroups), businessUnitList);
    }

    private IpSetupUpdateRequestDTO prepareIpSetupRequestDTO(IpSetup ipSetup) {
    return prepareIpSetupRequestDTO(ipSetup, false);
    }
    private IpSetupUpdateRequestDTO prepareIpSetupRequestDTO(IpSetup ipSetup, boolean isReadableSetup) {
        ipSetup.setIpSetupPk(0L);
        if(!isReadableSetup) {
            ipSetup.setIpsetupSn(0L);
        }
        ipSetup.setAutoSampRunDate(null);

        IpSetupUpdateRequestDTO ipSetupDTO = new IpSetupUpdateRequestDTO();
        ipSetupDTO.setIpSetup(ipSetup);
        ipSetupDTO.setBusinessUnit(userInfo.getBusinessUnit());

        return ipSetupDTO;
    }

    public void importSingleRecord(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getIpParameters())) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            ImportTracker.OPERATION_TYPE operationType = ImportTracker.OPERATION_TYPE.OVERWRITE;

            importChildEntityRecords(importTracker, resultantMigrationDTO);
            IpSetupUpdateRequestDTO ipSetupDTO = resultantMigrationDTO.getIpParameters();
            try {
                saveOrUpdateIpParameterMigrationData(ipSetupDTO, importTracker);
                importTracker.logSaveSuccessful(recordType, "Global", operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, "Global", operationType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            gSampleLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gSamplePlanMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gAutoLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gClassCodeMigrationService.importBatch(importTracker, resultantMigrationDTO);
            approvalGroupMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void saveOrUpdateIpParameterMigrationData(IpSetupUpdateRequestDTO ipSetupDTO, ImportTracker importTracker) throws Exception {

        IpSetup ipSetup = ipSetupDTO.getIpSetup();
        String moduleType = "IP";
        ipSetup.setCommentsMtsn(memoService.saveMemoHtml(moduleType, userInfo.getBusinessUnit(), ipSetup.getCommentText(), 0L));
        ipSetup.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, ipSetup.getAttachmentGrp(), moduleType, ipSetup.getBusinessUnit(), userInfo.getBusinessUnit()));
        ipSetup.setApprovalGroup(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), ipSetup.getApprovalGroup(), importTracker));

        ipSetup.setInspLevelDflt(validateImportedRecord(importTracker.getRecordMapForImport().getgSampleLevelMap(), ipSetup.getInspLevelDflt(), ipSetup.getInspLevelDflt()));
        ipSetup.setIpDfltInspLevel(validateImportedRecord(importTracker.getRecordMapForImport().getgSampleLevelMap(), ipSetup.getIpDfltInspLevel(), ipSetup.getIpDfltInspLevel()));

        RecordAndStatus<GSamplePlanMigrationDTO> recordAndStatusSampleDflt = importTracker.getRecordMapForImport().getgSamplePlanMap().get(ipSetup.getSampMthdDflt());
        if (!isRecordStatusPassed(recordAndStatusSampleDflt)) {
            ipSetup.setSampMthdDflt(null);
            ipSetup.setAqlDflt(null);
        }

        ipSetup.setIpInitAutoLevel(validateImportedRecord(importTracker.getRecordMapForImport().getgAutoLevelMap(), ipSetup.getIpInitAutoLevel(), ipSetup.getIpInitAutoLevel()));
        ipSetup.setDfltClassification(validateImportedRecord(importTracker.getRecordMapForImport().getClassCodeMap(), ipSetup.getDfltClassification(), ipSetup.getDfltClassification()));

        IpSetup ipSetupCurr = ipSetupDAO.getIpSetupObject(userInfo.getBusinessUnit());
        copyProperties(ipSetup, ipSetupCurr, getIpSetupIgnoreProperties());

        ipSetupDTO.setIpSetup(ipSetupCurr);
        ipSetupDTO.setBusinessUnit(userInfo.getBusinessUnit());
        ipGlobalParamsSetupService.saveUpdateIpSetup(ipSetupDTO);
    }

    private String[] getIpSetupIgnoreProperties() {
        String[] propertiesToIgnore = {
                "ipSetupPk",
                "ipsetupSn",
                "businessUnit",
                "autoSampRunDate"
        };
        return propertiesToIgnore;
    }
}
