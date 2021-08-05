// LINT_TAG 7B2B613098D077754C8C3E165BBAD61D2DEF01E5677B5B9D942E91E476F4B0EA
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GStandardTextDAO;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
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

@Service(value = "GStandardTextMigrationService")
public class GStandardTextMigrationService extends BaseMigrationService {
    final String recordType = "Standard Text";
    final String ImportExportKeyForList = "gStandardTextList";

    @Autowired
    private GStandardTextDAO gStandardTextDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> descriptions, List<String> businessUnitList) {
        boolean success = true;
        Set<String> filteredDescriptions = descriptions.stream().filter(description -> !exportTracker.getStandardTextDescriptionSet().contains(description)).collect(Collectors.toSet());
        if (!filteredDescriptions.isEmpty()) {
            try {
                exportTracker.getStandardTextDescriptionSet().addAll(filteredDescriptions);
                List<GStandardText> gStandardTextList = gStandardTextDAO.getGStandardTextList(new ArrayList<>(filteredDescriptions), businessUnitList, null);
                for (GStandardText gStandardText : gStandardTextList) {
                    gStandardText.setStandartText(memoService.getMemoTextHtml(
                            gStandardText.getStandardTextMtsn(),
                            "G",
                            gStandardText.getRStatus(),
                            gStandardText.getBusinessUnit()));

                    resultantMigrationDTO.getgStandardTextList().add(gStandardText);
                    filteredDescriptions.remove(gStandardText.getShortDesc());
                    exportTracker.logExportSuccess(recordType, gStandardText.getShortDesc() + ", " + moduleType);
                }
                for (String description : filteredDescriptions) {
                    exportTracker.logExportFailure(recordType, description + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredDescriptions), ex);
                success = false;
            }
        }
        return success;
    }

    private Map<String, GStandardText> getExistingStandardTextMap(List<GStandardText> standardTextToExportList, List<String> businessUnitList) {
        List<String> descriptions = standardTextToExportList.stream().map(GStandardText::getShortDesc).collect(Collectors.toList());
        List<GStandardText> existingStandardTextList = gStandardTextDAO.getGStandardTextList(descriptions, businessUnitList, null);
        Map<String, GStandardText> existingStandardTextMap = new HashMap<>();
        if (!isNull(existingStandardTextList)) {
            existingStandardTextMap = existingStandardTextList.stream().collect(Collectors.toMap(GStandardText::getShortDesc, Function.identity()));
        }
        return existingStandardTextMap;
    }

    private void saveOrUpdateStandardText(ImportTracker.OPERATION_TYPE operationType,
                                          GStandardText gStandardText,
                                          Map<String, GStandardText> existingStandardTextMap,
                                          Date currentDate) throws Exception {

        gStandardText.setDateModified(currentDate);
        gStandardText.setWhoModified(userInfo.getLoginId());

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GStandardText previousRecord = existingStandardTextMap.get(gStandardText.getShortDesc());
            gStandardText.setGStandardTextPk(previousRecord.getGStandardTextPk());
            gStandardText.setUniquesn(previousRecord.getUniquesn());
            gStandardText.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            gStandardText.setGStandardTextPk(0);
            gStandardText.setUniquesn(0);
            gStandardText.setBusinessUnit(userInfo.getBusinessUnit());
        }

        gStandardText.setStandardTextMtsn(memoService.saveMemoHtml(
                "G",
                gStandardText.getBusinessUnit(),
                gStandardText.getStandartText(),
                gStandardText.getStandardTextMtsn()));

        gStandardTextDAO.updateSaveStandardText(gStandardText, operationType == ImportTracker.OPERATION_TYPE.INSERT);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgStandardTextList())
                && !resultantMigrationDTO.getgStandardTextList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentDBDate();
            Map<String, GStandardText> existingStandardTextMap = getExistingStandardTextMap(resultantMigrationDTO.getgStandardTextList(), businessUnitList);
            for (GStandardText gStandardText : resultantMigrationDTO.getgStandardTextList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingStandardTextMap.get(gStandardText.getShortDesc()) != null, importTracker);
                RecordAndStatus<GStandardText> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getStandardTextMap(), gStandardText.getShortDesc(), gStandardText);
                if (!isNull(operationType)) {
                    try {
                        saveOrUpdateStandardText(operationType, gStandardText, existingStandardTextMap, currentDate);
                        importTracker.logSaveSuccessful(recordType, gStandardText.getShortDesc(), operationType);
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, gStandardText.getShortDesc(), operationType, ex);
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                    }
                } else {
                    importTracker.logDuplicate(recordType, gStandardText.getShortDesc());
                    recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                }
            }
        }
    }
}
