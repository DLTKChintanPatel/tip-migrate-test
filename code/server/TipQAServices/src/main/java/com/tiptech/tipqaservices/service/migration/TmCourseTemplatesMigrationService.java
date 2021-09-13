// LINT_TAG EE39FB1A6A8EF87B4DC27E644A61504A56A977B42FEAD3E28269F09F0BED72CA
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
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

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "TmCourseTemplatesMigrationService")
public class TmCourseTemplatesMigrationService extends BaseMigrationService {
    final String recordType = "TM Course Templates";
    final String ImportExportKeyForList = "tmCourseTemplates";

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    MemoService memoService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    TmRoomSetupMigrationService tmRoomSetupMigrationService;

    @Autowired
    TmTrainingMethodMigrationService tmTrainingMethodMigrationService;

    @Autowired
    GInspSkillLevelMigrationService gInspSkillLevelMigrationService;

    @Autowired
    TmSurveyFreqMigrationService tmSurveyFreqMigrationService;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> courseTemplates, List<String> businessUnitList) throws SQLException {
        Set<String> newCourseTemplates = courseTemplates.stream().filter(temp -> !exportTracker.getCourseTemplateSet().contains(temp) && !StringHelper.isNullorEmpty(temp)).collect(Collectors.toSet());
        if (!newCourseTemplates.isEmpty()) {
            try {
                List<TmCourseTemplates> courseTemplateObjList = tmCodeMaintDAO.getTmCourseTemplatesList(new ArrayList<>(newCourseTemplates), businessUnitList);
                exportTracker.getCourseTemplateSet().addAll(newCourseTemplates);
                for (TmCourseTemplates courseTemplate : courseTemplateObjList) {
                    attachmentMigrationService.exportAttachmentGrp(
                            resultantMigrationDTO,
                            exportTracker,
                            courseTemplate.getAttachmentGrp(),
                            "TM",
                            courseTemplate.getBusinessUnit()
                    );
                    courseTemplate.setCtMtsnText(memoService.getMemoTextHtml(
                            courseTemplate.getCtMtsn(),
                            "TM",
                            "A",
                            courseTemplate.getBusinessUnit()
                    ));
                    resultantMigrationDTO.getTmCourseTemplatesList().add(courseTemplate);
                    newCourseTemplates.remove(courseTemplate.getCourseId());
                    exportTracker.logExportSuccess(recordType, courseTemplate.getCourseId());
                }
                exportChildEntityRecords(resultantMigrationDTO, exportTracker, courseTemplateObjList, businessUnitList);

                for (String courseTemplate : newCourseTemplates) {
                    exportTracker.logNotFound(recordType, courseTemplate);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newCourseTemplates), ex);
                throw ex;
            }
        }
    }

    private void exportChildEntityRecords(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                          List<TmCourseTemplates> courseList, List<String> businessUnitList) throws SQLException {

        Set<String> roomSetups = courseList.stream().map(TmCourseTemplates::getRoomSetup).collect(Collectors.toSet());
        Set<String> trainingMethods = courseList.stream().map(TmCourseTemplates::getTrainingMethod).collect(Collectors.toSet());
        Set<String> surveyFreqs = courseList.stream().map(TmCourseTemplates::getSurveyFreq).collect(Collectors.toSet());
        Set<String> skillLevels = courseList.stream().map(TmCourseTemplates::getSkillLevel).collect(Collectors.toSet());

        tmRoomSetupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, roomSetups, businessUnitList);
        tmSurveyFreqMigrationService.exportBatch(resultantMigrationDTO, exportTracker, surveyFreqs, businessUnitList);
        tmTrainingMethodMigrationService.exportBatch(resultantMigrationDTO, exportTracker, trainingMethods, businessUnitList);
        gInspSkillLevelMigrationService.exportBatch(resultantMigrationDTO, exportTracker, skillLevels, businessUnitList);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getTmCourseTemplatesList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, TmCourseTemplates> existingCourseTemplate = getExistingCourseTemplateMap(resultantMigrationDTO.getTmCourseTemplatesList(), businessUnitList);
                Map<String, TmPersonnel> personnelMap = getPersonnelMap(resultantMigrationDTO.getTmCourseTemplatesList(), businessUnitList);
                importChildEntityRecords(importTracker, resultantMigrationDTO);

                for (TmCourseTemplates courseTemplate : resultantMigrationDTO.getTmCourseTemplatesList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCourseTemplate.get(courseTemplate.getCourseId()) != null, importTracker);
                    RecordAndStatus<TmCourseTemplates> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCourseTemplatesMap(), courseTemplate.getCourseId(), courseTemplate);
                    if (!isNull(operationType)) {
                        try {
                            importTmCourseTemplate(courseTemplate, currentDate, operationType, importTracker, existingCourseTemplate, personnelMap);
                            importTracker.logSaveSuccessful(recordType, courseTemplate.getCourseId(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, courseTemplate.getCourseId(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, courseTemplate.getCourseId());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            tmRoomSetupMigrationService.importBatch(importTracker, resultantMigrationDTO);
            tmSurveyFreqMigrationService.importBatch(importTracker, resultantMigrationDTO);
            tmTrainingMethodMigrationService.importBatch(importTracker, resultantMigrationDTO);
            gInspSkillLevelMigrationService.importBatch(importTracker, resultantMigrationDTO);
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private Map<String, TmCourseTemplates> getExistingCourseTemplateMap(List<TmCourseTemplates> courseTemplatesList, List<String> businessUnitList) {
        List<TmCourseTemplates> existingList = tmCodeMaintDAO.getTmCourseTemplatesList(
                courseTemplatesList.stream().map(TmCourseTemplates::getCourseId).collect(Collectors.toList()),
                businessUnitList);
        Map<String, TmCourseTemplates> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, TmCourseTemplates::getCourseId);
        }
        return existingMap;
    }

    private Map<String, TmPersonnel> getPersonnelMap(List<TmCourseTemplates> templatesList, List<String> businessUnitList) {
        Set<String> personnelIds = templatesList.stream().map(TmCourseTemplates::getInstructorId).collect(Collectors.toSet());
        List<TmPersonnel> tmPersonnelList = tmCodeMaintDAO.getTmPersonnelList(new ArrayList<>(personnelIds), businessUnitList);
        return ListUtils.listToMap(tmPersonnelList, TmPersonnel::getPersonnelId);
    }

    private void importTmCourseTemplate(TmCourseTemplates courseTemplate, Date currentDate, ImportTracker.OPERATION_TYPE operationType, ImportTracker importTracker,
                                        Map<String, TmCourseTemplates> existingCourseTemplate, Map<String, TmPersonnel> personnelMap) throws IOException {

        String srcBusinessUnit = courseTemplate.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            TmCourseTemplates previousRecord = existingCourseTemplate.get(courseTemplate.getCourseId());
            courseTemplate.setTmCourseTemplatesPk(previousRecord.getTmCourseTemplatesPk());
            courseTemplate.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            courseTemplate.setTmCourseTemplatesPk(0);
            courseTemplate.setBusinessUnit(userInfo.getBusinessUnit());
        }
        if (isNull(personnelMap.get(courseTemplate.getInstructorId()))) {
            courseTemplate.setInstructorId(null);
        }
        courseTemplate.setDateModified(currentDate);
        courseTemplate.setWhoModified(userInfo.getLoginId());
        courseTemplate.setCtMtsn(memoService.saveMemoHtml("TM", courseTemplate.getBusinessUnit(), courseTemplate.getCtMtsnText(), courseTemplate.getCtMtsn()));
        courseTemplate.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, courseTemplate.getAttachmentGrp(), "TM", srcBusinessUnit, courseTemplate.getBusinessUnit()));
        courseTemplate.setTrainingMethod(validateImportedRecord(importTracker.getRecordMapForImport().getTrainingMethodMap(), courseTemplate.getTrainingMethod(), courseTemplate.getTrainingMethod()));
        courseTemplate.setRoomSetup(validateImportedRecord(importTracker.getRecordMapForImport().getRoomSetupMap(), courseTemplate.getRoomSetup(), courseTemplate.getRoomSetup()));
        courseTemplate.setSkillLevel(validateImportedRecord(importTracker.getRecordMapForImport().getSkillLevelMap(), courseTemplate.getSkillLevel(), courseTemplate.getSkillLevel()));
        courseTemplate.setSurveyFreq(validateImportedRecord(importTracker.getRecordMapForImport().getSurveyFreqMap(), courseTemplate.getSurveyFreq(), courseTemplate.getSurveyFreq()));
        tmCodeMaintDAO.saveOrUpdate(courseTemplate);
    }
}
