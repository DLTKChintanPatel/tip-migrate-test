// LINT_TAG 8B43E73C235324A445B0A13C657521733ECDE2BC53CB616F8D7786C52510AC76
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.SrCategoryMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "SrCategoryMigrationService")
public class SrCategoryMigrationService extends BaseMigrationService {
    final String recordType = "SR Category";
    final String ImportExportKeyForList = "srCategoryList";
    final String SrDelScaleLabel = "SR Category to SrDelScale Relation";
    final String SrPoScaleLabel = "SR Category to SrPoScale Relation";
    final String SrNcScaleLabel = "SR Category to SrNcScale Relation";
    final String SrQicWeightsLabel = "SR Category to SrQicWeights Relation";
    final List<String> screensForUILayout = Arrays.asList(
            "smGeneral",
            "smAddress",
            "smCurrentRating",
            "smReportSetup",
            "smSurveyResults");

    @Autowired
    SrSetupDAO srSetupDAO;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    SrQicCodeMigrationService srQicCodeMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    GDispCodesMigrationService dispCodesMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;

    public static String getKey(SrCategoryMigrationDTO dto) {
        return dto.getSrSetup().getSrCategory();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> srCategory,
                            List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, srCategory, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> srCategory, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        Set<String> newSrCategories = srCategory.stream().filter(x -> !exportTracker.getSrCategorySet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newSrCategories.isEmpty()) {
            try {
                List<String> newSrCategoryList = new ArrayList<>(newSrCategories);
                List<SrSetup> srSetupList = srSetupDAO.getSrSetupRelData(newSrCategoryList, businessUnitList, SrSetup.class, null);
                exportTracker.getSrCategorySet().addAll(newSrCategories);

                Map<String, List<SrDelScale>> srDelScaleRel = ListUtils.groupList(srSetupDAO.getSrSetupRelData(newSrCategoryList, businessUnitList, SrDelScale.class, null), isReadableSetup ? SrBaseScale::getParentRecordBusinessUnitKey : SrDelScale::getSrCategory);
                Map<String, List<SrPoScale>> srPoScaleRel = ListUtils.groupList(srSetupDAO.getSrSetupRelData(newSrCategoryList, businessUnitList, SrPoScale.class, "srPoScaleId"), isReadableSetup ? SrPoScale::getParentRecordBusinessUnitKey : SrPoScale::getSrCategory);
                Map<String, List<SrNcScale>> srNcScaleRel = getSrNcScaleRel(resultantMigrationDTO, exportTracker, newSrCategoryList, businessUnitList, isReadableSetup);
                Map<String, List<SrQicWeights>> srQicWeightsRel = getSrQicWeightsRelMap(resultantMigrationDTO, exportTracker, newSrCategoryList, businessUnitList, isReadableSetup);

                for (SrSetup srSetup : srSetupList) {
                    SrCategoryMigrationDTO dto = new SrCategoryMigrationDTO();
                    dto.setSrSetup(srSetup);

                    String mapKey = isReadableSetup ? srSetup.getRecordBusinessUnitKey() : srSetup.getSrCategory();
                    dto.setSrDelScaleList(srDelScaleRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setSrPoScaleList(srPoScaleRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setSrNcScaleList(srNcScaleRel.getOrDefault(mapKey, new ArrayList<>()));
                    dto.setSrQicWeightsList(srQicWeightsRel.getOrDefault(mapKey, new ArrayList<>()));

                    if(!isReadableSetup) {
                        customElementMigrationService.populateUiLayoutInMigrationDTO(
                                resultantMigrationDTO,
                                exportTracker,
                                dto,
                                srSetup.getSrCategory(),
                                srSetup.getSrSetupPk(),
                                srSetup.getSrCategoryRev(),
                                srSetup.getSrCategoryRev(),
                                "SR",
                                screensForUILayout,
                                srSetup.getBusinessUnit(),
                                businessUnitList
                        );
                    }

                    dto.setCommentsMtsnText(memoService.getMemoTextHtml(srSetup.getCommentsMtsn(), "SR", "A", srSetup.getBusinessUnit()));
                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, srSetup.getAttachmentGrp(), "SR", srSetup.getBusinessUnit());
                    }
                    resultantMigrationDTO.getSrCategoryList().add(dto);
                    exportTracker.logExportSuccess(recordType, getKey(dto));
                    newSrCategories.remove(getKey(dto));
                }
                for (String category : newSrCategories) {
                    exportTracker.logNotFound(recordType, category);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newSrCategories, ex);
                throw ex;
            }
        }
    }

