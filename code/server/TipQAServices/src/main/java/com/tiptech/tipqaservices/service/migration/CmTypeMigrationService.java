package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.migration.CmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;

import java.sql.SQLException;
import java.util.*;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import static java.util.Objects.isNull;

@Service(value = "CmTypeMigrationService")
public class CmTypeMigrationService {
//    final List<String> screensForUILayout = Arrays.asList(
//            "caIdentification",
//            "caCauseCorrectiveAction",
//            "caDiscrepancy",
//            "caFollowUp",
//            "caClosure");
    final String recordType = "CM Type";

    @Autowired
    CmTypeDAO cmTypeDAO;
    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;
    @Autowired
    CustomElementMigrationService customElementMigrationService;
    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> cmTypes, List<String> businessUnitList) throws SQLException {
        exportBatch(resultantMigrationDTO, exportTracker, cmTypes, businessUnitList, false);
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> cmTypes, List<String> businessUnitList, boolean isReadableSetup) throws SQLException {
        Set<String> newCmTypes = cmTypes.stream().filter(type -> !isNull(type) && !exportTracker.getCmTypeSet().contains(type)).collect(Collectors.toSet());
        if (!newCmTypes.isEmpty()) {
            try {
                List<String> newCmTypeList = new ArrayList<>(newCmTypes);
                exportTracker.getCmTypeSet().addAll(newCmTypes);

                List<CmType> cmTypeList = cmTypeDAO.getCmTypeList(newCmTypeList, businessUnitList);
//                mapApprovalGrpsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
//                mapProcessCodesAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
//                mapStandardTextsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);
//                mapNotifcationsAndExport(resultantMigrationDTO, exportTracker, caTypeList, businessUnitList);

                Map<String, List<CmApprovals>> cmApprovalRelations = getCmApprovalsRelMap(resultantMigrationDTO, exportTracker, newCmTypeList, businessUnitList, isReadableSetup);
                Map<String, List<CmTypeRptTypeRel>> cmReportTypeRelations = getReportTypeRelMap(resultantMigrationDTO, exportTracker, newCmTypeList, businessUnitList, isReadableSetup);
                Map<String, List<CmTaskPlanTmplt>> cmTaskPlanTempRelations = getTaskPlanTempRelMap(resultantMigrationDTO, exportTracker, newCmTypeList, businessUnitList, isReadableSetup);
                Map<String, List<CmTypeCaTypeRel>> cmTypecaTypeRelations = getCaTypeRelMap(resultantMigrationDTO, exportTracker, newCmTypeList, businessUnitList, isReadableSetup);

                for (CmType cmType : cmTypeList) {
                    CmTypeMigrationDTO cmTypeMigrationDTO = new CmTypeMigrationDTO();
//                    if (isNull(cmType.getCmTypeExt())) {
//                        cmType.setCmTypeExt(getDefaultCmTypeExt(cmType));
//                    }
                    cmTypeMigrationDTO.setCmType(cmType);

                    String mapKey = isReadableSetup ? cmType.getRecordBusinessUnitKey() : cmType.getType();
                    cmTypeMigrationDTO.setCmTypeApprovalList(cmApprovalRelations.getOrDefault(mapKey, new ArrayList<>()));
                    cmTypeMigrationDTO.setCmTypeReportList(cmReportTypeRelations.getOrDefault(mapKey, new ArrayList<>()));
                    cmTypeMigrationDTO.setCmTypeTaskPlanTemplateList(cmTaskPlanTempRelations.getOrDefault(mapKey, new ArrayList<>()));
                    cmTypeMigrationDTO.setCmTypeCaTypeList(cmTypecaTypeRelations.getOrDefault(mapKey, new ArrayList<>()));

//                    customElementMigrationService.populateUiLayoutInMigrationDTO(
//                            resultantMigrationDTO,
//                            exportTracker,
//                            cmTypeMigrationDTO,
//                            cmType.getType(),
//                            cmType.getCmTypePk(),
//                            cmType.getTypeRev(),
//                            cmType.getTypeRev(),
//                            "CM",
//                            screensForUILayout,
//                            cmType.getBusinessUnit(),
//                            businessUnitList);

//                    caTypeMigrationDTO.setCaTypeCommentText(memoService.getMemoTextHtml(caType.getCommentsMtsn(), "CA", "A", caType.getBusinessUnit()));
                    if(!isReadableSetup) {
                        attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, cmType.getAttachmentGrp(), "CM", cmType.getBusinessUnit());
                    }
                    resultantMigrationDTO.getCmTypeList().add(cmTypeMigrationDTO);
                    exportTracker.logExportSuccess(recordType, cmType.getType());
                    newCmTypes.remove(cmType.getType());
                }
                for (String type : newCmTypes) {
                    exportTracker.logNotFound(recordType, type);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType, newCmTypes, ex);
                throw ex;
            }
        }
    }

    private Map<String, List<CmApprovals>> getCmApprovalsRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                         ExportTracker exportTracker, List<String> cmTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<CmApprovals> relations = cmTypeDAO.getCmTypeRelDataByCmTypes(cmTypes, businessUnitList, CmApprovals.class);
        if (!relations.isEmpty()) {
            List<String> approvalGrps = relations.stream().map(CmApprovals::getGroupId).collect(Collectors.toList());
            approvalGroupMigrationService.exportBatch(resultantMigrationDTO, exportTracker, approvalGrps, businessUnitList);
        }
        return ListUtils.groupList(relations, isReadableSetup ? CmApprovals::getParentRecordBusinessUnitKey : CmApprovals::getGroupId);
    }

    private Map<String, List<CmTypeRptTypeRel>> getReportTypeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                    ExportTracker exportTracker, List<String> cmTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<CmTypeRptTypeRel> relations = cmTypeDAO.getCmTypeRelDataByCmTypes(cmTypes, businessUnitList, CmTypeRptTypeRel.class);
        if (!relations.isEmpty()) {
            Set<String> reportTypes = relations.stream().map(CmTypeRptTypeRel::getCmRptType).collect(Collectors.toSet());
//            caProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, reportTypes, businessUnitList);
        }
        return ListUtils.groupList(relations, isReadableSetup ? CmTypeRptTypeRel::getParentRecordBusinessUnitKey : CmTypeRptTypeRel::getCmType);
    }

    private Map<String, List<CmTaskPlanTmplt>> getTaskPlanTempRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                            ExportTracker exportTracker, List<String> cmTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<CmTaskPlanTmplt> relations = cmTypeDAO.getCmTypeRelDataByCmTypes(cmTypes, businessUnitList, CmTaskPlanTmplt.class);
        if (!relations.isEmpty()) {
            Set<String> templateNames = relations.stream().map(CmTaskPlanTmplt::getTemplateName).collect(Collectors.toSet());
//            caTaskPlanTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, templateNames, businessUnitList);
        }
        return ListUtils.groupList(relations, isReadableSetup ? CmTaskPlanTmplt::getParentRecordBusinessUnitKey : CmTaskPlanTmplt::getCmType);
    }

    private Map<String, List<CmTypeCaTypeRel>> getCaTypeRelMap(ResultantMigrationDTO resultantMigrationDTO,
                                                                     ExportTracker exportTracker, List<String> cmTypes, List<String> businessUnitList, boolean isReadableSetup) {
        List<CmTypeCaTypeRel> relations = cmTypeDAO.getCmTypeRelDataByCmTypes(cmTypes, businessUnitList, CmTypeCaTypeRel.class);

        return ListUtils.groupList(relations, isReadableSetup ? CmTypeCaTypeRel::getParentRecordBusinessUnitKey : CmTypeCaTypeRel::getCmType);
    }
}
