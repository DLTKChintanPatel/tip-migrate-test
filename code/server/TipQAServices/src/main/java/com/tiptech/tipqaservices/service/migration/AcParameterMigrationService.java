// LINT_TAG A156CDA6D1FE07B8A8123D94193AB68B4B1587DB8200A45B08D434B7FE503171
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.GlobalProductSetupService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.Date;

import static java.util.Objects.isNull;

@Service(value = "AcParameterMigrationService")
public class AcParameterMigrationService extends BaseMigrationService {
    final String recordType = "AC Parameters";
    final String ImportExportKeyForList = "acParameters";

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    GlobalProductSetupService globalProductSetupService;

    public static String getKey(GSetupDTO dto) {
        return String.valueOf(dto.getGsetupSn());
    }

    public void exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker) throws SQLException {
        String exportAcParameters = exportTracker.getRequestParams().getExportAcParameters();
        if ("T".equals(exportAcParameters)) {
            try {
                String dfltAcBuString = MigrationEnums.BU_STRING.DFLT_AC.getValue();
                GSetupDTO gSetupDTO = globalProductSetupService.getGSetup("", "");
                if(isNull(gSetupDTO)) {
                    return;
                }
                if (gSetupDTO.getCommentsMtsn() != null && gSetupDTO.getCommentsMtsn()  > 0) {
                    gSetupDTO.setCommentsText(memoService.getMemoTextHtml(gSetupDTO.getCommentsMtsn(), "AC", "A", dfltAcBuString));
                    gSetupDTO.setIsCommentsUpdating(true);
                }
                // Attachments
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, gSetupDTO.getAttachmentGrp(), "AC", dfltAcBuString);

                GSetupDTO exportableGSetup = new GSetupDTO();
                PropertyHelper.copyProperties(gSetupDTO, exportableGSetup, getGSetupIgnoreProperties());
                resultantMigrationDTO.setAcParameters(exportableGSetup);
            } catch (Exception ex) {
                SQLException sqlException = (SQLException) ex;
                exportTracker.logExportFailure(recordType, "No Record Details", sqlException);
                throw sqlException;
            }
        }
    }

    private String[] getGSetupIgnoreProperties() {
        String[] propertiesToIgnore = {
                "dbType",
                "dbUpdateRev",
                "dbVersionInfo",
                "activateExportControl",
                "storeAttachmentsToFile",
                "fileStoragePath",
                "companyId",
                "companyName",
                "location",
                "companyAdd1",
                "companyAdd2",
                "companyAdd3",
                "denyOverMaxCnt",
                "nonProdMegaColor",
                "licenseInfo",
                "clientModuleList",
                "clientEnabledModules"
        };
        return  propertiesToIgnore;
    }


    public void importSingleRecord(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getAcParameters())) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentUTCDate();
            GSetupDTO acParameters = resultantMigrationDTO.getAcParameters();
            ImportTracker.OPERATION_TYPE operationType = ImportTracker.OPERATION_TYPE.OVERWRITE;
            try {
                saveOrUpdateAcParameterMigrationData(acParameters, currentDate, importTracker);
                importTracker.logSaveSuccessful(recordType, "No Record Details", operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, "No Record Details", operationType, ex);
            }
        }
    }

    private void saveOrUpdateAcParameterMigrationData(GSetupDTO gSetupDTO, Date currentDate,
                                                      ImportTracker importTracker) throws Exception {
        String buString = MigrationEnums.BU_STRING.ALT_AC.getValue();
        String dfltAcBuString = MigrationEnums.BU_STRING.DFLT_AC.getValue();

        GSetupDTO gSetup = globalProductSetupService.getGSetup("", "");
        PropertyHelper.copyProperties(gSetupDTO, gSetup, getGSetupIgnoreProperties());
        gSetup.setRevisionDate(currentDate);
        gSetup.setRevisedBy(userInfo.getLoginId());
        gSetup.setCommentsMtsn(memoService.saveMemoHtml("AC", dfltAcBuString, gSetupDTO.getCommentsText(), 0L));
        gSetup.setCommentsText(gSetupDTO.getCommentsText());

        gSetup.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, gSetupDTO.getAttachmentGrp(), "AC", buString, dfltAcBuString));
        globalProductSetupService.updateGSetup(gSetup, "", "");
    }
}
