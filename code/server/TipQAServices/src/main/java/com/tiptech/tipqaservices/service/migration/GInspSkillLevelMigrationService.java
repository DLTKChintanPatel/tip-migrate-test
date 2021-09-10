// LINT_TAG 120A894DABB1074CC72E0EDA6D2465FC6CE3FF07C2493B5C81A783A4EBC41E06
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevelAudit;
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.SkillLevelMigrationDTO;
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
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GInspSkillLevelMigrationService")
public class GInspSkillLevelMigrationService extends BaseMigrationService {
    final String recordType = "Skill Level";
    final String courseTemplateRelation = "Skill Level to CourseTemplate Relation";
    final String preReqSkillRelation = "Skill Level to PreReqSkill Relation";
    final String skillToProcRelation = "Skill Level to Procedures Relation";
    final String ImportExportKeyForList = "skillLevelList";

    @Autowired
    GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    @Autowired
    MemoService memoService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    TmTrainingTypeMigrationService tmTrainingTypeMigrationService;

    @Autowired
    GInspSkillClassMigrationService gInspSkillClassMigrationService;

    @Autowired
    TmCourseTemplatesMigrationService tmCourseTemplatesMigrationService;

    public static String getKey(SkillLevelMigrationDTO dto) {
        return dto.getgInspSkillLevel().getSkillLevel();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> skillLevels, List<String> businessUnitList) throws SQLException {
        Set<String> newSkillLevels = skillLevels.stream().filter(x -> !exportTracker.getSkillLevelSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newSkillLevels.isEmpty()) {
            try {
                exportTracker.getSkillLevelSet().addAll(newSkillLevels);
                List<GInspSkillLevel> skillLevelList = gInspSkillLevelDAO.getSkillLevelRelData(new ArrayList<>(newSkillLevels), businessUnitList, "skillLevel", GInspSkillLevel.class);
                Map<String, List<TmSkillToCourseTemplate>> courseTempMap = getCourseTempMap(resultantMigrationDTO, exportTracker, new ArrayList<>(newSkillLevels), businessUnitList);
                Map<String, List<TmSkillToPrereqSkill>> preReqMap = getTmSkillPreReqMap(resultantMigrationDTO, exportTracker, new ArrayList<>(newSkillLevels), businessUnitList);
                Map<String, List<TmSkillToProc>> skillToProcMap = getSkillToProcMap(new ArrayList<>(newSkillLevels), businessUnitList);
                Set<String> trainingTypes = new HashSet<>();
                Set<String> skillClasses = new HashSet<>();

                for (GInspSkillLevel skillLevel : skillLevelList) {
                    trainingTypes.add(skillLevel.getTrainingType());
                    skillClasses.add(skillLevel.getSkillClass());
                    skillLevel.setCommentText(memoService.getMemoTextHtml(skillLevel.getSkillLevelMtsn(), "G", "A", skillLevel.getBusinessUnit()));
                    skillLevel.setTrainingText(memoService.getMemoTextHtml(skillLevel.getSkillTrainMtsn(), "G", "A", skillLevel.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, skillLevel.getAttachmentGrp(), "G", skillLevel.getBusinessUnit());
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, skillLevel.getAttachmentGrp2(), "G", skillLevel.getBusinessUnit());

                    SkillLevelMigrationDTO dto = new SkillLevelMigrationDTO();
                    dto.setgInspSkillLevel(skillLevel);
                    dto.setTmSkillToCourseTemplateList(courseTempMap.getOrDefault(skillLevel.getSkillLevel(), new ArrayList<>()));
                    dto.setTmSkillToPrereqSkillList(preReqMap.getOrDefault(skillLevel.getSkillLevel(), new ArrayList<>()));
                    dto.setTmSkillToProcList(skillToProcMap.getOrDefault(skillLevel.getSkillLevel(), new ArrayList<>()));
                    resultantMigrationDTO.getSkillLevelList().add(dto);
                    newSkillLevels.remove(skillLevel.getSkillLevel());

                    exportTracker.logExportSuccess(recordType, skillLevel.getSkillLevel());
                }
                gInspSkillClassMigrationService.exportBatch(resultantMigrationDTO, exportTracker, skillClasses, businessUnitList);
                tmTrainingTypeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, trainingTypes, businessUnitList);

                for (String skillLevel : newSkillLevels) {
                    exportTracker.logNotFound(recordType, skillLevel);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newSkillLevels), ex);
                throw ex;
            }
        }
    }

    private Map<String, List<TmSkillToCourseTemplate>> getCourseTempMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                        List<String> skillLevels, List<String> businessUnitList) throws SQLException {

        List<TmSkillToCourseTemplate> preReqList = gInspSkillLevelDAO.getSkillLevelRelData(
                new ArrayList<>(skillLevels),
                businessUnitList,
                "skillLevel",
                TmSkillToCourseTemplate.class
        );
        tmCourseTemplatesMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                preReqList.stream().map(TmSkillToCourseTemplate::getCourseId).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(preReqList, TmSkillToCourseTemplate::getSkillLevel);
    }

    private Map<String, List<TmSkillToPrereqSkill>> getTmSkillPreReqMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                        List<String> skillLevels, List<String> businessUnitList) throws SQLException {

        List<TmSkillToPrereqSkill> preReqList = gInspSkillLevelDAO.getSkillLevelRelData(
                new ArrayList<>(skillLevels),
                businessUnitList,
                "skillLevel",
                TmSkillToPrereqSkill.class
        );
        exportBatch(
                resultantMigrationDTO,
                exportTracker,
                preReqList.stream().map(TmSkillToPrereqSkill::getPrereqSkill).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(preReqList, TmSkillToPrereqSkill::getSkillLevel);
    }

    private Map<String, List<TmSkillToProc>> getSkillToProcMap(List<String> skillLevels, List<String> businessUnitList) {
        List<TmSkillToProc> list = gInspSkillLevelDAO.getSkillLevelRelData(skillLevels, businessUnitList, "skillLevel", TmSkillToProc.class);
        return ListUtils.groupList(list, TmSkillToProc::getSkillLevel);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getSkillLevelList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GInspSkillLevel> existingSkillLevelMap = getExistingSkillLevelMap(resultantMigrationDTO.getSkillLevelList(), businessUnitList);
                gInspSkillClassMigrationService.importBatch(importTracker, resultantMigrationDTO);
                tmTrainingTypeMigrationService.importBatch(importTracker, resultantMigrationDTO);
                List<SkillLevelMigrationDTO> savedSkillLevels = new ArrayList<>();
                for (SkillLevelMigrationDTO skillLevel : resultantMigrationDTO.getSkillLevelList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingSkillLevelMap.get(skillLevel.getgInspSkillLevel().getSkillLevel()) != null, importTracker);
                    RecordAndStatus<SkillLevelMigrationDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getSkillLevelMap(), getKey(skillLevel), skillLevel);
                    if (!isNull(operationType)) {
                        try {
                            importSkillLevel(skillLevel, currentDate, operationType, importTracker, existingSkillLevelMap);
                            importTracker.logSaveSuccessful(recordType, getKey(skillLevel), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            savedSkillLevels.add(skillLevel);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, getKey(skillLevel), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, getKey(skillLevel));
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
                // Insert Relation data
                for (SkillLevelMigrationDTO skillLevel : savedSkillLevels) {
                    importTracker.logProcessing("Relations for skill level: " + skillLevel.getgInspSkillLevel().getSkillLevel(), null);
                    importCourseTemplateRel(skillLevel, importTracker, resultantMigrationDTO);
                    importPreReqSkillRel(skillLevel, importTracker);
                    importSkillToProcRel(skillLevel, importTracker);
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GInspSkillLevel> getExistingSkillLevelMap(List<SkillLevelMigrationDTO> skillLevelList, List<String> businessUnitList) {
        List<GInspSkillLevel> existingList = gInspSkillLevelDAO.getSkillLevelRelData(
                skillLevelList.stream().map(SkillLevelMigrationDTO::getgInspSkillLevel).map(GInspSkillLevel::getSkillLevel).collect(Collectors.toList()),
                businessUnitList,
                "skillLevel",
                GInspSkillLevel.class
        );
        Map<String, GInspSkillLevel> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GInspSkillLevel::getSkillLevel);
        }
        return existingMap;
    }

    public <T> void deleteSkillLevelRelData(String businessUnit, String skillLevel, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            gInspSkillLevelDAO.deleteSkillLevelRelData(businessUnit, skillLevel, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    private void importSkillLevel(SkillLevelMigrationDTO dto, Date currentDate, ImportTracker.OPERATION_TYPE operationType,
                                  ImportTracker importTracker, Map<String, GInspSkillLevel> existingSkillLevelMap) throws IOException {

        GInspSkillLevel skillLevel = dto.getgInspSkillLevel();
        String srcBusinessUnit = skillLevel.getBusinessUnit();

        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GInspSkillLevel previousRecord = existingSkillLevelMap.get(skillLevel.getSkillLevel());
            skillLevel.setGInspSkillLevelPk(previousRecord.getGInspSkillLevelPk());
            skillLevel.setBusinessUnit(previousRecord.getBusinessUnit());
            skillLevel.setRevision(previousRecord.getRevision() + 1);
            // Delete relational data
            deleteSkillLevelRelData(previousRecord.getBusinessUnit(), previousRecord.getSkillLevel(), "skillLevel", TmSkillToCourseTemplate.class, courseTemplateRelation,importTracker);
            deleteSkillLevelRelData(previousRecord.getBusinessUnit(), previousRecord.getSkillLevel(), "skillLevel", TmSkillToPrereqSkill.class, preReqSkillRelation,importTracker);
            deleteSkillLevelRelData(previousRecord.getBusinessUnit(), previousRecord.getSkillLevel(), "skillLevel", TmSkillToProc.class, skillToProcRelation,importTracker);
        } else {
            skillLevel.setGInspSkillLevelPk(0);
            skillLevel.setBusinessUnit(userInfo.getBusinessUnit());
            skillLevel.setRevision(1);
        }
        skillLevel.setDateModified(currentDate);
        skillLevel.setWhoModified(userInfo.getLoginId());
        skillLevel.setTrainingType(validateImportedRecord(importTracker.getRecordMapForImport().getTrainingTypeMap(), skillLevel.getTrainingType(), skillLevel.getTrainingType()));
        skillLevel.setSkillClass(validateImportedRecord(importTracker.getRecordMapForImport().getSkillClassMap(), skillLevel.getSkillClass(), skillLevel.getSkillClass()));
        skillLevel.setSkillLevelMtsn(memoService.saveMemoHtml("G", skillLevel.getBusinessUnit(), skillLevel.getCommentText(), skillLevel.getSkillLevelMtsn()));
        skillLevel.setSkillTrainMtsn(memoService.saveMemoHtml("G", skillLevel.getBusinessUnit(), skillLevel.getTrainingText(), skillLevel.getSkillTrainMtsn()));
        skillLevel.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, skillLevel.getAttachmentGrp(), "G", srcBusinessUnit, skillLevel.getBusinessUnit()));
        skillLevel.setAttachmentGrp2(attachmentMigrationService.importAttachmentGrp(importTracker, skillLevel.getAttachmentGrp2(), "G", srcBusinessUnit, skillLevel.getBusinessUnit()));
        gInspSkillLevelDAO.saveOrUpdate(skillLevel);
        GInspSkillLevelAudit hist = new GInspSkillLevelAudit();
        PropertyHelper.copyProperties(skillLevel, hist);
        gInspSkillLevelDAO.saveOrUpdate(hist);
    }

    private void importCourseTemplateRel(SkillLevelMigrationDTO dto, ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        tmCourseTemplatesMigrationService.importBatch(importTracker, resultantMigrationDTO);
        for (TmSkillToCourseTemplate rel : dto.getTmSkillToCourseTemplateList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getSkillLevelMap(), rel.getSkillLevel())
                        && importedRecordPassed(importTracker.getRecordMapForImport().getCourseTemplatesMap(), rel.getCourseId())) {
                    rel.setTmSkillToCourseTemplPk(0);
                    rel.setBusinessUnit(dto.getgInspSkillLevel().getBusinessUnit());
                    gInspSkillLevelDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(courseTemplateRelation, rel.getCourseId(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(courseTemplateRelation, rel.getCourseId(), "Course Template");
                }
            } catch (Exception ex) {
                importTracker.logException(courseTemplateRelation, rel.getCourseId(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
       }
    }

    private void importPreReqSkillRel(SkillLevelMigrationDTO dto, ImportTracker importTracker) {
        for (TmSkillToPrereqSkill rel : dto.getTmSkillToPrereqSkillList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getSkillLevelMap(), rel.getSkillLevel())
                        && importedRecordPassed(importTracker.getRecordMapForImport().getSkillLevelMap(), rel.getPrereqSkill())) {

                    rel.setTmSkillToPrereqSkillPk(0);
                    SkillLevelMigrationDTO skillLevel = importTracker.getRecordMapForImport().getSkillLevelMap().get(rel.getPrereqSkill()).getRecord();
                    rel.setOrigBusinessUnit(skillLevel.getgInspSkillLevel().getBusinessUnit());
                    rel.setBusinessUnit(dto.getgInspSkillLevel().getBusinessUnit());
                    gInspSkillLevelDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(preReqSkillRelation, rel.getPrereqSkill(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(preReqSkillRelation, rel.getPrereqSkill(), "Skill Level");
                }
            } catch (Exception ex) {
                importTracker.logException(preReqSkillRelation, rel.getPrereqSkill(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }

    private void importSkillToProcRel(SkillLevelMigrationDTO dto, ImportTracker importTracker) {
        for (TmSkillToProc rel : dto.getTmSkillToProcList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getSkillLevelMap(), rel.getSkillLevel())) {
                    rel.setTmSkillToProcPk(0);
                    rel.setBusinessUnit(dto.getgInspSkillLevel().getBusinessUnit());
                    gInspSkillLevelDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(skillToProcRelation, rel.getAppProcedure(), ImportTracker.OPERATION_TYPE.INSERT);
                }
            } catch (Exception ex) {
                importTracker.logException(skillToProcRelation, rel.getAppProcedure(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}
