// LINT_TAG 36DA4A2E5D7575AB06F742BA4CB39924F37C9697E831E56F37C7254DCA94044C
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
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
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GtStockRoomMigrationService")
public class GtStockRoomMigrationService extends BaseMigrationService {
    final String recordType = "GT Stock Room";
    final String ImportExportKeyForList = "gtStockRoomList";

    @Autowired
    private GtStockRoomDAO gtStockRoomDAO;

    @Autowired
    private UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> stockRooms, List<String> businessUnitList) {
        Set<String> filteredStockRooms = stockRooms.stream().filter(stockRoom -> !exportTracker.getStockRoomSet().contains(stockRoom) && !StringHelper.isNullorEmpty(stockRoom)).collect(Collectors.toSet());
        if (!filteredStockRooms.isEmpty()) {
            try {
                List<GtStockRoom> gtStockRoomList = gtStockRoomDAO.getGtStockRoomList(new ArrayList<>(filteredStockRooms), businessUnitList, null);
                for (GtStockRoom gtStockRoom : gtStockRoomList) {
                    resultantMigrationDTO.getGtStockRoomList().add(gtStockRoom);
                    exportTracker.getStockRoomSet().add(gtStockRoom.getStockRoom());
                    filteredStockRooms.remove(gtStockRoom.getStockRoom());
                    exportTracker.logExportSuccess(recordType, gtStockRoom.getStockRoom() + ", GT");
                }
                for (String stockRoom : filteredStockRooms) {
                    exportTracker.logNotFound(recordType, stockRoom + ", GT");
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType + "(GT)", filteredStockRooms, ex);
                throw ex;
            }
        }
    }

    private Map<String, GtStockRoom> getExistingStockRoomMap(List<GtStockRoom> stockRoomToExportList, List<String> businessUnitList) {
        List<String> stockRooms = stockRoomToExportList.stream().map(GtStockRoom::getStockRoom).collect(Collectors.toList());
        List<GtStockRoom> existingStockRoomList = gtStockRoomDAO.getGtStockRoomList(stockRooms, businessUnitList, null);
        Map<String, GtStockRoom> existingStockRoomMap = new HashMap<>();
        if (!isNull(existingStockRoomList)) {
            existingStockRoomMap = ListUtils.listToMap(existingStockRoomList, GtStockRoom::getStockRoom);
        }
        return existingStockRoomMap;
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getGtStockRoomList())
                && !resultantMigrationDTO.getGtStockRoomList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Map<String, GtStockRoom> existingStockRoomMap = getExistingStockRoomMap(resultantMigrationDTO.getGtStockRoomList(), businessUnitList);
                for (GtStockRoom gtStockRoom : resultantMigrationDTO.getGtStockRoomList()) {
                    RecordAndStatus<GtStockRoom> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getGtStockRoomMap(), gtStockRoom.getStockRoom(), gtStockRoom);
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingStockRoomMap.get(gtStockRoom.getStockRoom()) != null, importTracker);
                    if (!isNull(operationType)) {
                        try {
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GtStockRoom previousRecord = existingStockRoomMap.get(gtStockRoom.getStockRoom());
                                gtStockRoom.setGtStockRoomPk(previousRecord.getGtStockRoomPk());
                                gtStockRoom.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                gtStockRoom.setGtStockRoomPk(0);
                                gtStockRoom.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            gtStockRoomDAO.saveOrUpdate(gtStockRoom);
                            importTracker.logSaveSuccessful(recordType, gtStockRoom.getStockRoom(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, gtStockRoom.getStockRoom(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, gtStockRoom.getStockRoom());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
