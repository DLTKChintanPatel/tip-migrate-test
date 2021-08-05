// LINT_TAG 5369D3D1335836E0AF91ADEF6FE9E95069F304851A0D0D6D1E12076FE428D1AA
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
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

@Service(value = "CaTaskPlanTemplateMigrationService")
public class CaTaskPlanTemplateMigrationService extends BaseMigrationService {
    final String recordType = "CA Task Plan Template";
    final String ImportExportKeyForList = "caTaskPlanTemplates";

    @Autowired
    CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> templateNames, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredTemplateNames = templateNames.stream().filter(template -> !exportTracker.getCaTaskPlanTemplateSet().contains(template)).collect(Collectors.toSet());
        if (!filteredTemplateNames.isEmpty()) {
            try {
                List<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperList = correctiveActionDAO.getCaTaskPlanTemplateUpperList(new ArrayList<>(filteredTemplateNames), businessUnitList);
                List<Long> ulsnList = caTaskPlanTemplateUpperList.stream().map(CaTaskPlanTemplateUpper::getTemplateUlsn).collect(Collectors.toList());
                List<CaTaskPlanTemplateLower> caTaskPlanTemplateLowerList = correctiveActionDAO.getCaTaskPlanTemplateLowerListByUlsn(ulsnList, businessUnitList);
                for (CaTaskPlanTemplateUpper caTaskPlanTemplateUpper : caTaskPlanTemplateUpperList) {
                    // Filter and set templateLower list
                    List<CaTaskPlanTemplateLower> lowerList = caTaskPlanTemplateLowerList.stream().
                            filter(lower -> lower.getTemplateUlsn() == caTaskPlanTemplateUpper.getTemplateUlsn()).
                            collect(Collectors.toList());

                    for (CaTaskPlanTemplateLower lower : lowerList) {
                        MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO("CA", "A", lower.getTaskPlanMtsn()), lower.getBusinessUnit());
                        lower.setTaskPlanString(resp.getMemoHtml());
                    }
                    caTaskPlanTemplateUpper.setCaTaskPlanTemplateLowerList(lowerList);
                    resultantMigrationDTO.getCaTaskPlanTemplateUpperList().add(caTaskPlanTemplateUpper);
                    exportTracker.getCaTaskPlanTemplateSet().add(caTaskPlanTemplateUpper.getTemplateName());
                    filteredTemplateNames.remove(caTaskPlanTemplateUpper.getTemplateName());
                    exportTracker.logExportSuccess(recordType, caTaskPlanTemplateUpper.getTemplateName() + ", CA");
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

    private Map<String, CaTaskPlanTemplateUpper> getExistingTaskPlanTemplateUpperMap(List<CaTaskPlanTemplateUpper> taskPlanTemplateUpperList, List<String> businessUnitList) {
        List<String> templateNames = taskPlanTemplateUpperList.stream().map(CaTaskPlanTemplateUpper::getTemplateName).collect(Collectors.toList());
        List<CaTaskPlanTemplateUpper> existingList = correctiveActionDAO.getCaTaskPlanTemplateUpperList(templateNames, businessUnitList);
        Map<String, CaTaskPlanTemplateUpper> existingTaskPlanTempUpperMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingTaskPlanTempUpperMap = existingList.stream().collect(Collectors.toMap(CaTaskPlanTemplateUpper::getTemplateName, Function.identity()));
        }
        return existingTaskPlanTempUpperMap;
    }

    private void saveOrUpdateTaskPlanTemplate(ImportTracker.OPERATION_TYPE operationType,
                                              CaTaskPlanTemplateUpper upper,
                                              Map<String, CaTaskPlanTemplateUpper> existingTaskPlanTempUpperMap,
                                              Date currentDate) throws Throwable {

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            CaTaskPlanTemplateUpper previousRecord = existingTaskPlanTempUpperMap.get(upper.getTemplateName());
            // Delete Lower data if overwriting
            correctiveActionDAO.deleteAllCaTaskUpperDataFromLower(previousRecord.getTemplateUlsn(), previousRecord.getBusinessUnit());
            upper.setTemplateUlsn(previousRecord.getTemplateUlsn());
            upper.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            upper.setTemplateUlsn(0);
            upper.setBusinessUnit(userInfo.getBusinessUnit());
        }
        for (CaTaskPlanTemplateLower lower : upper.getCaTaskPlanTemplateLowerList()) {
            lower.setTemplateLlsn(0);
            lower.setTemplateUlsn(upper.getTemplateUlsn());
            lower.setWhoModified(userInfo.getLoginId());
            lower.setDateModified(currentDate);
            lower.setBusinessUnit(upper.getBusinessUnit());
            lower.setTaskPlanMtsn(memoService.saveMemoHtml(
                    "CA",
                    lower.getBusinessUnit(),
                    lower.getTaskPlanString(),
                    lower.getTaskPlanMtsn()));
        }

        correctiveActionDAO.saveOrUpdateCaTaskPlanTemplate(upper);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) throws Throwable {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgTaskPlanTemplateUpperList())
                && !resultantMigrationDTO.getgTaskPlanTemplateUpperList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, CaTaskPlanTemplateUpper> existingTaskPlanTempMap = getExistingTaskPlanTemplateUpperMap(resultantMigrationDTO.getCaTaskPlanTemplateUpperList(), businessUnitList);

            for (CaTaskPlanTemplateUpper upper : resultantMigrationDTO.getCaTaskPlanTemplateUpperList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingTaskPlanTempMap.get(upper.getTemplateName()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        saveOrUpdateTaskPlanTemplate(operationType, upper, existingTaskPlanTempMap, currentDate);
                        importTracker.logSaveSuccessful(recordType, upper.getTemplateName(), operationType);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, upper.getTemplateName(), operationType, ex);
                    }
                }
            }
        }
    }
}
