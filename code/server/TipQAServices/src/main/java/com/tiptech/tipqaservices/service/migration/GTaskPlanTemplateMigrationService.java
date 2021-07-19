// LINT_TAG 4806D5AD0BF252213D2214F389E4A45CE07FA351877681A54048E8077BDD1931
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "GTaskPlanTemplateMigrationService")
public class GTaskPlanTemplateMigrationService {
    final String recordType = "DM Task Plan Template";

    @Autowired
    GTaskPlanTemplateDAO gTaskPlanTemplateDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTemplateNames = templateNames.stream().filter(template -> !exportTracker.getDmTaskPlanTemplateSet().contains(template)).collect(Collectors.toSet());
        if (!filteredTemplateNames.isEmpty()) {
            try {
                List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = gTaskPlanTemplateDAO.getGTaskPlanTemplateUpperList(new ArrayList<>(filteredTemplateNames), businessUnitList);
                List<Long> ulsnList = gTaskPlanTemplateUpperList.stream().map(temp -> temp.getTemplateULSN()).collect(Collectors.toList());
                List<GTaskPlanTemplateLower> gTaskPlanTemplateLowerList = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                for (GTaskPlanTemplateUpper gTaskPlanTemplateUpper : gTaskPlanTemplateUpperList) {
                    resultantMigrationDTO.getgTaskPlanTemplateUpperList().add(gTaskPlanTemplateUpper);
                    exportTracker.getDmTaskPlanTemplateSet().add(gTaskPlanTemplateUpper.getTemplateName());
                    filteredTemplateNames.remove(gTaskPlanTemplateUpper.getTemplateName());
                }
                for (GTaskPlanTemplateLower gTaskPlanTemplateLower : gTaskPlanTemplateLowerList) {
                    resultantMigrationDTO.getgTaskPlanTemplateLowerList().add(gTaskPlanTemplateLower);
                }
                for (String templateName : filteredTemplateNames) {
                    exportTracker.logExportFailure(recordType, templateName + ", DM", null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(DM)", String.join(", ", filteredTemplateNames), ex);
                success = false;
            }
        }
        return success;
    }
}
