// LINT_TAG AD3A7230521DB38DC1A9EA5AD3BDADF66E33C7FC6F9A2D99ECDE5B7A49C87BB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.DmProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmCategoryExt;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypePageHeaderRequestDTO;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DMCatToApprovalsUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeRespListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmProcessReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToAprovalsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToCatRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportBuSettingsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRelUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.DmTypeDataDTO;
import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ExportTypeSettingsResponseDTO;
import com.tiptech.tipqaservices.dto.GtTypeResponseDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.migration.ApqTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.CaTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.DmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GAqlSampleMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GAutoLevelMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GSampleLevelMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GSamplePlanMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GtTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ImportConfiguration;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.IpTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.MigrationAttachmentDTO;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.RecordMapForImport;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.migration.ApqTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.AttachmentMigrationService;
import com.tiptech.tipqaservices.service.migration.CaTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.DmCategoryCodeMigrationService;
import com.tiptech.tipqaservices.service.migration.DmProcessReportMigrationService;
import com.tiptech.tipqaservices.service.migration.DmTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.GOperationStatusMigrationService;
import com.tiptech.tipqaservices.service.migration.GtToolFamilyMigrationService;
import com.tiptech.tipqaservices.service.migration.GtTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.IpTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.NotificationTemplateMigrationService;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.io.FileUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.ServletContext;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.function.BiConsumer;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.FileUtils.readListFromFile;
import static com.tiptech.tipqadatamodel.util.FileUtils.writeNonEmptyListAsJsonFile;
import static com.tiptech.tipqaservices.service.ReportService.convertToZipIncludingSubFolders;
import static java.util.Objects.isNull;

@Service(value = "ImportExportBuSettingsService")
@Scope("singleton")
public class ImportExportBuSettingsService {

    @Autowired
    private ServletContext context;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private DMTypeDAO dmTypeDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private DMCategoryDAO dmCategoryDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private DMCategoryService dmCategoryService;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private DmProcessReportDAO dmProcessReportDAO;

    @Autowired
    private DmProcessReportService dmProcessReportService;

    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;

    @Autowired
    private AuditService auditService;

    @Autowired
    private ApqTypeService apqTypeService;

    @Autowired
    private CaTypeService caTypeService;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private ComplaintHandlingService complaintHandlingService;

    @Autowired
    private IPInspectionListingService inspectionListingService;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private RskTypeService rskTypeService;

    @Autowired
    private SupplierCategoryService supplierCategoryService;

    @Autowired
    private DmTypeMigrationService dmTypeMigrationService;

    @Autowired
    private ApqTypeMigrationService apqTypeMigrationService;

    @Autowired
    private GtTypeMigrationService gtTypeMigrationService;

    @Autowired
    private IpTypeMigrationService ipTypeMigrationService;

    @Autowired
    private CaTypeMigrationService caTypeMigrationService;

    @Autowired
    private BusinessUnitService businessUnitService;

    public ExportTypeListResponseDTO getExportTypeLists(BaseRequestDTO request) {
        ExportTypeListResponseDTO responseDTO = new ExportTypeListResponseDTO();

        responseDTO.setAmTypeList(getExportAmTypeList(request));
        responseDTO.setApqTypeList(getExportApqTypeList(request));
        responseDTO.setCaTypeList(getExportCaTypeList(request));
        responseDTO.setChTypeList(getExportChTypeList(request));
        responseDTO.setDmTypeList(getExportDmTypeList(request));
        responseDTO.setGtTypeList(getExportGtTypeList(request));
        responseDTO.setIpTypeList(getExportIpTypeList(request));
        responseDTO.setNcTypeList(getExportNcTypeList(request));
        responseDTO.setRskTypeList(getExportRskTypeList(request));
        responseDTO.setSrCategoryList(getExportSrCategoryList(request));

        return responseDTO;
    }

