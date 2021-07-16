// LINT_TAG 8B1C9B23D39CE710D86350496C88331FED11B3FF438037A906AB29FCF8A080BC
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GClassCodeDAO;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service(value = "GClassCodeMigrationService")
public class GClassCodeMigrationService {
    @Autowired
    GClassCodeDAO gClassCodeDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                               List<String> classCodes, List<String> businessUnitList) {
        boolean isSuccess = true;
        if (classCodes.isEmpty()) {
            return isSuccess;
        }

        List<String> newClassCodes = classCodes.stream()
                .filter(item -> !exportTracker.getClassCodeSet().contains(item))
                .collect(Collectors.toList());

        exportTracker.getClassCodeSet().addAll(newClassCodes);
        try {
            List<GClassCode> classCodeList = gClassCodeDAO.getClassCodeList(newClassCodes, businessUnitList);
            resultantMigrationDTO.setClassCodeList(classCodeList);
        } catch (Exception ex) {
            ex.printStackTrace();
            isSuccess = false;
        }
        return  isSuccess;
    }

}
