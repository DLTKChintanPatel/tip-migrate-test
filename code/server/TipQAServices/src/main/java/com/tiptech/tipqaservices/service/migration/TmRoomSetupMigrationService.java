// LINT_TAG 72B490199D80930F486B1DCBAE9D186D18FC87DD2FC2FD2CFADA8D4726562FF6
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "TmRoomSetupMigrationService")
public class TmRoomSetupMigrationService extends BaseMigrationService {
    final String recordType = "TM Room Setup";
    final String ImportExportKeyForList = "tmRoomSetupList";

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> roomSetups, List<String> businessUnitList) {
        Set<String> newRoomSetups = roomSetups.stream().filter(roomSetup -> !exportTracker.getRoomSetupSet().contains(roomSetup) && !StringHelper.isNullorEmpty(roomSetup)).collect(Collectors.toSet());
        if (!newRoomSetups.isEmpty()) {
            try {
                List<TmRoomSetup> roomSetupObjList = tmCodeMaintDAO.getTmRoomSetupList(new ArrayList<>(newRoomSetups), businessUnitList);
                exportTracker.getRoomSetupSet().addAll(newRoomSetups);
                for (TmRoomSetup roomSetup : roomSetupObjList) {
                    resultantMigrationDTO.getTmRoomSetupList().add(roomSetup);
                    newRoomSetups.remove(roomSetup.getRoomSetup());
                    exportTracker.logExportSuccess(recordType, roomSetup.getRoomSetup());
                }
                for (String roomSetup : newRoomSetups) {
                    exportTracker.logNotFound(recordType, roomSetup);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newRoomSetups), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getTmRoomSetupList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, TmRoomSetup> existingRoomSetup = getExistingRoomSetupMap(resultantMigrationDTO.getTmRoomSetupList(), businessUnitList);
                for (TmRoomSetup roomSetup : resultantMigrationDTO.getTmRoomSetupList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingRoomSetup.get(roomSetup.getRoomSetup()) != null, importTracker);
                    RecordAndStatus<TmRoomSetup> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getRoomSetupMap(), roomSetup.getRoomSetup(), roomSetup);
                    if (!isNull(operationType)) {
                        try {
                            roomSetup.setDateRevised(currentDate);
                            roomSetup.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                TmRoomSetup previousRecord = existingRoomSetup.get(roomSetup.getRoomSetup());
                                roomSetup.setTmRoomSetupPk(previousRecord.getTmRoomSetupPk());
                                roomSetup.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                roomSetup.setTmRoomSetupPk(0);
                                roomSetup.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            tmCodeMaintDAO.saveOrUpdate(roomSetup);
                            importTracker.logSaveSuccessful(recordType, roomSetup.getRoomSetup(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, roomSetup.getRoomSetup(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, roomSetup.getRoomSetup());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, TmRoomSetup> getExistingRoomSetupMap(List<TmRoomSetup> roomSetupsList, List<String> businessUnitList) {
        List<TmRoomSetup> existingList = tmCodeMaintDAO.getTmRoomSetupList(
                roomSetupsList.stream().map(TmRoomSetup::getRoomSetup).collect(Collectors.toList()),
                businessUnitList);
        Map<String, TmRoomSetup> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, TmRoomSetup::getRoomSetup);
        }
        return existingMap;
    }
}
