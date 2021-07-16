// LINT_TAG 8B1C9B23D39CE710D86350496C88331FED11B3FF438037A906AB29FCF8A080BB
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service(value = "GDefectCodeMigrationService")
public class GDefectCodeMigrationService {
    @Autowired
    DefectCodesDAO defectCodesDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                 List<String> defectCodes, List<String> businessUnitList) {
        boolean isSuccess = true;
        if (defectCodes.isEmpty()) {
            return isSuccess;
        }

        List<String> newDefectCodes = defectCodes.stream()
                .filter(item -> !exportTracker.getDefectCodeSet().contains(item))
                .collect(Collectors.toList());

        exportTracker.getApprovalGroupSet().addAll(newDefectCodes);
        try {
            List<GDefectCodes> defectCodeList = defectCodesDAO.getDefectCodeList(newDefectCodes, businessUnitList);
            resultantMigrationDTO.setDefectCodesList(defectCodeList);
        } catch (Exception ex) {
            ex.printStackTrace();
            isSuccess = false;
        }
        return  isSuccess;
    }

}
