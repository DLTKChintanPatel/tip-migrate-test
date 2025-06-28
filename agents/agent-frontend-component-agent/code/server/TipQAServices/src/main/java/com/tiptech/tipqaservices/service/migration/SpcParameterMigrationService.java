// LINT_TAG 7BE06A2B84A4A29E71F7EE17F6AB7C3A989E28B8D8AA37CD66AF76300655214D
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SpcSetupDAO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.SpcService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

@Service(value = "SpcParameterMigrationService")
public class SpcParameterMigrationService extends BaseMigrationService {
    final String recordType = "SPC Parameters";
    final String ImportExportKeyForList = "spcParameters";

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    SpcService spcService;

    @Autowired
    SpcSetupDAO spcSetupDAO;

    public static String getKey(SpcSetupDTO dto) {
        return MigrationEnums.BU_MIGRATION_OBJECTS.SpcParameters.getFileName() + "_" + dto.getBusinessUnit();
    }

    public void exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker) throws Exception {
        String exportSpcParameters = exportTracker.getRequestParams().getExportSpcParameters();
        if ("T".equals(exportSpcParameters)) {
            try {
                SpcSetupListRequestDTO request = new SpcSetupListRequestDTO();
                request.setBusinessUnit(userInfo.getBusinessUnit());
                SpcSetupListResponseDTO spcSetupDTO = spcService.listSpcSetups(request);
                if (!isNull(spcSetupDTO.getSpcSetupList()) && spcSetupDTO.getSpcSetupList().isEmpty()) {
                    return;
                }
                SpcSetupDTO spcSetup = spcSetupDTO.getSpcSetupList().get(0);
                if (spcSetup.getCommentsMtsn() != null && spcSetup.getCommentsMtsn() > 0) {
                    spcSetup.setCommentsText(memoService.getMemoTextHtml(spcSetup.getCommentsMtsn(), "SPC", "A", userInfo.getBusinessUnit()));
                    spcSetup.setCommentsUpdated(true);
                }
                // Attachments
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, spcSetup.getAttachmentGrp(), "CA", userInfo.getBusinessUnit());

                spcSetup.setSpcSetupPk(0L);
                spcSetup.setSpcsetupSn(0L);
                resultantMigrationDTO.setSpcParameters(spcSetup);
                exportTracker.logExportSuccess(recordType, "No Record Details");
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }

    public void importSingleRecord(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getSpcParameters())) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            ImportTracker.OPERATION_TYPE operationType = ImportTracker.OPERATION_TYPE.OVERWRITE;

            Date currentDate = dateUtils.getCurrentUTCDate();
            SpcSetupDTO spcSetup = resultantMigrationDTO.getSpcParameters();
            try {
                saveOrUpdateSpcParameterMigrationData(spcSetup, currentDate, importTracker);
                importTracker.logSaveSuccessful(recordType, "No Record Details", operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, "No Record Details", operationType, ex);
            }
        }
    }

    private void saveOrUpdateSpcParameterMigrationData(SpcSetupDTO spcSetup, Date currentDate, ImportTracker importTracker) throws Exception {
        spcSetup.setCommentsMtsn(memoService.saveMemoHtml("SPC", userInfo.getBusinessUnit(), spcSetup.getCommentsText(), 0L));
        spcSetup.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, spcSetup.getAttachmentGrp(), "CA", spcSetup.getBusinessUnit(), userInfo.getBusinessUnit()));

        spcSetup.setRiEmailRecipient(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), spcSetup.getRiEmailRecipient(), importTracker));
        spcSetup.setIpEmailRecipient(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), spcSetup.getIpEmailRecipient(), importTracker));
        spcSetup.setShopEmailRecipient(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), spcSetup.getShopEmailRecipient(), importTracker));

        spcSetup.setBusinessUnit(userInfo.getBusinessUnit());
        spcSetup.setRevisionDate(currentDate);
        spcSetup.setRevisedBy(userInfo.getLoginId());

        SpcSetupSaveRequestDTO spcSetupDTO = new SpcSetupSaveRequestDTO();
        spcSetupDTO.setSpcSetup(spcSetup);
        spcService.saveSpcSetup(spcSetupDTO);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList) throws Exception {
        String exportSpcParameters = exportTracker.getRequestParams().getExportSpcParameters();
        if ("T".equals(exportSpcParameters)) {
            try {
                List<SpcSetupDTO> spcSetupDTOList = spcSetupDAO.getSpcSetupForExport(businessUnitList);
                if (isNull(spcSetupDTOList) || spcSetupDTOList.isEmpty()) {
                    return;
                }
                List<SpcSetupDTO> resultantSpcParameterList = new ArrayList<>();
                for (SpcSetupDTO spcSetup : spcSetupDTOList) {
                    if (spcSetup.getCommentsMtsn() != null && spcSetup.getCommentsMtsn() > 0) {
                        spcSetup.setCommentsText(memoService.getMemoTextHtml(spcSetup.getCommentsMtsn(), "SPC", "A", spcSetup.getBusinessUnit()));
                        spcSetup.setCommentsUpdated(true);
                    }
                    // Attachments
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, spcSetup.getAttachmentGrp(), "CA", spcSetup.getBusinessUnit());

                    spcSetup.setSpcSetupPk(0L);
                    spcSetup.setSpcsetupSn(0L);
                    resultantSpcParameterList.add(spcSetup);
                }
                resultantMigrationDTO.setSpcParameterList(resultantSpcParameterList);
                exportTracker.logExportSuccess(recordType, "No Record Details");

            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }
}
