// LINT_TAG FBA64B19D1B45D217667E35288486961B0ADDE2B0A2DC7138BAD8D0BAE41D2F3
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GtStockRoomMigrationService")
public class GtStockRoomMigrationService {
    final String recordType = "GT Stock Room";

    @Autowired
    GtStockRoomDAO gtStockRoomDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> stockRooms, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredStockRooms = stockRooms.stream().filter(stockRoom -> !exportTracker.getStockRoomSet().contains(stockRoom)).collect(Collectors.toSet());
        if (!filteredStockRooms.isEmpty()) {
            try {
                List<GtStockRoom> gtStockRoomList = gtStockRoomDAO.getGtStockRoomList(new ArrayList<>(filteredStockRooms), businessUnitList, null);
                for (GtStockRoom gtStockRoom : gtStockRoomList) {
                    resultantMigrationDTO.getGtStockRoomList().add(gtStockRoom);
                    exportTracker.getGtToolFamilySet().add(gtStockRoom.getStockRoom());
                    filteredStockRooms.remove(gtStockRoom.getStockRoom());
                }
                for (String stockRoom : filteredStockRooms) {
                    exportTracker.logExportFailure(recordType, stockRoom + ", GT", null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(GT)", String.join(", ", filteredStockRooms), ex);
                success = false;
            }
        }
        return success;
    }
}
