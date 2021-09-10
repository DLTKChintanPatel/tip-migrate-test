// LINT_TAG 1864B94AFE4AB5A5C4437111CCC07675749C5CBE6007C605EF538D0F2F8A1E7A
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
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

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> srCategory, List<String> businessUnitList) throws SQLException {
        Set<String> newSrCategories = srCategory.stream().filter(x -> !exportTracker.getSrCategorySet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newSrCategories.isEmpty()) {
            try {
                List<String> newSrCategoryList = new ArrayList<>(newSrCategories);
                List<SrSetup> srSetupList = srSetupDAO.getSrSetupRelData(newSrCategoryList, businessUnitList, SrSetup.class);
                exportTracker.getSrCategorySet().addAll(newSrCategories);

                Map<String, List<SrDelScale>> srDelScaleRel = ListUtils.groupList(srSetupDAO.getSrSetupRelData(newSrCategoryList, businessUnitList, SrDelScale.class), SrDelScale::getSrCategory);
                Map<String, List<SrPoScale>> srPoScaleRel = ListUtils.groupList(srSetupDAO.getSrSetupRelData(newSrCategoryList, businessUnitList, SrPoScale.class), SrPoScale::getSrCategory);
                Map<String, List<SrNcScale>> srNcScaleRel = getSrNcScaleRel(resultantMigrationDTO, exportTracker, newSrCategoryList, businessUnitList);
                Map<String, List<SrQicWeights>> srQicWeightsRel = getSrQicWeightsRelMap(resultantMigrationDTO, exportTracker, newSrCategoryList, businessUnitList);

                for (SrSetup srSetup : srSetupList) {
                    SrCategoryMigrationDTO dto = new SrCategoryMigrationDTO();
                    dto.setSrSetup(srSetup);
                    dto.setSrDelScaleList(srDelScaleRel.getOrDefault(srSetup.getSrCategory(), new ArrayList<>()));
                    dto.setSrPoScaleList(srPoScaleRel.getOrDefault(srSetup.getSrCategory(), new ArrayList<>()));
                    dto.setSrNcScaleList(srNcScaleRel.getOrDefault(srSetup.getSrCategory(), new ArrayList<>()));
                    dto.setSrQicWeightsList(srQicWeightsRel.getOrDefault(srSetup.getSrCategory(), new ArrayList<>()));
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
                    dto.setCommentsMtsnText(memoService.getMemoTextHtml(srSetup.getCommentsMtsn(), "SR", "A", srSetup.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, srSetup.getAttachmentGrp(), "SR", srSetup.getBusinessUnit());
                    resultantMigrationDTO.getSrCategoryList().add(dto);
                    exportTracker.logExportSuccess(recordType, getKey(dto));
                    newSrCategories.remove(getKey(dto));
                }
                for (String category : newSrCategories) {
                    exportTracker.logExportFailure(recordType, category, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newSrCategories), ex);
                throw ex;
            }
        }
    }

    private Map<String, List<SrNcScale>> getSrNcScaleRel(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                  List<String> srCategoryList, List<String> businessUnitList) {
        List<SrNcScale> list = srSetupDAO.getSrSetupRelData(srCategoryList, businessUnitList, SrNcScale.class);
        dispCodesMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(SrNcScale::getNcDisposition).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, SrNcScale::getSrCategory);
    }

    private Map<String, List<SrQicWeights>> getSrQicWeightsRelMap(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                                                  List<String> srCategoryList, List<String> businessUnitList) {
        List<SrQicWeights> list = srSetupDAO.getSrSetupRelData(srCategoryList, businessUnitList, SrQicWeights.class);
        srQicCodeMigrationService.exportBatch(
                resultantMigrationDTO,
                exportTracker,
                list.stream().map(SrQicWeights::getQicCode).collect(Collectors.toSet()),
                businessUnitList
        );
        return ListUtils.groupList(list, SrQicWeights::getSrCategory);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getSrCategoryList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Date currentDate = dateUtils.getCurrentUTCDate();
            List<SrCategoryMigrationDTO> srSetupList = resultantMigrationDTO.getSrCategoryList();
            List<String> srCategories = srSetupList.stream().map(SrCategoryMigrationDTO::getSrSetup).map(SrSetup::getSrCategory).collect(Collectors.toList());
            Map<String, RecordIdentityInfo> pkMap = srSetupDAO.getSrSetupIdentityInfo(srCategories, importTracker.getConfiguration().getBusinessUnitList());
            Map<String, RecordIdentityInfo> typeRevMap = srSetupDAO.getSrSetupHistIdentityInfo(srCategories, importTracker.getConfiguration().getBusinessUnitList());
            importChildEntityRecords(importTracker, resultantMigrationDTO);

            try {
                for (SrCategoryMigrationDTO srCategoryMigrationDTO : srSetupList) {
                    importSingleSrCategory(importTracker, resultantMigrationDTO, srCategoryMigrationDTO, currentDate, pkMap, typeRevMap);
                }
            } catch (Exception ex) {
                importTracker.getMigrationLoggerService().exception("Error occurred while processing SR Categories", ex);
            }
        }
    }

    private void importChildEntityRecords(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        try {
            srQicCodeMigrationService.importBatch(importTracker, resultantMigrationDTO);
            dispCodesMigrationService.importBatch(importTracker, resultantMigrationDTO);
        } catch (Exception ex) {
            ex.printStackTrace();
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
                ex.printStackTrace();
            }
        } else {
            importTracker.logDuplicate(recordType, getKey(srCategoryMigrationDTO));
            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        }
    }

    private void importSrSetupRecord(ImportTracker importTracker, SrCategoryMigrationDTO srCategoryMigrationDTO, Date currentDate,
                                     ImportTracker.OPERATION_TYPE operationType, RecordIdentityInfo pkInfo, RecordIdentityInfo revInfo) throws IOException {
        SrSetup srSetup = srCategoryMigrationDTO.getSrSetup();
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

    public void importSrSetupRelData(ImportTracker importTracker, SrCategoryMigrationDTO srCategoryMigrationDTO) {
        SrSetup srSetup = srCategoryMigrationDTO.getSrSetup();
        srSetupDAO.deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrDelScale.class);
        srSetupDAO.deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrPoScale.class);
        srSetupDAO.deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrNcScale.class);
        srSetupDAO.deleteSrSetupRelations(importTracker.getConfiguration().getBusinessUnitList(), srSetup.getSrCategory(), "srCategory", SrQicWeights.class);

        for (SrDelScale rel : srCategoryMigrationDTO.getSrDelScaleList()) {
            rel.setSrDelScalePk(0);
            rel.setBusinessUnit(srSetup.getBusinessUnit());
            srSetupDAO.saveOrUpdate(rel);
        }
        for (SrPoScale rel : srCategoryMigrationDTO.getSrPoScaleList()) {
            rel.setBusinessUnit(srSetup.getBusinessUnit());
            srSetupDAO.saveOrUpdate(rel);
        }
        for (SrNcScale rel : srCategoryMigrationDTO.getSrNcScaleList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getDispCodesMap(), rel.getNcDisposition())) {
                rel.setSrNcScalePk(0);
                rel.setBusinessUnit(srSetup.getBusinessUnit());
                srSetupDAO.saveOrUpdate(rel);
            }
        }
        for (SrQicWeights rel : srCategoryMigrationDTO.getSrQicWeightsList()) {
            if (importedRecordPassed(importTracker.getRecordMapForImport().getSrQicCodesMap(), rel.getQicCode())) {
                rel.setBusinessUnit(srSetup.getBusinessUnit());
                srSetupDAO.saveOrUpdate(rel);
            }
        }
    }
}
