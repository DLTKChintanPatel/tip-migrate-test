// LINT_TAG A8C42F2317D00D5DA22D3D55C57BCDCF059847B6E75601888315AFC2632B1D0E
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeExt;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.migration.DmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UtilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "DmTypeMigrationService")
public class DmTypeMigrationService extends BaseMigrationService {
    final String recordType = "DM Type";

    @Autowired
    DMTypeDAO dmTypeDAO;

    @Autowired
    DMCategoryDAO dmCategoryDAO;

    @Autowired
    ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    DmCategoryCodeMigrationService dmCategoryCodeMigrationService;

    @Autowired
    DmProcessReportMigrationService dmProcessReportMigrationService;

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    private String getKey(String dmType) {
        return dmType;
    }

    private String getRecordDetails(DmType type) {
        return type.getDmTypeCode();
    }

    private String getRecordDetails(DmTypeToCatRel dmTypeToCatRel) {
        return dmTypeToCatRel.getDmTypeCode() + ", " + dmTypeToCatRel.getDmCategory();
    }

    private String getRecordDetails(DmTypeToAprovals dmTypeToAprovals) {
        return dmTypeToAprovals.getDmTypeCode() + ", " + dmTypeToAprovals.getApprovalGroup();
    }

    private Set<String> filterOutExportedRecords(ExportTracker exportTracker, Set<String> types) {
        Set<String> filteredSet = new HashSet<>();
        if (types != null) {
            for (String type : types) {
                String key = getKey(type);
                if (!exportTracker.getDmTypeSet().contains(key)) {
                    filteredSet.add(type);
                }
            }
        }
        return filteredSet;
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                               Set<String> dmTypes, List<String> businessUnitList) {
        Set<String> filteredRecords = filterOutExportedRecords(exportTracker, dmTypes);
        if(!filteredRecords.isEmpty()) {
            try {
                exportTracker.getDmTypeSet().addAll(filteredRecords);
                List<String> typeList = new ArrayList<>(filteredRecords);
                List<DmType> dmTypeList = dmTypeDAO.getDMTypes(businessUnitList, typeList, true);
                Map<String, List<DmTypeToAprovals>> approvalRelation = getDmTypeToApprovalsByType(resultantMigrationDTO, exportTracker, typeList, businessUnitList);
                Map<String, List<DmTypeToCatRel>> categoryRelation = getDmTypeToCatByType(resultantMigrationDTO, exportTracker, typeList, businessUnitList);
                Set<String> notificationTemplates = new HashSet<>();
                Set<String> processReports = new HashSet<>();
                for (DmType dmType : dmTypeList) {
                    DmTypeMigrationDTO dmTypeMigrationDTO = new DmTypeMigrationDTO();
                    dmTypeMigrationDTO.setDmType(dmType);
                    dmTypeMigrationDTO.setDmTypeCommentText(getMemoText(dmType.getCommentsMtsn(), dmType.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, dmType.getAttachmentGrp(), "DM", dmType.getBusinessUnit());
                    addNotificationTemplatesForType(dmType, notificationTemplates);
                    // TODO: UI Layout
                    if(!StringHelper.isNullorEmpty(dmType.getRptHeader())) {
                        processReports.add(dmType.getRptHeader());
                    }
                    dmTypeMigrationDTO.setDmTypeToAprovalsList(approvalRelation.getOrDefault(dmType.getDmTypeCode(), new ArrayList<>()));
                    dmTypeMigrationDTO.setDmTypeToCatRelList(categoryRelation.getOrDefault(dmType.getDmTypeCode(), new ArrayList<>()));
                    resultantMigrationDTO.getDmTypeList().add(dmTypeMigrationDTO);
                }
                notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, "DM", businessUnitList);
                dmProcessReportMigrationService.exportBatch(resultantMigrationDTO, exportTracker, new ArrayList<>(processReports), businessUnitList);

            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", filteredRecords), ex);
            }
        }
    }

    private void addNotificationTemplatesForType(DmType dmType, Set<String> templateSet) {
        DmTypeExt ext = dmType.getDmTypeExt();
        if(ext != null) {
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltEscalation())) {
                templateSet.add(ext.getNotiTempltEscalation());
            }
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltReassigned())) {
                templateSet.add(ext.getNotiTempltReassigned());
            }
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltWarnUser())) {
                templateSet.add(ext.getNotiTempltWarnUser());
            }
        }
    }

    private String getMemoText(long mtsn, String businessUnit) {
        if(mtsn > 0) {
            return memoService.getMemoText(new MemoRequestDTO("DM", "A", mtsn), businessUnit).getMemoHtml();
        }
        return null;
    }

    private Map<String, List<DmTypeToAprovals>> getDmTypeToApprovalsByType(ResultantMigrationDTO resultantMigrationDTO,
                                                                           ExportTracker exportTracker,
                                                                           List<String> typeList,
                                                                           List<String> businessUnitList) {
        List<DmTypeToAprovals> relations = dmTypeDAO.getDmTypeApprovalList(businessUnitList, typeList);
        if(!relations.isEmpty()) {
            approvalGroupMigrationService.exportBatch(
                    resultantMigrationDTO,
                    exportTracker,
                    relations.stream().map(DmTypeToAprovals::getApprovalGroup).filter(TipUtils::isApprovalGroup).collect(Collectors.toList()),
                    businessUnitList
            );
        }
        return ListUtils.groupList(relations, DmTypeToAprovals::getDmTypeCode);
    }

    private Map<String, List<DmTypeToCatRel>> getDmTypeToCatByType(ResultantMigrationDTO resultantMigrationDTO,
                                                                   ExportTracker exportTracker,
                                                                   List<String> typeList,
                                                                   List<String> businessUnitList) {
        List<DmTypeToCatRel> relations = dmCategoryDAO.getDmTypeToCateRelList(businessUnitList, typeList);
        if(!relations.isEmpty()) {
            dmCategoryCodeMigrationService.exportBatch(
                    resultantMigrationDTO,
                    exportTracker,
                    relations.stream().map(DmTypeToCatRel::getDmCategory).collect(Collectors.toList()),
                    businessUnitList
            );
        }
        return ListUtils.groupList(relations, DmTypeToCatRel::getDmTypeCode);
    }

    private void importRecordInBatch(ImportTracker importTracker,
                                    List<DmTypeMigrationDTO> templateList,
                                    List<String> businessUnitList) {

    }
}
