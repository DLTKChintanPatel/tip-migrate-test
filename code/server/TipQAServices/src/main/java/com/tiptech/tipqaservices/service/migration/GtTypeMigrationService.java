// LINT_TAG A0876C606E37F61478B1DB3ACD6F380C0F419A4F8E6A9856A4C0752A8F87123
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeExt;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeExt;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CustomElementsRelDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.migration.DmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GtTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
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

@Service(value = "GtTypeMigrationService")
public class GtTypeMigrationService extends BaseMigrationService {
    final String recordType = "GT Type";
    final String ImportExportKeyForList = "gtTypeList";
    final String moduleName = "GT";
    final List<String> screensForUILayout = Arrays.asList(
            "gtMasterCalibration",
            "gtMasterIdentification",
            "gtMasterPropertyRecord",
            "gtMasterToolStatus"
    );

    @Autowired
    NotificationTemplateMigrationService notificationTemplateMigrationService;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    CustomElementMigrationService customElementMigrationService;

    @Autowired
    GtToolFamilyMigrationService gtToolFamilyMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    UtilService utilService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    GtTypeDOA gtTypeDOA;

    private static String getKey(String gtType) {
        return gtType;
    }

    public static String getKey(GtTypeMigrationDTO type) {
        return getKey(type.getGtType().getGtype());
    }

    private String getRecordDetails(GtType type) {
        return type.getGtype();
    }

    private Set<String> filterOutExportedRecords(ExportTracker exportTracker, Set<String> types) {
        Set<String> filteredSet = new HashSet<>();
        if (types != null) {
            for (String type : types) {
                String key = getKey(type);
                if (!exportTracker.getGtTypeSet().contains(key)) {
                    filteredSet.add(type);
                }
            }
        }
        return filteredSet;
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> gtTypes, List<String> businessUnitList) throws SQLException {
        Set<String> filteredRecords = filterOutExportedRecords(exportTracker, gtTypes);
        if (!filteredRecords.isEmpty()) {
            try {
                exportTracker.getGtTypeSet().addAll(filteredRecords);
                List<String> typeList = new ArrayList<>(filteredRecords);
                List<GtType> typeObjList = gtTypeDOA.getGtTypeList(typeList, businessUnitList);
                Set<String> notificationTemplates = new HashSet<>();
                Set<String> toolFamilies = new HashSet<>();
                for (GtType typeObj : typeObjList) {
                    GtTypeMigrationDTO typeMigrationDTO = new GtTypeMigrationDTO();
                    typeMigrationDTO.setGtType(typeObj);
                    typeMigrationDTO.setCommentsMtsnText(getMemoText(typeObj.getCommentsMtsn(), typeObj.getBusinessUnit()));
                    typeMigrationDTO.setCertReportMtsnText(getMemoText(typeObj.getCertReportMtsn(), typeObj.getBusinessUnit()));
                    attachmentMigrationService.exportAttachmentGrp(resultantMigrationDTO, exportTracker, typeObj.getAttachmentGrp(), moduleName, typeObj.getBusinessUnit());
                    addNotificationTemplatesForType(typeObj, notificationTemplates);

                    if (!StringHelper.isNullorEmpty(typeObj.getToolFamily())) {
                        toolFamilies.add(typeObj.getToolFamily());
                    }
                    customElementMigrationService.populateUiLayoutInMigrationDTO(resultantMigrationDTO, exportTracker, typeMigrationDTO,
                            typeObj.getGtype(), typeObj.getGtTypePk(), 1, moduleName,
                            screensForUILayout, typeObj.getBusinessUnit(), businessUnitList);

                    resultantMigrationDTO.getGtTypeList().add(typeMigrationDTO);
                }
                notificationTemplateMigrationService.exportBatch(resultantMigrationDTO, exportTracker, notificationTemplates, moduleName, businessUnitList);
                gtToolFamilyMigrationService.exportBatch(resultantMigrationDTO, exportTracker, toolFamilies, businessUnitList);

            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", filteredRecords), ex);
                throw ex;
            }
        }
    }

    private void addNotificationTemplatesForType(GtType typeObj, Set<String> templateSet) {
        GtTypeExt ext = typeObj.getGtTypeExt();
        if (ext != null) {
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltEscalation())) {
                templateSet.add(ext.getNotiTempltEscalation());
            }
            if (!StringHelper.isNullorEmpty(ext.getNotiTempltWarnUser())) {
                templateSet.add(ext.getNotiTempltWarnUser());
            }
            if (!StringHelper.isNullorEmpty(ext.getGtPrgNotifTemplt())) {
                templateSet.add(ext.getGtPrgNotifTemplt());
            }
        }
    }

    private String getMemoText(long mtsn, String businessUnit) {
        if (mtsn > 0) {
            return memoService.getMemoText(new MemoRequestDTO(moduleName, "A", mtsn), businessUnit).getMemoHtml();
        }
        return null;
    }

}
