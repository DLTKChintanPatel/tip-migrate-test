// LINT_TAG 31E0183CDFF8A9A55DA4FDA89D7B6FB3E58B89C9E718279A71D9F0DDBB34EA7
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "CaTaskPlanTemplateMigrationService")
public class CaTaskPlanTemplateMigrationService {
    final String recordType = "CA Task Plan Template";

    @Autowired
    CorrectiveActionDAO correctiveActionDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTemplateNames = templateNames.stream().filter(template -> !exportTracker.getCaTaskPlanTemplateSet().contains(template)).collect(Collectors.toSet());
        if (!filteredTemplateNames.isEmpty()) {
            try {
                List<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperList = correctiveActionDAO.getCaTaskPlanTemplateUpperList(new ArrayList<>(filteredTemplateNames), businessUnitList);
                List<Long> ulsnList = caTaskPlanTemplateUpperList.stream().map(temp -> temp.getTemplateUlsn()).collect(Collectors.toList());
                List<CaTaskPlanTemplateLower> caTaskPlanTemplateLowerList = correctiveActionDAO.getCaTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                for (CaTaskPlanTemplateUpper caTaskPlanTemplateUpper : caTaskPlanTemplateUpperList) {
                    resultantMigrationDTO.getCaTaskPlanTemplateUpperList().add(caTaskPlanTemplateUpper);
                    exportTracker.getCaTaskPlanTemplateSet().add(caTaskPlanTemplateUpper.getTemplateName());
                    filteredTemplateNames.remove(caTaskPlanTemplateUpper.getTemplateName());
                }
                for (CaTaskPlanTemplateLower caTaskPlanTemplateLower : caTaskPlanTemplateLowerList) {
                    resultantMigrationDTO.getCaTaskPlanTemplateLowerList().add(caTaskPlanTemplateLower);
                }
                for (String templateName : filteredTemplateNames) {
                    exportTracker.logExportFailure(recordType, templateName + ", CA", null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(CA)", String.join(", ", filteredTemplateNames), ex);
                success = false;
            }
        }
        return success;
    }
}
