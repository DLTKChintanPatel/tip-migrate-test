// LINT_TAG DB3574398A944673FEDC0F3EB7CC1A5D6C80714BE54EA228C3949E91D445DEC8
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CustomElementsRelDTO;
import com.tiptech.tipqaservices.dto.migration.ApqTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UtilService;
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

import static java.util.Objects.isNull;

@Service(value = "ApqTypeMigrationService")
public class ApqTypeMigrationService extends BaseMigrationService {
    final String recordType = "APQ Type";
    final String ImportExportKeyForList = "apqTypeList";
    final List<String> screensForUILayout = Arrays.asList(
            "apqIdentification",
            "apqProcessing",
            "apqClosure");

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    GTaskPlanTemplateMigrationService gTaskPlanTemplateMigrationService;

    @Autowired
    ApqProcessReportMigrationService apqProcessReportMigrationService;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    CustomDataCaptureService customDataCaptureService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    ApqTypeDAO apqTypeDAO;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> apqTypes, List<String> businessUnitList) {
        Set<String> newApqTypes = apqTypes.stream().filter(apqType -> !exportTracker.getApqTypeSet().contains(apqType)).collect(Collectors.toSet());
        if (!newApqTypes.isEmpty()) {
            try {
                List<String> newApqTypeList = new ArrayList<>(newApqTypes);
                exportTracker.getApqTypeSet().addAll(newApqTypes);
                Set<String> notificationTemplates = new HashSet<>();

                List<ApqType> apqTypeList = apqTypeDAO.getApqTypeList(newApqTypeList, businessUnitList);
                Map<String, List<ApqTypeRptTypeRel>> apqReportTypeRelation = getApqReportRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList);
                Map<String, List<ApqTaskPlanTmplt>> apqTaskPlanRelation = getApqTaskPlanRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList);
                Map<String, List<ApqApprovals>> apqApprovalsRelation = getApqApprovalsRelMap(resultantMigrationDTO, exportTracker, newApqTypeList, businessUnitList);

                for (ApqType apqType : apqTypeList) {
                    ApqTypeMigrationDTO apqTypeMigrationDTO = new ApqTypeMigrationDTO();
                    apqTypeMigrationDTO.setApqType(apqType);
                    apqTypeMigrationDTO.setApqTypeCommentText(memoService.getMemoTextHtml(apqType.getCommentsMtsn(), "APQ", "A", apqType.getBusinessUnit()));

                    // Attachments
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, apqType.getAttachmentGrp(), "APQ", apqType.getBusinessUnit());
                    // Notification templates
                    addNotificationTemplatesForType(apqType, notificationTemplates);
                    // Data Segements & UI Layouts
                    addDataSegmentsAndUILayout(resultantMigrationDTO, exportTracker, apqTypeMigrationDTO, apqType, businessUnitList);
                    // Approval Group Rels
                    apqTypeMigrationDTO.setApqApprovals(apqApprovalsRelation.get(apqType.getType()));
                    // Task Plan Template Rels
                    apqTypeMigrationDTO.setApqTaskPlanTmpltList(apqTaskPlanRelation.get(apqType.getType()));
                    // Process Report Rels
                    apqTypeMigrationDTO.setApqTypeRptTypeRelList(apqReportTypeRelation.get(apqType.getType()));

                    resultantMigrationDTO.getApqTypeList().add(apqTypeMigrationDTO);
                }
                notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "APQ", businessUnitList);

            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newApqTypes), ex);
            }
        }
    }

    private Map<String, List<ApqTypeRptTypeRel>> getApqReportRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                    ExportTracker exportTracker,
                                                                    List<String> apqTypes,
                                                                    List<String> businessUnitList) {

        List<ApqTypeRptTypeRel> relations = apqTypeDAO.getApqTypeReportTypeRelList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> apqRptTypes = relations.stream().map(ApqTypeRptTypeRel::getApqRptType).collect(Collectors.toSet());
            apqProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, apqRptTypes, businessUnitList);
        }
        return ListUtils.groupList(relations, ApqTypeRptTypeRel::getApqType);
    }

    private Map<String, List<ApqTaskPlanTmplt>> getApqTaskPlanRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                     ExportTracker exportTracker,
                                                                     List<String> apqTypes,
                                                                     List<String> businessUnitList) {

        List<ApqTaskPlanTmplt> relations = apqTypeDAO.getApqTaskPlanTmpltList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            Set<String> templateNames = relations.stream().map(ApqTaskPlanTmplt::getTemplateName).collect(Collectors.toSet());
            gTaskPlanTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, "APQ", businessUnitList);
        }
        return ListUtils.groupList(relations, ApqTaskPlanTmplt::getApqType);
    }

    private Map<String, List<ApqApprovals>> getApqApprovalsRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                 ExportTracker exportTracker,
                                                                 List<String> apqTypes,
                                                                 List<String> businessUnitList) {

        List<ApqApprovals> relations = apqTypeDAO.getApqApprovalsList(apqTypes, businessUnitList);
        if (!relations.isEmpty()) {
            List<String> approvalGrps = relations.stream().map(ApqApprovals::getGroupId).collect(Collectors.toList());
            approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, approvalGrps, businessUnitList);
        }
        return ListUtils.groupList(relations, ApqApprovals::getApqType);
    }

    private void addDataSegmentsAndUILayout(ResultantMigrationDTO resultantMigrationDTO,
                                            ExportTracker exportTracker,
                                            ApqTypeMigrationDTO apqTypeMigrationDTO,
                                            ApqType apqType,
                                            List<String> businessUnitList) throws SQLException {

        CustomElementsRelDTO relation = customDataCaptureService.getCustomElementsRelData(
                apqType.getType(),
                apqType.getApqTypePk(),
                apqType.getTypeRev(),
                "APQ",
                screensForUILayout,
                apqType.getBusinessUnit());

        if (!relation.getCustomElements().isEmpty()) {
            Set<Long> elementPks = relation.getCustomElements().stream().map(CustomElementDTO::getGUiElementsPk).collect(Collectors.toSet());
            customElementMigrationService.exportBatch(resultantMigrationDTO, exportTracker, elementPks, "APQ", businessUnitList);
        }

        apqTypeMigrationDTO.setgUiLayoutList(relation.getgUiLayoutList());
        apqTypeMigrationDTO.setgUiCustomRecords(relation.getgUiCustomRecords());
        apqTypeMigrationDTO.setgUiRecordsToElementsList(relation.getgUiRecordsToElementsList());
    }

    private void addNotificationTemplatesForType(ApqType apqType, Set<String> notificationTemplates) {
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltEscalation())) {
            notificationTemplates.add(apqType.getNotifiTempltEscalation());
        }
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltReassigned())) {
            notificationTemplates.add(apqType.getNotifiTempltReassigned());
        }
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltTaskCompleted())) {
            notificationTemplates.add(apqType.getNotifiTempltTaskCompleted());
        }
        if (!StringHelper.isNullorEmpty(apqType.getNotifiTempltWarnUser())) {
            notificationTemplates.add(apqType.getNotifiTempltWarnUser());
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getApqTypeList())
                && !resultantMigrationDTO.getApqTypeList().isEmpty()) {

            // TODO: Import
        }
    }
}