    private List<String> getExportAmTypeList(BaseRequestDTO request) {
        AmTypeListResponseDTO amTypeResponse = auditService.getAvailableAmTypeForEdit(request.getBusinessUnit());
        List<String> response = amTypeResponse.getAmTypes().stream()
                .map(AmType::getAuditTypeCode)
                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportApqTypeList(BaseRequestDTO request) {
        ApqTypeResponseDTO apqTypeResponse = apqTypeService.getApqTypeList(request);
        List<String> response = apqTypeResponse.getApqTypeList().stream()
                .map(ApqType::getType)
                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportCaTypeList(BaseRequestDTO request) {
        CaTypeRequestDTO caTypeRequest = new CaTypeRequestDTO();
        caTypeRequest.setBusinessUnit(request.getBusinessUnit());
        CaTypeListResponseDTO caTypeResponse = caTypeService.getCaTypeList(caTypeRequest);
        List<String> response = caTypeResponse.getCaTypeList().stream()
                .map(CaType::getType)
                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportChTypeList(BaseRequestDTO request) {
        ChTypeListRequestDTO chTypeRequest = new ChTypeListRequestDTO();
        chTypeRequest.setBusinessUnit(request.getBusinessUnit());
        // TODO: Verify allowing Child BU
        // Allowing Child BU as that is how it is done when querying in CH List screen in the application.
        chTypeRequest.setAllowQueryLbu("T");
        ChTypeListResponseDTO chTyperesponse = complaintHandlingService.getChTypeList(chTypeRequest);
        List<String> response = chTyperesponse.getChTypeList().stream()
                .map(ChType::getChType)
                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportDmTypeList(BaseRequestDTO request) {
        DmTypeListRequestDTO dmTypeRequest = new DmTypeListRequestDTO();
        dmTypeRequest.setBusinessUnit(request.getBusinessUnit());
        DMTypeRespListResponseDTO dmTypeResponse = dmDocumentService.getDMTypesToCreate(dmTypeRequest);
        List<String> response = dmTypeResponse.getDmTypeList().stream()
                                .map(DmType::getDmTypeCode)
                                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportGtTypeList(BaseRequestDTO request) {
        GtTypeRequestDTO gtTypeRequest = new GtTypeRequestDTO();
        gtTypeRequest.setBusinessUnit(request.getBusinessUnit());
        GtTypeResponseDTO gtTypeResponse = commonCodeMaintService.getGtType(gtTypeRequest);
        List<String> response = gtTypeResponse.getGtTypeList().stream()
                                .map(GtType::getGtype)
                                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportIpTypeList(BaseRequestDTO request) {
        InspectTypeListResponseDTO ipTypeResponse = inspectionListingService.getIpTypeList();
        List<String> response = ipTypeResponse.getTypes().stream()
                                .map(IpType::getTypeCode)
                                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportNcTypeList(BaseRequestDTO request) {
        NcTypeRequestDTO ncTypeRequest = new NcTypeRequestDTO();
        ncTypeRequest.setBusinessUnit(request.getBusinessUnit());
        NcTypeListResponseDTO ncTypeResponse = nonconformanceService.getNcTypeListForBU(ncTypeRequest);
        List<String> response = ncTypeResponse.getNcTypeList().stream()
                .map(NcTypeExtDTO::getTypeCode)
                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportRskTypeList(BaseRequestDTO request) {
        RskTypeRequestDTO rskTypeRequest = new RskTypeRequestDTO();
        rskTypeRequest.setBusinessUnit(request.getBusinessUnit());
        RskTypeResponseDTO rskTypeResponse = rskTypeService.getRskTypeList(rskTypeRequest);
        List<String> response = rskTypeResponse.getRskTypeList().stream()
                .map(RskType::getType)
                .collect(Collectors.toList());
        return response;
    }

    private List<String> getExportSrCategoryList(BaseRequestDTO request) {
        SrCategoryListRequestDTO srCategoryRequest = new SrCategoryListRequestDTO();
        srCategoryRequest.setBusinessUnit(request.getBusinessUnit());
        SrCategoryListResponseDTO srCategoryResponse = supplierCategoryService.getSupplierCategories(srCategoryRequest);
        List<String> response = srCategoryResponse.getSrCategoryList().stream()
                .map(SrCategoryDTO::getSrCategory)
                .collect(Collectors.toList());
        return response;
    }

    /* Start of import export logic */

    // TODO Make this function generalized for use in other modules and parameters
    private List<String> getApprovalKeysFromDmTypeToAprovals(List<DmTypeToAprovals> approvalList, List<String> approvalKeys) {
        List<String> newApprovalKeys = approvalList.stream()
                .distinct()
                .filter(item -> !approvalKeys.contains(item.getApprovalGroup()))
                .map(item -> item.getApprovalGroup())
                .collect(Collectors.toList());

        return newApprovalKeys;
    }

    private List<String> getDmCategoryKeysFromDmTypeToCatRels(List<DmTypeToCatRel> dmTypeToCatRelList, List<String> dmCategoryCodeKeys) {
        List<String> newDmCategoryCodeKeys = dmTypeToCatRelList.stream()
                .distinct()
                .filter(item -> !dmCategoryCodeKeys.contains(item.getDmCategory()))
                .map(item -> item.getDmCategory())
                .collect(Collectors.toList());

        return newDmCategoryCodeKeys;
    }

//    public BaseDTO importBuSettings(ExportTypeSettingsResponseDTO importObject) throws Throwable{
//        BaseDTO response = new BaseDTO();
//
//        if (!isNull(importObject.getDmTypeDataList())) {
//            importDmData(importObject);
//        }
//
//        return response;
//    }

    private void importDmData(ExportTypeSettingsResponseDTO importObject ) throws Throwable {
        List<DmTypeDataDTO> dmTypeDataList = importObject.getDmTypeDataList();
        List<String> dmTypes = new ArrayList<>();
        List<String> approvalKeys = new ArrayList<>();
        List<String> approvalsToSave = new ArrayList<>();
        List<String> dmCategoryCodeKeys = new ArrayList<>();
        List<String> dmCategoriesToSave = new ArrayList<>();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);

        for (DmTypeDataDTO dmTypeData: dmTypeDataList) {
            dmTypes.add(dmTypeData.getDmTypeCode());
            List<DmTypeToAprovals> dmTypeToAprovals = dmTypeData.getDmTypeToAprovals();
            if (!isNull(dmTypeToAprovals) && dmTypeToAprovals.size() > 0) {
                List<String> newApprovalKeys = getApprovalKeysFromDmTypeToAprovals(dmTypeToAprovals, approvalKeys);
                approvalKeys.addAll(newApprovalKeys);
            }

             List<DmTypeToCatRel> dmTypeToCatRels = dmTypeData.getDmTypeToCatRels();
            if (!isNull(dmTypeToCatRels) && dmTypeToCatRels.size() > 0) {
                List<DmTypeToCatRel> dmCategoryCodeList = dmTypeData.getDmTypeToCatRels();
                List<String> newDmCategoryCodeKeys = getDmCategoryKeysFromDmTypeToCatRels(dmCategoryCodeList, dmCategoryCodeKeys);
                dmCategoryCodeKeys.addAll(newDmCategoryCodeKeys);
            }
        }

        approvalsToSave = getApprovalKeysToSave(approvalKeys, buList);
        if (approvalsToSave.size() > 0) {
            importApprovalGroup(importObject, approvalsToSave);
        }

        dmCategoriesToSave = getDmCategoryCodeKeysToSave(dmCategoryCodeKeys, buList);
        if (dmCategoriesToSave.size() > 0) {
            importDmCategory(importObject, dmCategoriesToSave);
        }

        importDmReportPageHeaders(importObject);
        importNotificationTemplates(importObject);

        for (DmTypeDataDTO dmTypeData: dmTypeDataList) {
            DmType dmType = dmTypeDAO.getDmType(buList, dmTypeData.getDmTypeCode());
            if (dmType == null) {
                DmTypePageHeaderRequestDTO dmTypePageHeaderRequestDTO = prepareDmTypeSaveRequestDTO(dmTypeData, businessUnit);
                dmDocumentService.saveOrUpdateDmType(dmTypePageHeaderRequestDTO);
                dmType = dmTypeDAO.getDmType(buList, dmTypeData.getDmTypeCode());

                List<DmTypeToAprovals> dmTypeToAprovals = dmTypeData.getDmTypeToAprovals();
                saveDmTypeApprovalGroup(dmType, dmTypeToAprovals);

                List<DmTypeToCatRel> dmTypeToCatRels = dmTypeData.getDmTypeToCatRels();
                saveDmTypeToCatRel(dmType, dmTypeToCatRels);
            }
        }

    }

    private List<String> getApprovalKeysToSave(List<String> approvalKeys, List<String> businessUnitList) {
        List<String> approvalsToSave = new ArrayList<>();
        List<GApprGroups> gApprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(approvalKeys, businessUnitList);

        List<String> existingApprovalKeys = gApprGroupsList.stream()
                .map(item -> item.getApprovalGroup())
                .collect(Collectors.toList());

        approvalsToSave = approvalKeys.stream()
                .filter(item -> !existingApprovalKeys.contains(item))
                .collect(Collectors.toList());

        return approvalsToSave;
    }

    private List<String> getDmCategoryCodeKeysToSave(List<String> dmCategoryCodeKeys, List<String> businessUnitList) {
        List<String> dmCategoriesToSave = new ArrayList<>();
        List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(dmCategoryCodeKeys, businessUnitList);

        List<String> existingDmCategoryKeys = dmCategoryList.stream()
                .map(item -> item.getDmCategory())
                .collect(Collectors.toList());

        dmCategoriesToSave = dmCategoryCodeKeys.stream()
                .filter(item -> !existingDmCategoryKeys.contains(item))
                .collect(Collectors.toList());

        return dmCategoriesToSave;
    }

    private DmTypePageHeaderRequestDTO prepareDmTypeSaveRequestDTO(DmType dmType, String businessUnit) throws Exception{
        DmTypePageHeaderRequestDTO dmTypePageHeaderRequestDTO = new DmTypePageHeaderRequestDTO();
        BeanUtils.copyProperties(dmTypePageHeaderRequestDTO, dmType);
        dmTypePageHeaderRequestDTO.setDmTypePk(0L);
        dmTypePageHeaderRequestDTO.setBusinessUnit(businessUnit);
        dmTypePageHeaderRequestDTO.setRevisedBy(userInfo.getLoginId());
        dmTypePageHeaderRequestDTO.setRevision(1L);
        dmTypePageHeaderRequestDTO.setRevisionDate(dateUtils.getCurrentDBDate());

        return dmTypePageHeaderRequestDTO;
    }

    private void importApprovalGroup(ExportTypeSettingsResponseDTO importObject, List<String> approvalsToSave) throws Throwable {
        List<GApprGroups> gApprGroupList = importObject.getBuSettingsTypeRelation().getgApprGroups();
        for(GApprGroups apprGroup: gApprGroupList) {
            if (approvalsToSave.contains(apprGroup.getApprovalGroup())) {
                apprGroup.setBusinessUnit(userInfo.getBusinessUnit());
                apprGroup.setGApprGroupsPk(0L);
                gApprovalGroupsDAO.saveGAppGroups(apprGroup, true);
            }
        }

        List<GApprGroupsToLoginRel> groupsToLoginRels = importObject.getBuSettingsTypeRelation().getGroupsToLoginRels();
        Map<Pair<String, String>, List<GApprGroupsToLoginRel>> apprGrpModuleLoginRel = new HashMap<>();
        for (GApprGroupsToLoginRel groupsToLoginRel: groupsToLoginRels) {
            groupsToLoginRel.setBusinessUnit(userInfo.getBusinessUnit());
            groupsToLoginRel.setGApprGroupsToLoginRelPk(0L);
            groupsToLoginRel.setWhoModified(userInfo.getLoginId());
            groupsToLoginRel.setDateModified(dateUtils.getCurrentDBDate());

            Pair<String, String> apprGrpModule = new Pair<>(groupsToLoginRel.getApprovalGroup(), groupsToLoginRel.getAppliesToModule());
            if(!apprGrpModuleLoginRel.containsKey(apprGrpModule)) {
                apprGrpModuleLoginRel.put(apprGrpModule, new ArrayList<GApprGroupsToLoginRel>());
            }
            List<GApprGroupsToLoginRel> currRelList = apprGrpModuleLoginRel.get(apprGrpModule);
            currRelList.add(groupsToLoginRel);
            apprGrpModuleLoginRel.put(apprGrpModule, currRelList);
        }

        List<String> buList = new ArrayList<>();
        String buisnessUnit = userInfo.getBusinessUnit();
        buList.add(buisnessUnit);
        Iterator<Map.Entry<Pair<String, String>, List<GApprGroupsToLoginRel>>> it = apprGrpModuleLoginRel.entrySet().iterator();
        while(it.hasNext()) {
            Map.Entry<Pair<String, String>, List<GApprGroupsToLoginRel>> mapEntry = it.next();
            List<GApprGroupsToLoginRel> existingGApprGroupToLoginRels = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(null,
                    mapEntry.getKey().getLeft(), buList, mapEntry.getKey().getRight(), null);

            if(!isNull(existingGApprGroupToLoginRels) && existingGApprGroupToLoginRels.size() > 0) {
                continue;
            }

            ApprGroupsRelUpdateRequestDTO dto = new ApprGroupsRelUpdateRequestDTO();
            dto.setApprovalGroup(mapEntry.getKey().getLeft());
            dto.setAppliesToModule(mapEntry.getKey().getRight());
            dto.setBusinessUnit(buisnessUnit);
            dto.setRelations(mapEntry.getValue());

            approvalGroupService.updateGApprGroupsToLoginRel(dto);
        }
    }

    private void importDmCategory(ExportTypeSettingsResponseDTO importObject, List<String> dmCategoriesToSave) throws Throwable {
        List<DmCategory> dmCategoryList = importObject.getBuSettingsTypeRelation().getDmCategories();
        for(DmCategory dmCategory: dmCategoryList) {
            if (dmCategoriesToSave.contains(dmCategory.getDmCategory())) {
                dmCategory.setBusinessUnit(userInfo.getBusinessUnit());
                dmCategory.setDmCategoryPk(0L);
                dmCategoryDAO.saveOrUpdate(dmCategory);
                DmCategoryExt ext = new DmCategoryExt(dmCategory.getDmCategoryPk(),userInfo.getLoginId(),
                        dateUtils.getCurrentDBDate(), dmCategory.getBusinessUnit());
                dmCategoryDAO.saveOrUpdate(ext);
            }
        }

        List<DmCatToAprovals> dmCatToApprovalsList = importObject.getBuSettingsTypeRelation().getDmCatToAprovals();
        for (DmCatToAprovals dmCatToApproval: dmCatToApprovalsList) {
            DmCatToAprovals existingDmCatToApproval = dmCategoryDAO.getDMCatToApprovalRecord(dmCatToApproval.getDmCategory(),
                    dmCatToApproval.getApprovalGroup(), userInfo.getBusinessUnit());
            if (!isNull(existingDmCatToApproval) && existingDmCatToApproval.getDmCatToAprovalsPk() > 0) {
                continue;
            }
            dmCatToApproval.setDmCatToAprovalsPk(0L);
            dmCatToApproval.setBusinessUnit(userInfo.getBusinessUnit());

            DMCatToApprovalsUpdateRequestDTO dto = new DMCatToApprovalsUpdateRequestDTO();
            dto.setDmCatToAprovals(dmCatToApproval);
            dto.setBusinessUnit(userInfo.getBusinessUnit());
            dmCategoryService.updateDMCatToApprovals(dto);
        }
    }

    private void saveDmTypeApprovalGroup(DmType dmType, List<DmTypeToAprovals> dmTypeToAprovals) throws Throwable{
        DmTypeToAprovalsRequestDTO dmTypeToAprovalsRequestDTO = new DmTypeToAprovalsRequestDTO();
        for (DmTypeToAprovals dmTypeToAproval: dmTypeToAprovals){
            dmTypeToAproval.setBusinessUnit(userInfo.getBusinessUnit());
            dmTypeToAproval.setDmTypeToAprovalsPk(0L);
        }
        dmTypeToAprovalsRequestDTO.setDmTypeCode(dmType.getDmTypeCode());
        dmTypeToAprovalsRequestDTO.setDmTypeToAprovalsList(dmTypeToAprovals);
        dmDocumentService.saveOrUpdateDmTypeToApprovals(dmTypeToAprovalsRequestDTO);
    }

    private void saveDmTypeToCatRel(DmType dmType, List<DmTypeToCatRel> dmTypeToCatRels) throws Throwable{
        DmTypeToCatRelRequestDTO dmTypeToCatRelDTO = new DmTypeToCatRelRequestDTO();
        for (DmTypeToCatRel dmTypeToCatRel: dmTypeToCatRels){
            dmTypeToCatRel.setBusinessUnit(userInfo.getBusinessUnit());
            dmTypeToCatRel.setDmTypeToCatRelPk(0L);
        }
        dmTypeToCatRelDTO.setDmTypeCode(dmType.getDmTypeCode());
        dmTypeToCatRelDTO.setBusinessUnit(userInfo.getBusinessUnit());
        dmTypeToCatRelDTO.setDmTypeToCatRelList(dmTypeToCatRels);
        dmDocumentService.saveOrUpdateDmTypeToCatRel(dmTypeToCatRelDTO);
    }

    private void importDmReportPageHeaders(ExportTypeSettingsResponseDTO importObject) throws Throwable {
        List<DmProcessReport> dmProcessReports = importObject.getBuSettingsTypeRelation().getDmProcessReports();
        if(isNull(dmProcessReports) || dmProcessReports.size() == 0) {
            return;
        }

        for (DmProcessReport dmProcessReport: dmProcessReports) {
            DmProcessReport existingDmProcessReport = dmProcessReportDAO.getDmProcessReport(userInfo.getBusinessUnit(), dmProcessReport.getRptHeader());
            if (existingDmProcessReport != null && existingDmProcessReport.getDmProcessReportPk() > 0) {
                continue;
            }

            dmProcessReport.setDmProcessReportPk(0L);
            // TODO: Needs work to include the memotext and attachments
            dmProcessReport.setPageFooterMtsn(0L);
            dmProcessReport.setPageFooterMtsn(0L);
            dmProcessReport.setBusinessUnit(userInfo.getBusinessUnit());
            dmProcessReport.setRevisedBy(userInfo.getLoginId());
            dmProcessReport.setDateRevised(dateUtils.getCurrentDBDate());

            DmProcessReportRequestDTO dto = new DmProcessReportRequestDTO();
            BeanUtils.copyProperties(dto, dmProcessReport);
            dmProcessReportService.saveOrUpdateDmProcessReport(dto);
        }
    }

    private void importNotificationTemplates(ExportTypeSettingsResponseDTO importObject) {
        List<GNotificationTemplate> gNotificationTemplates = importObject.getBuSettingsTypeRelation().getgNotificationTemplates();
        if(isNull(gNotificationTemplates) || gNotificationTemplates.size() == 0) {
            return;
        }

        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(businessUnit);

        for(GNotificationTemplate template: gNotificationTemplates) {
            GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(
                    template.getDescription(), template.getModuleType(), businessUnitList);

            if (isNull(existingTemplate) || existingTemplate.getgNotificationTemplatePk() > 0) {
                continue;
            }
            template.setgNotificationTemplatePk(0L);
            template.setDateRevised(dateUtils.getCurrentDBDate());
            template.setRevisedBy(userInfo.getLoginId());
            notificationTemplateDAO.saveNotificationTemplate(template);
        }
    }

    private void exportDataFromDbToMigrationDto(ResultantMigrationDTO migrationDTO, ExportTracker exportTracker) throws SQLException {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(exportTracker.getBusinessUnit());
        dmTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getDmTypeList()),
                businessUnitList
        );
        apqTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getApqTypeList()),
                businessUnitList);

        gtTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getGtTypeList()),
                businessUnitList
        );
        ipTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getIpTypeList()),
                businessUnitList
        );
        caTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getCaTypeList()),
                businessUnitList);
        // TODO: export types
    }

    private void importDataFromMigrationDtoToDb(ResultantMigrationDTO migrationDTO, ImportTracker importTracker) {
        dmTypeMigrationService.importAllDmType(importTracker, migrationDTO);
        apqTypeMigrationService.importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        gtTypeMigrationService.importAllFromResultantMigrationDTO(importTracker, migrationDTO);
        ipTypeMigrationService.importAllFromResultantMigrationDTO(importTracker, migrationDTO);
        caTypeMigrationService.importBatch(importTracker, migrationDTO);
        // TODO: import types
    }

    public byte[] exportBuSettings(ExportBuSettingsRequestDTO req) throws IOException, SQLException {
        ExportTracker tracker = new ExportTracker();
        tracker.setRequestParams(req);
        tracker.setBusinessUnit(req.getBusinessUnit());
        tracker.setParentDirPath(getParentDirForMigration());
        tracker.setTemporaryZipDirPath(getTemporaryFolderNameForBuSettings(tracker.getBusinessUnit(), tracker.getParentDirPath(), true));

        File parentDir = new File(tracker.getParentDirPath());
        File zipDir = new File(tracker.getTemporaryZipDirPath());
        byte[] zipByteArr;
        if (zipDir.mkdirs() && parentDir.exists() && parentDir.canWrite()) {

            File zipFile = null;
            try {
                ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
                exportDataFromDbToMigrationDto(migrationDTO, tracker);

                exportFilesIntoZip(tracker.getTemporaryZipDirPath(), migrationDTO);

                ZipOutputStream zipOutputStream = new ZipOutputStream(new FileOutputStream(tracker.getTemporaryZipDirPath() + ".zip"));
                convertToZipIncludingSubFolders(zipDir, zipOutputStream, tracker.getTemporaryZipDirPath());
                zipOutputStream.close();
                zipFile = new File(tracker.getTemporaryZipDirPath() + ".zip");
                zipByteArr = Files.readAllBytes(zipFile.toPath());
            } finally {
                if (zipDir.exists()) {
                    FileUtils.forceDelete(zipDir);
                }
                if (zipFile != null && zipFile.exists()) {
                    FileUtils.forceDelete(zipFile);
                }
            }
        } else {
            throw new IOException("No write permission");
        }
        return zipByteArr;
    }

    public void importBuSettings(MultipartFile file, ImportConfiguration importConfiguration) throws IOException {
        importConfiguration.setBusinessUnit(userInfo.getBusinessUnit());
        importConfiguration.setBusinessUnitList(businessUnitService.getBusinessUnitList(importConfiguration.getBusinessUnit()));
        ImportTracker importTracker = new ImportTracker();
        importTracker.setConfiguration(importConfiguration);
        String parentDirPath = getParentDirForMigration();
        importTracker.setTemporaryExtractDirPath(getTemporaryFolderNameForBuSettings(importConfiguration.getBusinessUnit(),
                parentDirPath, false));

        File parentDir = new File(parentDirPath);
        File extractDir = new File(importTracker.getTemporaryExtractDirPath());
        if(parentDir.exists() && parentDir.canWrite() && extractDir.mkdirs()) {
            try {
                com.tiptech.tipqadatamodel.util.FileUtils.unzip(file, importTracker.getTemporaryExtractDirPath());
                ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
                populateMigrationDtoFromExtractedFolder(importTracker, migrationDTO);
                AttachmentMigrationService.populateAttachmentGrpMapForImport(importTracker, migrationDTO);
                importDataFromMigrationDtoToDb(migrationDTO, importTracker);
            } catch (IOException | ClassNotFoundException e) {
                e.printStackTrace();
                importTracker.getMigrationLoggerService().error("Cannot Extract / Read / Parse files", e);
            } finally {
                // delete the temporary directory
                if(extractDir.exists()) {
                    FileUtils.forceDelete(extractDir);
                }
            }
        } else {
            throw new IOException("No write permission");
        }
    }

    private String getParentDirForMigration() {
        String webAppContextPath = context.getRealPath("");
        return webAppContextPath + "WEB-INF" + File.separator + "reports";
    }

    private String getTemporaryFolderNameForBuSettings(String businessUnit, String parentDir, boolean forExport) {
        String subFolderForMigration = parentDir + File.separator + (forExport ? "export-bu-settings": "import-bu-settings");
        String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
        return subFolderForMigration + File.separator + businessUnit + "-SETTINGS" + "_" + strDate;
    }

    private void exportFilesIntoZip(String absolutePath, ResultantMigrationDTO migrationDTO) throws IOException {
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNotificationTemplateList(), MigrationEnums.BU_MIGRATION_OBJECTS.GNotificationTemplate.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgTaskCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GTaskCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgCauseCodesList(), MigrationEnums.BU_MIGRATION_OBJECTS.GCauseCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgComplaintCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GComplaintCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgCategoryList(), MigrationEnums.BU_MIGRATION_OBJECTS.GCategory.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgCaCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GCaCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNcTaskPlanTemplateUpperList(), MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskPlanTemplateUpper.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNcTaskPlanTemplateLowerList(), MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskPlanTemplateLower.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgDefectLocationList(), MigrationEnums.BU_MIGRATION_OBJECTS.GDefectLocation.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getApprGroupList(), MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroups.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getApprGroupsToLoginRelList(), MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroupsToLoginRel.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getDmCategoryList(), MigrationEnums.BU_MIGRATION_OBJECTS.DmCategory.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getDmProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.DmProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getDefectCodesList(), MigrationEnums.BU_MIGRATION_OBJECTS.GDefectCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getClassCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GClassCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgAutoLevelList(), MigrationEnums.BU_MIGRATION_OBJECTS.GAutoLevelMigrationDTO.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgSampleLevelList(), MigrationEnums.BU_MIGRATION_OBJECTS.GSampleLevelMigrationDTO.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgAqlSampleList(), MigrationEnums.BU_MIGRATION_OBJECTS.GAqlSampleMigrationDTO.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgSamplePlanList(), MigrationEnums.BU_MIGRATION_OBJECTS.GSamplePlanMigrationDTO.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgOperationStatusList(), MigrationEnums.BU_MIGRATION_OBJECTS.GOperationStatus.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getChSourceCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.ChSource.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getSrQicCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.SrQICCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgTaskPlanTemplateUpperList(), MigrationEnums.BU_MIGRATION_OBJECTS.GTaskPlanTemplateUpper.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgProcessCodesList(), MigrationEnums.BU_MIGRATION_OBJECTS.GProcessCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgStandardTextList(), MigrationEnums.BU_MIGRATION_OBJECTS.GStandardText.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getCaTaskPlanTemplateUpperList(), MigrationEnums.BU_MIGRATION_OBJECTS.CaTaskPlanTemplateUpper.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getGtToolFamilyList(), MigrationEnums.BU_MIGRATION_OBJECTS.GtToolFamily.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getGtStockRoomList(), MigrationEnums.BU_MIGRATION_OBJECTS.GtStockRoom.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getCaProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.CaProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getAttachments(), MigrationEnums.BU_MIGRATION_OBJECTS.AttachmentRequestDTO.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getApqProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.ApqProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgFactoryCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GFactoryCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getCustomElementsList(), MigrationEnums.BU_MIGRATION_OBJECTS.CustomElementDTO.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getDmTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.DmType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getApqTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.ApqType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getGtTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GtType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getCaTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.CaType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getIpTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.IpType.getFileName());
    }

    private <T> void setMigrationObjectListForImport(ResultantMigrationDTO migrationDTO,
                                                     ImportTracker tracker,
                                                     MigrationEnums.BU_MIGRATION_OBJECTS type,
                                                     Class<T> className,
                                                     BiConsumer<ResultantMigrationDTO, List<T>> setterOfMigrationDTO,
                                                     BiConsumer<RecordMapForImport, Map<String, RecordAndStatus<T>>> setterOfRecordMap,
                                                     Function<T, String> keyGetter) throws IOException, ClassNotFoundException {
        String directory = tracker.getTemporaryExtractDirPath();
        List<T> list = readListFromFile(directory, type.getFileName() + ".json", className);
        if(setterOfMigrationDTO != null) {
            setterOfMigrationDTO.accept(migrationDTO, list);
        }
        RecordMapForImport recordMap = tracker.getRecordMapForImport();
        if(recordMap != null && setterOfRecordMap != null && keyGetter != null) {
            setterOfRecordMap.accept(tracker.getRecordMapForImport(), RecordMapForImport.convertToListToRecordMap(list, keyGetter));
        }
    }

    public void populateMigrationDtoFromExtractedFolder(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) throws IOException, ClassNotFoundException {
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GNotificationTemplate, GNotificationTemplate.class, ResultantMigrationDTO::setNotificationTemplateList, RecordMapForImport::setNotificationTemplateMap, NotificationTemplateMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GTaskCode, GTaskCode.class, ResultantMigrationDTO::setgTaskCodeList, RecordMapForImport::setgTaskCodeMap, GTaskCode::getTaskCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GCauseCodes, GCauseCodes.class, ResultantMigrationDTO::setgCauseCodesList, RecordMapForImport::setCauseCodeMap, GCauseCodes::getCauseCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GComplaintCode, GComplaintCode.class, ResultantMigrationDTO::setgComplaintCodeList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GCategory, GCategory.class, ResultantMigrationDTO::setgCategoryList, RecordMapForImport::setCategoryCodeMap, GCategory::getCategory);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GCaCode, GCaCode.class, ResultantMigrationDTO::setgCaCodeList, RecordMapForImport::setCorrectCodeMap, GCaCode::getCorrectCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskPlanTemplateUpper, NcTaskPlanTemplateUpper.class, ResultantMigrationDTO::setNcTaskPlanTemplateUpperList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskPlanTemplateLower, NcTaskPlanTemplateLower.class, ResultantMigrationDTO::setNcTaskPlanTemplateLowerList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GDefectLocation, GDefectLocation.class, ResultantMigrationDTO::setgDefectLocationList, RecordMapForImport::setDefectLocationMap, GDefectLocation::getDefectLocation);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroups, GApprGroups.class, ResultantMigrationDTO::setApprGroupList, RecordMapForImport::setApprovalGroupsMap, GApprGroups::getApprovalGroup);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroupsToLoginRel, GApprGroupsToLoginRel.class, ResultantMigrationDTO::setApprGroupsToLoginRelList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.DmCategory, DmCategory.class, ResultantMigrationDTO::setDmCategoryList, RecordMapForImport::setDmCategoryMap, DmCategoryCodeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.DmProcessReport, DmProcessReport.class, ResultantMigrationDTO::setDmProcessReportList, RecordMapForImport::setDmProcessReportMap, DmProcessReportMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GDefectCodes, GDefectCodes.class, ResultantMigrationDTO::setDefectCodesList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GClassCode, GClassCode.class, ResultantMigrationDTO::setClassCodeList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GAutoLevelMigrationDTO, GAutoLevelMigrationDTO.class, ResultantMigrationDTO::setgAutoLevelList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GSampleLevelMigrationDTO, GSampleLevelMigrationDTO.class, ResultantMigrationDTO::setgSampleLevelList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GAqlSampleMigrationDTO, GAqlSampleMigrationDTO.class, ResultantMigrationDTO::setgAqlSampleList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GSamplePlanMigrationDTO, GSamplePlanMigrationDTO.class, ResultantMigrationDTO::setgSamplePlanList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GOperationStatus, GOperationStatus.class, ResultantMigrationDTO::setgOperationStatusList, RecordMapForImport::setgOperationStatusMap, GOperationStatusMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChSource, ChSource.class, ResultantMigrationDTO::setChSourceCodeList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.SrQICCodes, SrQICCodes.class, ResultantMigrationDTO::setSrQicCodeList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GTaskPlanTemplateUpper, GTaskPlanTemplateUpper.class, ResultantMigrationDTO::setgTaskPlanTemplateUpperList, RecordMapForImport::setgTaskPlanTempMap, GTaskPlanTemplateUpper::getTemplateName);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GProcessCodes, GProcessCodes.class, ResultantMigrationDTO::setgProcessCodesList, RecordMapForImport::setProcessCodesMap, GProcessCodes::getProcessCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GStandardText, GStandardText.class, ResultantMigrationDTO::setgStandardTextList, RecordMapForImport::setStandardTextMap, GStandardText::getShortDesc);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CaTaskPlanTemplateUpper, CaTaskPlanTemplateUpper.class, ResultantMigrationDTO::setCaTaskPlanTemplateUpperList, RecordMapForImport::setCaTaskPlanTempMap, CaTaskPlanTemplateUpper::getTemplateName);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GtToolFamily, GtToolFamily.class, ResultantMigrationDTO::setGtToolFamilyList, RecordMapForImport::setGtToolFamilyMap, GtToolFamilyMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GtStockRoom, GtStockRoom.class, ResultantMigrationDTO::setGtStockRoomList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CaProcessReport, CaProcessReport.class, ResultantMigrationDTO::setCaProcessReportList, RecordMapForImport::setCaProcessReportMap, CaProcessReport::getCaRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.AttachmentRequestDTO, MigrationAttachmentDTO.class, ResultantMigrationDTO::setAttachments, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ApqProcessReport, ApqProcessReport.class, ResultantMigrationDTO::setApqProcessReportList, RecordMapForImport::setApqProcessRptMap, ApqProcessReport::getApqRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GFactoryCode, GFactoryCode.class, ResultantMigrationDTO::setgFactoryCodeList, RecordMapForImport::setFactoryCodeMap, GFactoryCode::getFactoryCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CustomElementDTO, CustomElementDTO.class, ResultantMigrationDTO::setCustomElementsList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.DmType, DmTypeMigrationDTO.class, ResultantMigrationDTO::setDmTypeList, RecordMapForImport::setDmTypeMap, DmTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ApqType, ApqTypeMigrationDTO.class, ResultantMigrationDTO::setApqTypeList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GtType, GtTypeMigrationDTO.class, ResultantMigrationDTO::setGtTypeList, RecordMapForImport::setGtTypeMap, GtTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CaType, CaTypeMigrationDTO.class, ResultantMigrationDTO::setCaTypeList, RecordMapForImport::setCaTypeMap, CaTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.IpType, IpTypeMigrationDTO.class, ResultantMigrationDTO::setIpTypeList, RecordMapForImport::setIpTypeMap, IpTypeMigrationService::getKey);

        System.out.println(migrationDTO);
    }

}
