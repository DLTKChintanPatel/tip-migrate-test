// LINT_TAG C09C18C4DA364720383E7E8762B6F06A04A68B0DA259FC01637207301813354F
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.CaTypeFactoryCodeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeStdLnRel;
import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.CaTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "CaTypeMigrationService")
public class CaTypeMigrationService extends BaseMigrationService {
    final String recordType = "CA Type";
    final String ImportExportKeyForList = "caTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "caIdentification",
            "caCauseCorrectiveAction",
            "caDiscrepancy",
            "caFollowUp",
            "caClosure");


    @Autowired
    CaTypeDAO caTypeDAO;

    @Autowired
    GProcessCodeMigrationService gProcessCodeMigrationService;

    @Autowired
    GStandardTextMigrationService gStandardTextMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    GCategoryMigrationService gCategoryMigrationService;

    @Autowired
    GCauseCodeMigrationService gCauseCodeMigrationService;

    @Autowired
    GCaCodeMigrationService gCaCodeMigrationService;

    @Autowired
    GDefectLocationMigrationService gDefectLocationMigrationService;

    @Autowired
    GFactoryCodeMigrationService gFactoryCodeMigrationService;

    @Autowired
    CaTaskPlanTemplateMigrationService caTaskPlanTemplateMigrationService;
    
    @Autowired
    CaProcessReportMigrationService caProcessReportMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    DateUtils dateUtils;


    public static String getKey(CaTypeMigrationDTO caType) {
        return caType.getCaType().getType();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> caTypes, List<String> businessUnitList) throws SQLException {
        Set<String> newCaTypes = caTypes.stream().filter(type -> !exportTracker.getCaTypeSet().contains(type)).collect(Collectors.toSet());
        if (!newCaTypes.isEmpty()) {
            try {
                List<String> newCaTypeList = new ArrayList<>(newCaTypes);
                exportTracker.getCaTypeSet().addAll(newCaTypes);

                List<CaType> caTypeList = caTypeDAO.getCaTypeListByTypes(newCaTypeList, businessUnitList);
                mapProcessCodesAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
                mapStandardTextsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
                mapNotifcationsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);

                Map<String, List<CaApprovals>> caApprovalRelations = getCaApprovalsRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeCategoryCdRel>> caCategoryRelations = getCategoryCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeCcCdRel>> caCauseCodeRelations = getCauseCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeCaCdRel>> caCorrectiveActionRelations = getCorrectiveActionRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeDefectLocationRel>> caDefectLocationRelations = getDefectLocationRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeFactoryCodeRel>> caFactoryCodeRelations = getFactoryCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeProcessCdRel>> caProcessCodeRelations = getProcessCodeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeStdLnRel>> caStandardTextRelations = getStandardTextRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeTaskPlanTemplate>> caTaskPlanTempRelations = getTaskPlanTempRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);
                Map<String, List<CaTypeRptTypeRel>> caReportTypeRelations = getReportTypeRelMap(resultantMigrationDTO, exportTracker, newCaTypeList, businessUnitList);

                for (CaType caType : caTypeList) {
                    CaTypeMigrationDTO caTypeMigrationDTO = new CaTypeMigrationDTO();
                    caTypeMigrationDTO.setCaType(caType);
                    caTypeMigrationDTO.setCaTypeApprovalsList(caApprovalRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeCategoryCodeList(caCategoryRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeCauseCodeList(caCauseCodeRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeCorrectCodeList(caCorrectiveActionRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeDefectLocationList(caDefectLocationRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeFactoryCodeList(caFactoryCodeRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeProcessCodeList(caProcessCodeRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeStandardTextList(caStandardTextRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeTaskPlanTemplateList(caTaskPlanTempRelations.get(caType.getType()));
                    caTypeMigrationDTO.setCaTypeReportList(caReportTypeRelations.get(caType.getType()));
                    customElementMigrationService.populateUiLayoutInMigrationDTO(
                            resultantMigrationDTO,
                            exportTracker,
                            caTypeMigrationDTO,
                            caType.getType(),
                            caType.getCaTypePk(),
                            caType.getTypeRev(),
                            caType.getTypeRev(),
                            "CA",
                            screensForUILayout,
                            caType.getBusinessUnit(),
                            businessUnitList);

                    caTypeMigrationDTO.setCaTypeCommentText(memoService.getMemoTextHtml(caType.getCommentsMtsn(), "CA", "A", caType.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, caType.getAttachmentGrp(), "CA", caType.getBusinessUnit());
                    resultantMigrationDTO.getCaTypeList().add(caTypeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, caType.getType());
                    newCaTypes.remove(caType.getType());
                }
                for (String type : newCaTypes) {
                    exportTracker.logExportFailure(recordType, type, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newCaTypes), ex);
                throw ex;
            }
        }
    }

    private void mapProcessCodesAndExport(ResultantMigrationDTO resultantMigrationDTO,
                                             ExportTracker exportTracker, List<CaType> caTypeList, List<String> businessUnitList) {
        Set<String> processCodes = caTypeList.stream().map(CaType::getForceProcessDis).collect(Collectors.toSet());
        gProcessCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", processCodes, businessUnitList);
    }

    private void mapStandardTextsAndExport(ResultantMigrationDTO resultantMigrationDTO,
                                           ExportTracker exportTracker, List<CaType> caTypeList, List<String> businessUnitList) {
        Set<String> standardTexts = new HashSet<>();
        for (CaType caType : caTypeList) {
            standardTexts.add(caType.getCaTypeExt().getDiscrepancyDesc());
            standardTexts.add(caType.getCaTypeExt().getFollowUpDesc());
        }
        gStandardTextMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", standardTexts, businessUnitList);
    }

    private void mapNotifcationsAndExport(ResultantMigrationDTO resultantMigrationDTO,
                                          ExportTracker exportTracker, List<CaType> caTypeList, List<String> businessUnitList) {
        Set<String> notificationTemplates = new HashSet<>();
        for (CaType caType : caTypeList) {
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltWarnUser());
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltAssigned());
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltReassigned());
            notificationTemplates.add(caType.getCaTypeExt().getNotiTempltEscalation());
        }
        notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "CA", businessUnitList);
    }

    private Map<String, List<CaApprovals>> getCaApprovalsRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaApprovals> relations = caTypeDAO.getCaApprovalsList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            List<String> approvalGrps = relations.stream().map(CaApprovals::getGroupId).collect(Collectors.toList());
            approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, approvalGrps, businessUnitList);
        }
        return ListUtils.groupList(relations, CaApprovals::getCaType);
    }

    private Map<String, List<CaTypeCategoryCdRel>> getCategoryCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeCategoryCdRel> relations = caTypeDAO.getCaTypeCategoryCdRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> categoryCodes = relations.stream().map(CaTypeCategoryCdRel::getCaCategory).collect(Collectors.toSet());
            gCategoryMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", categoryCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeCategoryCdRel::getCaType);
    }

    private Map<String, List<CaTypeCcCdRel>> getCauseCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                         ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeCcCdRel> relations = caTypeDAO.getCaCauseCodeRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> causeCodes = relations.stream().map(CaTypeCcCdRel::getCauseCode).collect(Collectors.toSet());
            gCauseCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", causeCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeCcCdRel::getCaType);
    }

    private Map<String, List<CaTypeCaCdRel>> getCorrectiveActionRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeCaCdRel> relations = caTypeDAO.getCaCorrectCodesRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> correctCodes = relations.stream().map(CaTypeCaCdRel::getCorrectCode).collect(Collectors.toSet());
            gCaCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", correctCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeCaCdRel::getCaType);
    }

    private Map<String, List<CaTypeDefectLocationRel>> getDefectLocationRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                       ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeDefectLocationRel> relations = caTypeDAO.getCaDefectLocationRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> defectLocations = relations.stream().map(CaTypeDefectLocationRel::getDefectLocation).collect(Collectors.toSet());
            gDefectLocationMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", defectLocations, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeDefectLocationRel::getCaType);
    }

    private Map<String, List<CaTypeFactoryCodeRel>> getFactoryCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                               ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeFactoryCodeRel> relations = caTypeDAO.getCaFactoryCodeRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> factoryCodes = relations.stream().map(CaTypeFactoryCodeRel::getFactoryCode).collect(Collectors.toSet());
            gFactoryCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", factoryCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeFactoryCodeRel::getCaType);
    }

    private Map<String, List<CaTypeProcessCdRel>> getProcessCodeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                         ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeProcessCdRel> relations = caTypeDAO.getCaTypeProcessCodeRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> processCodes = relations.stream().map(CaTypeProcessCdRel::getProcessCode).collect(Collectors.toSet());
            gProcessCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", processCodes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeProcessCdRel::getCaType);
    }

    private Map<String, List<CaTypeStdLnRel>> getStandardTextRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                       ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeStdLnRel> relations = caTypeDAO.getCaTypeStandardTextRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> standardTexts = relations.stream().map(CaTypeStdLnRel::getMessagenum).collect(Collectors.toSet());
            gStandardTextMigrationService.exportBatch(resultantMigrationDTO, exportTracker, "CA", standardTexts, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeStdLnRel::getCaType);
    }

    private Map<String, List<CaTypeTaskPlanTemplate>> getTaskPlanTempRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                    ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeTaskPlanTemplate> relations = caTypeDAO.getCaTypeTaskPlanTempRelList(caTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> templateNames = relations.stream().map(CaTypeTaskPlanTemplate::getTemplateName).collect(Collectors.toSet());
            caTaskPlanTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeTaskPlanTemplate::getCaType);
    }

    private Map<String, List<CaTypeRptTypeRel>> getReportTypeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                            ExportTracker exportTracker, List<String> caTypes, List<String> businessUnitList) {
        List<CaTypeRptTypeRel> relations = caTypeDAO.getCaReportTypeList(businessUnitList, caTypes);
        if (!relations.isEmpty()) {
            Set<String> reportTypes = relations.stream().map(CaTypeRptTypeRel::getCaRptType).collect(Collectors.toSet());
            caProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, reportTypes, businessUnitList);
        }
        return ListUtils.groupList(relations, CaTypeRptTypeRel::getCaType);
    }
}
