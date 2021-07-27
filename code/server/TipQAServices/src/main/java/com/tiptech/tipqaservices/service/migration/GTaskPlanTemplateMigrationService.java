// LINT_TAG 4F3B678560FF8974358EC81ABD973CD5DD08B7BCAC02C078CFF1818A111EEE74
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GTaskPlanTemplateMigrationService")
public class GTaskPlanTemplateMigrationService extends BaseMigrationService {
    final String recordType = "DM Task Plan Template";
    final String ImportExportKeyForList = "gTaskPlanTemplates";

    @Autowired
    private GTaskPlanTemplateDAO gTaskPlanTemplateDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, String moduleType, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTemplateNames = templateNames.stream().filter(template -> !exportTracker.getDmTaskPlanTemplateSet().contains(template)).collect(Collectors.toSet());
        if (!filteredTemplateNames.isEmpty()) {
            try {
                List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = gTaskPlanTemplateDAO.getGTaskPlanTemplateUpperList(new ArrayList<>(filteredTemplateNames), businessUnitList);
                List<Long> ulsnList = gTaskPlanTemplateUpperList.stream().map(GTaskPlanTemplateUpper::getTemplateULSN).collect(Collectors.toList());
                List<GTaskPlanTemplateLower> gTaskPlanTemplateLowerList = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                for (GTaskPlanTemplateUpper gTaskPlanTemplateUpper : gTaskPlanTemplateUpperList) {
                    // Filter and set templateLower list
                    List<GTaskPlanTemplateLower> lowerList = gTaskPlanTemplateLowerList.stream().filter(lower -> lower.getTemplateULSN() == gTaskPlanTemplateUpper.getTemplateULSN()).collect(Collectors.toList());
                    for (GTaskPlanTemplateLower lower : lowerList) {
                        MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("G", "A", lower.getTaskPlanMtsn()), lower.getBusinessUnit());
                        lower.setStringTaskPlanMtsn(resp.getMemoHtml());
                    }
                    gTaskPlanTemplateUpper.setGtaskPlanTemplateLower(lowerList);

                    resultantMigrationDTO.getgTaskPlanTemplateUpperList().add(gTaskPlanTemplateUpper);
                    exportTracker.getDmTaskPlanTemplateSet().add(gTaskPlanTemplateUpper.getTemplateName());
                    filteredTemplateNames.remove(gTaskPlanTemplateUpper.getTemplateName());
                    exportTracker.logExportSuccess(recordType, gTaskPlanTemplateUpper.getTemplateName() + ", " + moduleType);
                }
                for (String templateName : filteredTemplateNames) {
                    exportTracker.logExportFailure(recordType, templateName + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredTemplateNames), ex);
                success = false;
            }
        }
        return success;
    }

    private Map<String, GTaskPlanTemplateUpper> getExistingTaskPlanTemplateUpperMap(List<GTaskPlanTemplateUpper> taskPlanTemplateUpperList, List<String> businessUnitList) {
        List<String> templateNames = taskPlanTemplateUpperList.stream().map(GTaskPlanTemplateUpper::getTemplateName).collect(Collectors.toList());
        List<GTaskPlanTemplateUpper> existingList = gTaskPlanTemplateDAO.getGTaskPlanTemplateUpperList(templateNames, businessUnitList);
        Map<String, GTaskPlanTemplateUpper> existingTaskPlanTempUpperMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingTaskPlanTempUpperMap = existingList.stream().collect(Collectors.toMap(GTaskPlanTemplateUpper::getTemplateName, Function.identity()));
        }
        return existingTaskPlanTempUpperMap;
    }

    private void saveOrUpdateTaskPlanTemplate(ImportTracker.OPERATION_TYPE operationType,
                                              GTaskPlanTemplateUpper upper,
                                              Map<String, GTaskPlanTemplateUpper> existingTaskPlanTempUpperMap,
                                              Date currentDate) throws Throwable {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GTaskPlanTemplateUpper previousRecord = existingTaskPlanTempUpperMap.get(upper.getTemplateName());
            // Delete Lower data if overwriting
            gTaskPlanTemplateDAO.deleteTaskCodeTemplateData(previousRecord.getTemplateULSN(), previousRecord.getBusinessUnit());
            upper.setTemplateULSN(previousRecord.getTemplateULSN());
            upper.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            upper.setTemplateULSN(0);
            upper.setBusinessUnit(userInfo.getBusinessUnit());
        }

        upper.setDateModified(currentDate);
        upper.setWhoModified(userInfo.getLoginId());

        for (GTaskPlanTemplateLower lower : upper.getGtaskPlanTemplateLower()) {
            lower.setTemplateLLSN(0);
            lower.setTemplateULSN(upper.getTemplateULSN());
            lower.setWhoModified(userInfo.getLoginId());
            lower.setDateModified(currentDate);
            lower.setBusinessUnit(upper.getBusinessUnit());
            lower.setTaskPlanMtsn(memoService.saveMemoHtml(
                    "G",
                    lower.getBusinessUnit(),
                    lower.getStringTaskPlanMtsn(),
                    lower.getTaskPlanMtsn()));
        }
        gTaskPlanTemplateDAO.saveOrUpdateGTaskPlanTemplate(upper);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) throws Throwable {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgTaskPlanTemplateUpperList())
                && !resultantMigrationDTO.getgTaskPlanTemplateUpperList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GTaskPlanTemplateUpper> existingTaskPlanTempUpperMap = getExistingTaskPlanTemplateUpperMap(resultantMigrationDTO.getgTaskPlanTemplateUpperList(), businessUnitList);

            for (GTaskPlanTemplateUpper upper : resultantMigrationDTO.getgTaskPlanTemplateUpperList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskPlanTempUpperMap.get(upper.getTemplateName()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        saveOrUpdateTaskPlanTemplate(operationType, upper, existingTaskPlanTempUpperMap, currentDate);
                        importTracker.logSaveSuccessful(recordType, upper.getTemplateName(), operationType);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, upper.getTemplateName(), operationType, ex);
                    }
                }
            }
        }
    }
}
