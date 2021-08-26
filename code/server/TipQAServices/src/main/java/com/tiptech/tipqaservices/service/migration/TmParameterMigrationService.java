// LINT_TAG DDC2CE2A31D1585BF6CEBAFCE3FF181A50D8FF1B1E74FCDF473CC2A17C9C0D0D
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelDAO;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.TmSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.TmCodeMaintService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.Date;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "TmParameterMigrationService")
public class TmParameterMigrationService extends BaseMigrationService {
    final String recordType = "TM Parameters";
    final String ImportExportKeyForList = "tmParameters";

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    TmCodeMaintService tmCodeMaintService;

    @Autowired
    TmPersonnelDAO tmPersonnelDAO;

    public static String getKey(TmSetup dto) {
        return MigrationEnums.BU_MIGRATION_OBJECTS.TmParameters.getFileName() + "_" + dto.getBusinessUnit();
    }

    public void exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker) throws SQLException {
        String exportTmParameters = exportTracker.getRequestParams().getExportTmParameters();
        if ("T".equals(exportTmParameters)) {
            try {
                TmSetup tmSetupLatest = tmCodeMaintDAO.getTmSetupRecord(userInfo.getBusinessUnit());
                if (isNull(tmSetupLatest)) {
                    return;
                }
                if (tmSetupLatest.getCommentsMtsn() != null && tmSetupLatest.getCommentsMtsn() > 0) {
                    tmSetupLatest.setCommentsText(memoService.getMemoTextHtml(tmSetupLatest.getCommentsMtsn(), "TM", "A", userInfo.getBusinessUnit()));
                    tmSetupLatest.setIsCommentRevised("T");
                }
                // Attachments
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, tmSetupLatest.getAttachmentGrp(), "TM", userInfo.getBusinessUnit());

                tmSetupLatest.setTmSetupPk(0L);
                tmSetupLatest.setTmsetupSn(0L);
                resultantMigrationDTO.setTmParameters(tmSetupLatest);
                exportTracker.logExportSuccess(recordType, "No Record Details");
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }

    public void importSingleRecord(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getTmParameters())) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            TmSetup tmSetup = resultantMigrationDTO.getTmParameters();
            ImportTracker.OPERATION_TYPE operationType = ImportTracker.OPERATION_TYPE.OVERWRITE;
            try {
                saveOrUpdateTmParameterMigrationData(tmSetup, currentDate, importTracker);
                importTracker.logSaveSuccessful(recordType, "No Record Details", operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, "No Record Details", operationType, ex);
            }
        }
    }

    private void saveOrUpdateTmParameterMigrationData(TmSetup tmSetup, Date currentDate,
                                                      ImportTracker importTracker) throws Exception {
        tmSetup.setCommentsMtsn(memoService.saveMemoHtml("TM", userInfo.getBusinessUnit(), tmSetup.getCommentsText(), 0L));
        tmSetup.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, tmSetup.getAttachmentGrp(), "TM", tmSetup.getBusinessUnit(), userInfo.getBusinessUnit()));

        tmSetup.setTmsetupSn(0L);
        tmSetup.setBusinessUnit(userInfo.getBusinessUnit());
        tmSetup.setRevisionDate(currentDate);
        tmSetup.setRevisedBy(userInfo.getLoginId());

        //Validate Personnel Id
        if(!isNullorEmpty(tmSetup.getTrainingCoordinatorId()) && !tmPersonnelDAO.validPersonnelID(tmSetup.getTrainingCoordinatorId())) {
            tmSetup.setTrainingCoordinatorId(null);
        }

        TmSetupUpdateRequestDTO tmSetupUpdateRequestDTO = new TmSetupUpdateRequestDTO();
        tmSetupUpdateRequestDTO.setTmSetupRecord(tmSetup);
        tmSetupUpdateRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
        tmCodeMaintService.updateTmSetup(tmSetupUpdateRequestDTO);
    }
}
