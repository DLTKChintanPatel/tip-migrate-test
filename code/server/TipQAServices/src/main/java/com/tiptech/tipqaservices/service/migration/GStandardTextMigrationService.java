// LINT_TAG B077837C56296EA50CB79E3E6A2FAE5A85B49410F99D48612B02DDD576CAE436
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GStandardTextDAO;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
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

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType,
                            Set<String> descriptions, List<String> businessUnitList) throws SQLException {
        Set<String> filteredDescriptions = descriptions.stream().
                filter(description -> !exportTracker.getStandardTextDescriptionSet().contains(description) && !StringHelper.isNullorEmpty(description)).
                collect(Collectors.toSet());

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

                    attachmentMigrationService.exportAttachmentGrp(
                            resultantMigrationDTO,
                            exportTracker,
                            gStandardText.getAttachmentGrp(),
                            "G",
                            gStandardText.getBusinessUnit());

                    resultantMigrationDTO.getgStandardTextList().add(gStandardText);
                    filteredDescriptions.remove(gStandardText.getShortDesc());
                    exportTracker.logExportSuccess(recordType, gStandardText.getShortDesc() + ", " + moduleType);
                }
                for (String description : filteredDescriptions) {
                    exportTracker.logNotFound(recordType, description + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredDescriptions), ex);
                throw ex;
            }
        }
    }

    private Map<String, GStandardText> getExistingStandardTextMap(List<GStandardText> standardTextToExportList, List<String> businessUnitList) {
        List<String> descriptions = standardTextToExportList.stream().map(GStandardText::getShortDesc).collect(Collectors.toList());
        List<GStandardText> existingStandardTextList = gStandardTextDAO.getGStandardTextList(descriptions, businessUnitList, null);
        Map<String, GStandardText> existingStandardTextMap = new HashMap<>();
        if (!isNull(existingStandardTextList)) {
            existingStandardTextMap = ListUtils.listToMap(existingStandardTextList, GStandardText::getShortDesc);
        }
        return existingStandardTextMap;
    }

    private void saveOrUpdateStandardText(ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType, GStandardText gStandardText,
                                          Map<String, GStandardText> existingStandardTextMap, Date currentDate) throws Exception {

        String srcBusinessUnit = gStandardText.getBusinessUnit();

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

        gStandardText.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(
                importTracker,
                gStandardText.getAttachmentGrp(),
                "G",
                srcBusinessUnit,
                gStandardText.getBusinessUnit()));

        gStandardTextDAO.updateSaveStandardText(gStandardText, operationType == ImportTracker.OPERATION_TYPE.INSERT);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgStandardTextList())
                && !resultantMigrationDTO.getgStandardTextList().isEmpty()) {

            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GStandardText> existingStandardTextMap = getExistingStandardTextMap(resultantMigrationDTO.getgStandardTextList(), businessUnitList);
                for (GStandardText gStandardText : resultantMigrationDTO.getgStandardTextList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingStandardTextMap.get(gStandardText.getShortDesc()) != null, importTracker);
                    RecordAndStatus<GStandardText> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getStandardTextMap(), gStandardText.getShortDesc(), gStandardText);
                    if (!isNull(operationType)) {
                        try {
                            saveOrUpdateStandardText(importTracker, operationType, gStandardText, existingStandardTextMap, currentDate);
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
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }
}
