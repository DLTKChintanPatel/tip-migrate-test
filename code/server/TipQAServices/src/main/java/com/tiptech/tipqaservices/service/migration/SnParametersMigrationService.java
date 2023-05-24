// LINT_TAG C9BD10DFAA97CD7E44390DEE73F0C727F27BB0E5DC1507C7831C9FA85E12B698
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
import java.util.Collections;
import java.util.HashSet;
import java.util.List;

import static java.util.Objects.isNull;

@Service(value = "SnParametersMigrationService")
public class SnParametersMigrationService extends BaseMigrationService {
    final String recordType = "SN Parameters";
    final String ImportExportKeyForList = "snParameters";

    @Autowired
    SnSetupDAO snSetupDAO;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    GInspSkillLevelMigrationService gInspSkillLevelMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public static String getKey(SnSetupDTO snSetupDTO) {
        return snSetupDTO.getSnsetupSn() + "_" + snSetupDTO.getBusinessUnit();
    }

    public void exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList) throws SQLException {
        if ("T".equals(exportTracker.getRequestParams().getExportSnParameters())) {
            try {
                SnSetupDTO snSetup = snSetupDAO.getSnSetup(exportTracker.getBusinessUnit());
                snSetup.setCommentsText(memoService.getMemoTextHtml(snSetup.getCommentsMtsn(), "SN", "A", snSetup.getBusinessUnit()));
                gInspSkillLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new HashSet<>(Collections.singletonList(snSetup.getDeviceApprSkillLevel())), businessUnitList);
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, snSetup.getAttachmentGrp(), "SN", snSetup.getBusinessUnit());
                resultantMigrationDTO.setSnSetup(snSetup);
                exportTracker.logExportSuccess(recordType, getKey(snSetup));
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }

    public void importSingleRecord(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !isNull(resultantMigrationDTO.getSnSetup())) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            ImportTracker.OPERATION_TYPE operationType = ImportTracker.OPERATION_TYPE.OVERWRITE;
            gInspSkillLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);
            try {
                SnSetupDTO snSetup = resultantMigrationDTO.getSnSetup();
                RecordAndStatus<SnSetupDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getSnSetupMap(), getKey(snSetup), snSetup);
                importSnSetup(importTracker, snSetup);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                importTracker.logSaveSuccessful(recordType, "No Record Details", operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, "No Record Details", operationType, ex);
            }
        }
    }

    private void importSnSetup(ImportTracker importTracker, SnSetupDTO snSetup) throws IOException {
        String srcBusinessUnit = snSetup.getBusinessUnit();
        SnSetupDTO prevSetup = snSetupDAO.getSnSetup(userInfo.getBusinessUnit());

        snSetup.setSnSetupPk(0);
        snSetup.setSnsetupSn(prevSetup.getSnsetupSn() + 1);
        snSetup.setBusinessUnit(userInfo.getBusinessUnit());
        snSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
        snSetup.setCommentsMtsn(memoService.saveMemoHtml("SN", snSetup.getBusinessUnit(), snSetup.getCommentsText(), snSetup.getCommentsMtsn()));
        snSetup.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, snSetup.getAttachmentGrp(), "SN", srcBusinessUnit, snSetup.getBusinessUnit()));
        snSetup.setDeviceApprSkillLevel(validateImportedRecord(importTracker.getRecordMapForImport().getSkillLevelMap(), snSetup.getDeviceApprSkillLevel(), snSetup.getDeviceApprSkillLevel()));
        snSetupDAO.saveSnSetup(snSetup);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        if ("T".equals(exportTracker.getRequestParams().getExportSnParameters())) {
            try {
                List<SnSetupDTO> snSetupList = snSetupDAO.getSnSetupList(businessUnitList);
                List<SnSetupDTO> resultantList = new ArrayList<>();

                for(SnSetupDTO snSetup: snSetupList) {
                    snSetup.setCommentsText(memoService.getMemoTextHtml(snSetup.getCommentsMtsn(), "SN", "A", snSetup.getBusinessUnit()));
                    if(!isReadableSetup) {
                        gInspSkillLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new HashSet<>(Collections.singletonList(snSetup.getDeviceApprSkillLevel())), businessUnitList);
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, snSetup.getAttachmentGrp(), "SN", snSetup.getBusinessUnit());
                    }
                    resultantList.add(snSetup);
                    exportTracker.logExportSuccess(recordType, getKey(snSetup));
                }
                resultantMigrationDTO.setSnSetupList(resultantList);
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }
}
