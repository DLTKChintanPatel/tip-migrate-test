// LINT_TAG D9C3BDF5756A94353590C606D774F70C014DF97B1965099E5653A1EA6A8D1A10
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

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
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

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

    @Autowired
    TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    public static String getKey(SaveImSetupRequestDTO dto) {
        return MigrationEnums.BU_MIGRATION_OBJECTS.TcmParameters.getFileName() + "_" + dto.getBusinessUnit();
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
                if (tcmSetupLatest.getCommentsMtsn() != null && tcmSetupLatest.getCommentsMtsn() > 0) {
                    tcmSetupDTO.setCommentText(memoService.getMemoTextHtml(tcmSetupLatest.getCommentsMtsn(), "TCM", "A", userInfo.getBusinessUnit()));
                }
                // Attachments
                attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, tcmSetupLatest.getCommentsAttachmentGrp(), "TCM", userInfo.getBusinessUnit());

                tcmSetupLatest.setImSetupPk(0L);
                tcmSetupDTO.setImSetup(tcmSetupLatest);
                tcmSetupDTO.setBusinessUnit(userInfo.getBusinessUnit());
                resultantMigrationDTO.setTcmParameters(tcmSetupDTO);
                exportTracker.logExportSuccess(recordType, "No Record Details");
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
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void saveOrUpdateTcmParameterMigrationData(SaveImSetupRequestDTO tcmSetupDTO, ImportTracker importTracker) throws Exception {
        ImSetup tcmSetup = tcmSetupDTO.getImSetup();

        tcmSetup.setCommentsMtsn(memoService.saveMemoHtml("TCM", userInfo.getBusinessUnit(), tcmSetupDTO.getCommentText(), 0L));
        tcmSetup.setCommentsAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, tcmSetup.getCommentsAttachmentGrp(),
                "TCM", tcmSetup.getBusinessUnit(), userInfo.getBusinessUnit()));


        tcmSetup.setMatlOverConsNotifTemplate(validateImportedRecord(importTracker.getRecordMapForImport().getNotificationTemplateMap(),
                NotificationTemplateMigrationService.getKey(tcmSetup.getMatlOverConsNotifTemplate(), "TCM"),
                tcmSetup.getMatlOverConsNotifTemplate()));
        tcmSetup.setStockRoom(validateImportedRecord(importTracker.getRecordMapForImport().getGtStockRoomMap(), tcmSetup.getStockRoom(), tcmSetup.getStockRoom()));
        tcmSetup.setGtype(validateImportedRecord(importTracker.getRecordMapForImport().getGtTypeMap(), tcmSetup.getGtype(), tcmSetup.getGtype()));

        tcmSetup.setBusinessUnit(userInfo.getBusinessUnit());
        tcmSetupDTO.setBusinessUnit(userInfo.getBusinessUnit());
        tcmSetupDTO.setImSetup(tcmSetup);
        temperatureControlledMaterialService.saveImSetup(tcmSetupDTO);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList) throws SQLException {
        String exportTcmParameters = exportTracker.getRequestParams().getExportTcmParameters();
        if ("T".equals(exportTcmParameters)) {
            try {
                List<ImSetup> tcmSetupList = temperatureControlledMaterialDAO.getLatestImSetupList(businessUnitList);
                if (isNull(tcmSetupList) || tcmSetupList.isEmpty()) {
                    return;
                }
                List<SaveImSetupRequestDTO> resultantTcmParameterList = new ArrayList<>();
                for (ImSetup tcmSetupLatest : tcmSetupList) {
                    mapAndExportChildData(resultantMigrationDTO, exportTracker, tcmSetupLatest, businessUnitList);
                    SaveImSetupRequestDTO tcmSetupDTO = new SaveImSetupRequestDTO();
                    if (tcmSetupLatest.getCommentsMtsn() != null && tcmSetupLatest.getCommentsMtsn() > 0) {
                        tcmSetupDTO.setCommentText(memoService.getMemoTextHtml(tcmSetupLatest.getCommentsMtsn(), "TCM", "A", tcmSetupLatest.getBusinessUnit()));
                    }
                    // Attachments
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, tcmSetupLatest.getCommentsAttachmentGrp(), "TCM", tcmSetupLatest.getBusinessUnit());

                    tcmSetupLatest.setImSetupPk(0L);
                    tcmSetupDTO.setImSetup(tcmSetupLatest);
                    tcmSetupDTO.setBusinessUnit(tcmSetupLatest.getBusinessUnit());
                    resultantTcmParameterList.add(tcmSetupDTO);
                }
                resultantMigrationDTO.setTcmParameterList(resultantTcmParameterList);
                exportTracker.logExportSuccess(recordType, "No Record Details");
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, "No Record Details", ex);
                throw ex;
            }
        }
    }
}