    private Map<String, List<SrNcScale>> getSrNcScaleRel(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                         List<String> srCategoryList, List<String> businessUnitList, boolean isReadableSetup) {
        List<SrNcScale> list = srSetupDAO.getSrSetupRelData(srCategoryList, businessUnitList, SrNcScale.class, null);
        dispCodesMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(SrNcScale::getNcDisposition).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? SrNcScale::getRecordBusinessUnitKey : SrNcScale::getSrCategory);
    }

    private Map<String, List<SrQicWeights>> getSrQicWeightsRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                  List<String> srCategoryList, List<String> businessUnitList, boolean isReadableSetup) {
        List<SrQicWeights> list = srSetupDAO.getSrSetupRelData(srCategoryList, businessUnitList, SrQicWeights.class, "srQicWeightsId");
        srQicCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(SrQicWeights::getQicCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, isReadableSetup ? SrQicWeights::getRecordBusinessUnitKey : SrQicWeights::getSrCategory);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getSrCategoryList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<SrCategoryMigrationDTO> srSetupList = resultantMigrationDTO.getSrCategoryList();
                List<String> srCategories = srSetupList.stream().map(SrCategoryMigrationDTO::getSrSetup).map(SrSetup::getSrCategory).collect(Collectors.toList());
                Map<String, RecordIdentityInfo> pkMap = srSetupDAO.getSrSetupIdentityInfo(srCategories, importTracker.getConfiguration().getBusinessUnitList());
                Map<String, RecordIdentityInfo> typeRevMap = srSetupDAO.getSrSetupHistIdentityInfo(srCategories, importTracker.getConfiguration().getBusinessUnitList());
                importChildEntityRecords(importTracker, resultantMigrationDTO);

                for (SrCategoryMigrationDTO srCategoryMigrationDTO : srSetupList) {
                    importSingleSrCategory(importTracker, resultantMigrationDTO, srCategoryMigrationDTO, currentDate, pkMap, typeRevMap);
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            srQicCodeMigrationService.importBatch(importTracker, resultantMigrationDTO);
            dispCodesMigrationService.importBatch(importTracker, resultantMigrationDTO);
        } catch (Exception ex) {
            importTracker.logDependencyException(recordType, ex);
        }
    }

    private void importSingleSrCategory(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, SrCategoryMigrationDTO srCategoryMigrationDTO,
                                        Date currentDate, Map<String, RecordIdentityInfo> pkMap, Map<String, RecordIdentityInfo> typeRevMap) {
        RecordAndStatus<SrCategoryMigrationDTO> recordAndStatus = getRecordAndStatus(
                importTracker.getRecordMapForImport().getSrCategoryMap(),
                getKey(srCategoryMigrationDTO),
                srCategoryMigrationDTO);

        RecordIdentityInfo pkInfo = pkMap.getOrDefault(getKey(srCategoryMigrationDTO), null);
        RecordIdentityInfo revInfo = typeRevMap.getOrDefault(getKey(srCategoryMigrationDTO), null);
        ImportTracker.OPERATION_TYPE operationType = getOperationType(pkInfo != null, importTracker);

        if (!isNull(operationType)) {
            try {
                importSrSetupRecord(importTracker, srCategoryMigrationDTO, currentDate, operationType, pkInfo, revInfo);
                importSrSetupRelData(importTracker, srCategoryMigrationDTO);
                importTracker.logProcessing(recordType + " " + ImportTracker.UI_CONFIGURATION_AND_DATA_SEGMENT, srCategoryMigrationDTO.getSrSetup().getSrCategory());
                customElementMigrationService.saveCustomElementRelRecordsAndUILayout(
                        resultantMigrationDTO,
                        srCategoryMigrationDTO.getSrSetup().getSrCategory(),
                        srCategoryMigrationDTO.getSrSetup().getSrSetupPk(),
                        srCategoryMigrationDTO.getSrSetup().getSrCategoryRev(),
                        srCategoryMigrationDTO.getSrSetup().getSrCategoryRev(),
                        srCategoryMigrationDTO.getSrSetup().getBusinessUnit(),
                        srCategoryMigrationDTO.getSrSetup().getRevisionDate(),
                        srCategoryMigrationDTO.getgUiCustomRecords(),
                        srCategoryMigrationDTO.getgUiRecordsToElementsList(),
                        srCategoryMigrationDTO.getgUiLayoutList(),
                        importTracker
                );
                importTracker.logSaveSuccessful(recordType, getKey(srCategoryMigrationDTO), operationType);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
            } catch (Exception ex) {
                importTracker.logException(recordType, getKey(srCategoryMigrationDTO), ex);
                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
            }
        } else {
            importTracker.logDuplicate(recordType, getKey(srCategoryMigrationDTO));
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importSrSetupRecord(ImportTracker importTracker, SrCategoryMigrationDTO srCategoryMigrationDTO, Date currentDate,
                                     ImportTracker.OPERATION_TYPE operationType, RecordIdentityInfo pkInfo, RecordIdentityInfo revInfo) throws IOException {
        SrSetup srSetup = srCategoryMigrationDTO.getSrSetup();
        importTracker.logProcessing(recordType, srSetup.getSrCategory());
        String srcBusinessUnit = srSetup.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            srSetup.setSrSetupPk(pkInfo.getPk());
            srSetup.setBusinessUnit(pkInfo.getBusinessUnit());
        } else {
            srSetup.setSrSetupPk(0);
            srSetup.setBusinessUnit(userInfo.getBusinessUnit());
        }
        srSetup.setRevisionDate(currentDate);
        srSetup.setRevisedBy(userInfo.getLoginId());
        srSetup.setSrCategoryRev(isNull(revInfo) ? 1 : revInfo.getRevision() + 1);

        srSetup.setRatingAlertUser(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), srSetup.getRatingAlertUser(), importTracker));
        srSetup.setDefaultInternalContact1(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), srSetup.getDefaultInternalContact1(), importTracker));
        srSetup.setDefaultInternalContact2(validateApprovalGroupOrLoginId(importTracker.getRecordMapForImport().getApprovalGroupsMap(), srSetup.getDefaultInternalContact2(), importTracker));

        srSetup.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(importTracker, srSetup.getAttachmentGrp(), "SR", srcBusinessUnit, srSetup.getBusinessUnit()));
        srSetup.setCommentsMtsn(memoService.saveMemoHtml("SR", srSetup.getBusinessUnit(), srCategoryMigrationDTO.getCommentsMtsnText(), 0L));

        srSetupDAO.saveOrUpdate(srSetup);
        SrSetupHist hist = new SrSetupHist();
        PropertyHelper.copyProperties(srSetup, hist);
        srSetupDAO.saveOrUpdate(hist);
    }

    private <T> void deleteSrSetupRelations(List<String> businessUnitList, String srCategory, String typeField, Class<T> className, String label, ImportTracker tracker) {
        try {
            srSetupDAO.deleteSrSetupRelations(businessUnitList, srCategory, typeField, className);
            tracker.logSaveSuccessful(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, true);
        } catch (Exception ex) {
            tracker.logException(makeExistingRelationLabel(label), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
        }
    }

    public void importSrSetupRelData(ImportTracker importTracker, SrCategoryMigrationDTO srCategoryMigrationDTO) {
        SrSetup srSetup = srCategoryMigrationDTO.getSrSetup();
        deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrDelScale.class, SrDelScaleLabel, importTracker);
        deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrPoScale.class, SrPoScaleLabel, importTracker);
        deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrNcScale.class, SrNcScaleLabel, importTracker);
        deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrQicWeights.class, SrQicWeightsLabel, importTracker);

        for (SrDelScale rel : srCategoryMigrationDTO.getSrDelScaleList()) {
            String details = "Scale Factor: " + rel.getScaleFactor() + ", Days Early Late: " + rel.getDaysEarlyLate();
            try {
                rel.setSrDelScalePk(0);
                rel.setBusinessUnit(srSetup.getBusinessUnit());
                srSetupDAO.saveOrUpdate(rel);
                importTracker.logSaveSuccessful(SrDelScaleLabel, details, ImportTracker.OPERATION_TYPE.INSERT);
            } catch (Exception ex) {
                importTracker.logException(SrDelScaleLabel, details, ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
        for (SrPoScale rel : srCategoryMigrationDTO.getSrPoScaleList()) {
            String details = "Scale Factor: " + rel.getScaleFactor() + ", Days Early Late: " + rel.getDaysEarlyLate();
            try {
                rel.setBusinessUnit(srSetup.getBusinessUnit());
                srSetupDAO.saveOrUpdate(rel);
                importTracker.logSaveSuccessful(SrPoScaleLabel, details, ImportTracker.OPERATION_TYPE.INSERT);
            } catch (Exception ex) {
                importTracker.logException(SrPoScaleLabel, details, ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
        for (SrNcScale rel : srCategoryMigrationDTO.getSrNcScaleList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getDispCodesMap(), rel.getNcDisposition())) {
                    rel.setSrNcScalePk(0);
                    rel.setBusinessUnit(srSetup.getBusinessUnit());
                    srSetupDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(SrNcScaleLabel, rel.getNcDisposition(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(SrNcScaleLabel, rel.getNcDisposition(), "NC Disposition Code");
                }
            } catch (Exception ex) {
                importTracker.logException(SrNcScaleLabel, rel.getNcDisposition(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
        for (SrQicWeights rel : srCategoryMigrationDTO.getSrQicWeightsList()) {
            try {
                if (importedRecordPassed(importTracker.getRecordMapForImport().getSrQicCodesMap(), rel.getQicCode())) {
                    rel.setBusinessUnit(srSetup.getBusinessUnit());
                    srSetupDAO.saveOrUpdate(rel);
                    importTracker.logSaveSuccessful(SrQicWeightsLabel, rel.getQicCode(), ImportTracker.OPERATION_TYPE.INSERT);
                } else {
                    importTracker.logSkipRecord(SrQicWeightsLabel, rel.getQicCode(), "QIC Code");
                }
            } catch (Exception ex) {
                importTracker.logException(SrQicWeightsLabel, rel.getQicCode(), ImportTracker.OPERATION_TYPE.INSERT, ex);
            }
        }
    }
}
