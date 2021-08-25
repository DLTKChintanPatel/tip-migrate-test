// LINT_TAG 7BA250F0D90B19892161FE39C57F57F78BADA47A6D0AF49DDA917B93549E4BB
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelDAO;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.GlobalProductSetupService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
import com.tiptech.tipqaservices.service.TmCodeMaintService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

@Service(value = "TcmParameterMigrationService")
public class TcmParameterMigrationService extends BaseMigrationService {
    final String recordType = "TCM Parameters";
    final String ImportExportKeyForList = "tcmParameters";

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

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    TmCodeMaintService tmCodeMaintService;

    @Autowired
    TmPersonnelDAO tmPersonnelDAO;

    @Autowired
    TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    GtStockRoomMigrationService gtStockRoomMigrationService;

    @Autowired
    GtTypeMigrationService gtTypeMigrationService;

    @Autowired
    TemperatureControlledMaterialService temperatureControlledMaterialService;

    public static String getKey(SaveImSetupRequestDTO dto) {
        return dto.getImSetup().getImSetupPk() + "_" + dto.getBusinessUnit();
    }

    public void exportSingleRecord(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList) throws SQLException {
        String exportTcmParameters = exportTracker.getRequestParams().getExportTcmParameters();
        if ("T".equals(exportTcmParameters)) {
            try {
                BaseRequestDTO request = new BaseRequestDTO();
                request.setBusinessUnit(userInfo.getBusinessUnit());
                ImSetup tcmSetupLatest = tcmInventoryMasterService.getImSetup(request);
                if (isNull(tcmSetupLatest)) {
                    return;
                }
                mapAndExportChildData(resultantMigrationDTO, exportTracker, tcmSetupLatest, businessUnitList);
                SaveImSetupRequestDTO tcmSetupDTO = new SaveImSetupRequestDTO();
                tcmSetupDTO.setImSetup(tcmSetupLatest);
                if (tcmSetupLatest.getCommentsMtsn() != null && tcmSetupLatest.getCommentsMtsn()  > 0) {
                    tcmSetupDTO.setCommentText(memoService.getMemoTextHtml(tcmSetupLatest.getCommentsMtsn(), "TCM", "A", userInfo.getBusinessUnit()));
                }
                // Attachments
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, tcmSetupLatest.getCommentsAttachmentGrp(), "TCM", userInfo.getBusinessUnit());

                tcmSetupLatest.setImSetupPk(0L);
                tcmSetupDTO.setImSetup(tcmSetupLatest);
                tcmSetupDTO.setBusinessUnit(userInfo.getBusinessUnit());
                resultantMigrationDTO.setTcmParameters(tcmSetupDTO);
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }

    private void mapAndExportChildData(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                       ImSetup tcmSetup, List<String> businessUnitList) throws SQLException {
        Set<String> templates = new HashSet<>();
        Set<String> stockRooms = new HashSet<>();
        Set<String> assetTypes = new HashSet<>();

        templates.add(tcmSetup.getMatlOverConsNotifTemplate());
        stockRooms.add(tcmSetup.getStockRoom());
        assetTypes.add(tcmSetup.getGtype());

        notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templates, "TCM", businessUnitList);
        gtStockRoomMigrationService.exportBatch(resultantMigrationDTO, exportTracker, stockRooms, businessUnitList);
        gtTypeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, assetTypes, businessUnitList);
    }


    public void importSingleRecord(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getTcmParameters())) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            ImportTracker.OPERATION_TYPE operationType = ImportTracker.OPERATION_TYPE.OVERWRITE;

            importChildEntityRecords(importTracker, resultantMigrationDTO);
            SaveImSetupRequestDTO tcmSetupDTO = resultantMigrationDTO.getTcmParameters();
            try {
                saveOrUpdateTcmParameterMigrationData(tcmSetupDTO, importTracker);
                importTracker.logSaveSuccessful(recordType, "No Record Details", operationType);
            } catch (Exception ex) {
                importTracker.logException(recordType, "No Record Details", operationType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            notificationTemplateMigrationService.importAllNotificationTemplates(resultantMigrationDTO, importTracker, importTracker.getConfiguration().getBusinessUnitList());
            gtStockRoomMigrationService.importBatch(importTracker, resultantMigrationDTO, importTracker.getConfiguration().getBusinessUnitList());
            gtTypeMigrationService.importAllFromResultantMigrationDTO(importTracker, resultantMigrationDTO);
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    private void saveOrUpdateTcmParameterMigrationData(SaveImSetupRequestDTO tcmSetupDTO, ImportTracker importTracker) throws Exception {
        ImSetup tcmSetup = tcmSetupDTO.getImSetup();


        tcmSetup.setCommentsMtsn(memoService.saveMemoHtml("TCM", userInfo.getBusinessUnit(), tcmSetupDTO.getCommentText(), 0L));
        tcmSetup.setCommentsAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, tcmSetup.getCommentsAttachmentGrp(),
                "TCM", tcmSetup.getBusinessUnit(), userInfo.getBusinessUnit()));

        tcmSetup.setBusinessUnit(userInfo.getBusinessUnit());
        SaveImSetupRequestDTO modifiedTcmSetupDTO = new SaveImSetupRequestDTO();
        copyProperties(tcmSetupDTO, modifiedTcmSetupDTO);
        modifiedTcmSetupDTO.setBusinessUnit(userInfo.getBusinessUnit());
        modifiedTcmSetupDTO.setImSetup(tcmSetup);
        temperatureControlledMaterialService.saveImSetup(modifiedTcmSetupDTO);
    }
}
