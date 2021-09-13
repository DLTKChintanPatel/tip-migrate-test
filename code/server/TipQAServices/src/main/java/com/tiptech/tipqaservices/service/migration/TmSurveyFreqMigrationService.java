// LINT_TAG 9BB65D8037B0361E77E48D3E47C159D024E6A83C5907BDF612539BF79FE49D27
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "TmSurveyFreqMigrationService")
public class TmSurveyFreqMigrationService extends BaseMigrationService {
    final String recordType = "TM Survey Freq";
    final String ImportExportKeyForList = "tmSurveyFreqList";

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> surveyFreqs, List<String> businessUnitList) {
        Set<String> newSurveyFreqs = surveyFreqs.stream().filter(surveyFreq -> !exportTracker.getSurveyFreqSet().contains(surveyFreq) && !StringHelper.isNullorEmpty(surveyFreq)).collect(Collectors.toSet());
        if (!newSurveyFreqs.isEmpty()) {
            try {
                List<TmSurveyFreq> surveyFreqObjList = tmCodeMaintDAO.getTmSurveyFreqList(new ArrayList<>(newSurveyFreqs), businessUnitList);
                exportTracker.getSurveyFreqSet().addAll(newSurveyFreqs);
                for (TmSurveyFreq surveyFreq : surveyFreqObjList) {
                    resultantMigrationDTO.getTmSurveyFreqList().add(surveyFreq);
                    newSurveyFreqs.remove(surveyFreq.getSurveyFreq());
                    exportTracker.logExportSuccess(recordType, surveyFreq.getSurveyFreq());
                }
                for (String surveyFreq : newSurveyFreqs) {
                    exportTracker.logNotFound(recordType, surveyFreq);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newSurveyFreqs), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getTmSurveyFreqList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, TmSurveyFreq> existingSurveyFreq = getExistingSurveyFreqMap(resultantMigrationDTO.getTmSurveyFreqList(), businessUnitList);
                for (TmSurveyFreq surveyFreq : resultantMigrationDTO.getTmSurveyFreqList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingSurveyFreq.get(surveyFreq.getSurveyFreq()) != null, importTracker);
                    RecordAndStatus<TmSurveyFreq> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getSurveyFreqMap(), surveyFreq.getSurveyFreq(), surveyFreq);
                    if (!isNull(operationType)) {
                        try {
                            surveyFreq.setDateRevised(currentDate);
                            surveyFreq.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                TmSurveyFreq previousRecord = existingSurveyFreq.get(surveyFreq.getSurveyFreq());
                                surveyFreq.setTmSurveyFreqPk(previousRecord.getTmSurveyFreqPk());
                                surveyFreq.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                surveyFreq.setTmSurveyFreqPk(0);
                                surveyFreq.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            tmCodeMaintDAO.saveOrUpdate(surveyFreq);
                            importTracker.logSaveSuccessful(recordType, surveyFreq.getSurveyFreq(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, surveyFreq.getSurveyFreq(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, surveyFreq.getSurveyFreq());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, TmSurveyFreq> getExistingSurveyFreqMap(List<TmSurveyFreq> surveyFreqsList, List<String> businessUnitList) {
        List<TmSurveyFreq> existingList = tmCodeMaintDAO.getTmSurveyFreqList(
                surveyFreqsList.stream().map(TmSurveyFreq::getSurveyFreq).collect(Collectors.toList()),
                businessUnitList);
        Map<String, TmSurveyFreq> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, TmSurveyFreq::getSurveyFreq);
        }
        return existingMap;
    }
}
