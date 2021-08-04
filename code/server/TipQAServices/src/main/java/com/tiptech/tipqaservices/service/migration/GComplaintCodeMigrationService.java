// LINT_TAG 1757D89F6F33E761F68978E198AA7F7241A9FA5C463BC50B4C5A4EB3722B5306
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GComplaintCodeDAO;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GComplaintCodeMigrationService")
public class GComplaintCodeMigrationService {
    final String recordType = "Complaint Code";

    @Autowired
    GComplaintCodeDAO gComplaintCodeDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> complaintCodes, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredComplaintCodes = complaintCodes.stream().filter(complaintCode -> !exportTracker.getComplaintCodeSet().contains(complaintCode)).collect(Collectors.toSet());
        if (!filteredComplaintCodes.isEmpty()) {
            try {
                List<GComplaintCode> gComplaintCodeList = gComplaintCodeDAO.getGComplaintCodeList(new ArrayList<>(filteredComplaintCodes), businessUnitList, null);
                for (GComplaintCode gComplaintCode : gComplaintCodeList) {
                    resultantMigrationDTO.getgComplaintCodeList().add(gComplaintCode);
                    exportTracker.getComplaintCodeSet().add(gComplaintCode.getComplaintCode());
                    filteredComplaintCodes.remove(gComplaintCode.getComplaintCode());
                }
                for (String complaintCode : filteredComplaintCodes) {
                    exportTracker.logExportFailure(recordType, complaintCode + ", " + moduleType, null);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredComplaintCodes), ex);
                success = false;
            }
        }
        return success;
    }
}
