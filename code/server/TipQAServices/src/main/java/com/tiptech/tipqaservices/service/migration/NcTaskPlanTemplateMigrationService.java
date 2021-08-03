// LINT_TAG D616741162AEDF84B5B4703BC7C5275AAB6F67F7624A069EBBC2A619BDDF71FF
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "NcTaskPlanTemplateMigrationService")
public class NcTaskPlanTemplateMigrationService {
    final String recordType = "NC Task Plan Template";

    @Autowired
    NonconformanceGeneralDAO nonconformanceGeneralDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTemplateNames = templateNames.stream().filter(template -> !exportTracker.getNcTaskPlanTemplateSet().contains(template)).collect(Collectors.toSet());
        if (!filteredTemplateNames.isEmpty()) {
            try {
                List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = nonconformanceGeneralDAO.getNcTaskPlanTemplateUpperList(new ArrayList<>(filteredTemplateNames), businessUnitList);
                List<Long> ulsnList = ncTaskPlanTemplateUpperList.stream().map(temp -> temp.getTemplateUlsn()).collect(Collectors.toList());
                List<NcTaskPlanTemplateLower> ncTaskPlanTemplateLowerList = nonconformanceGeneralDAO.getNcTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                for (NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper : ncTaskPlanTemplateUpperList) {
                    resultantMigrationDTO.getNcTaskPlanTemplateUpperList().add(ncTaskPlanTemplateUpper);
                    exportTracker.getNcTaskPlanTemplateSet().add(ncTaskPlanTemplateUpper.getTemplateName());
                    filteredTemplateNames.remove(ncTaskPlanTemplateUpper.getTemplateName());
                }
                for (NcTaskPlanTemplateLower ncTaskPlanTemplateLower : ncTaskPlanTemplateLowerList) {
                    resultantMigrationDTO.getNcTaskPlanTemplateLowerList().add(ncTaskPlanTemplateLower);
                }
                for (String templateName : filteredTemplateNames) {
                    exportTracker.logExportFailure(recordType, templateName + ", NC", null);
                }
            }
            catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(NC)", String.join(", ", filteredTemplateNames), ex);
                success = false;
            }
        }
        return success;
    }
}
