// LINT_TAG 11E2DB93149E6F15DA679A39AA892DA4C0D091B84E2EE799B0BD0E983F5FD955
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GExportImportLogDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcItemMasterUiConfig;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.CaTypeFactoryCodeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeStdLnRel;
import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.domain.ChProcessReport;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.CmTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.domain.FmeApprovals;
import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GSecToAmType;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSecToApqType;
import com.tiptech.tipqadatamodel.domain.GSecToCaType;
import com.tiptech.tipqadatamodel.domain.GSecToChType;
import com.tiptech.tipqadatamodel.domain.GSecToCmType;
import com.tiptech.tipqadatamodel.domain.GSecToDisCdRel;
import com.tiptech.tipqadatamodel.domain.GSecToDmType;
import com.tiptech.tipqadatamodel.domain.GSecToFmeType;
import com.tiptech.tipqadatamodel.domain.GSecToNcType;
import com.tiptech.tipqadatamodel.domain.GSecToRskType;
import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.MdPwadmin;
import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.dto.AcMenuItemDTO;
import com.tiptech.tipqadatamodel.dto.ApprGroupsOverviewDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseCursorRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeRespListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportBuSettingsRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportImportLogsResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.RefactorBuSettingsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGroupLoginRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDispCdRelDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GApprGroupMigrationDTO;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.GtTypeResponseDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.IpSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.migration.AmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ApqTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.CaTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ChTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.CmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.DmTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.FmeTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GManufacturerMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GSampleLevelMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GSamplePlanMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GtTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ImportConfiguration;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.IpTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.MenuItemAccessMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.MigrationAttachmentDTO;
import com.tiptech.tipqaservices.dto.migration.NcTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.RecordMapForImport;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.RiParameterMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.RskTypeMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.SecurityGroupMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.SkillLevelMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.SrCategoryMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.migration.AcBusinessUnitMigrationService;
import com.tiptech.tipqaservices.service.migration.AcMenuItemAccessMigrationService;
import com.tiptech.tipqaservices.service.migration.AcParameterMigrationService;
import com.tiptech.tipqaservices.service.migration.AcSecurityGroupMigrationService;
import com.tiptech.tipqaservices.service.migration.AmTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.ApprovalGroupMigrationService;
import com.tiptech.tipqaservices.service.migration.ApqTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.AttachmentMigrationService;
import com.tiptech.tipqaservices.service.migration.CaTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.ChTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.CmTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.CustomElementMigrationService;
import com.tiptech.tipqaservices.service.migration.DmCategoryCodeMigrationService;
import com.tiptech.tipqaservices.service.migration.DmProcessReportMigrationService;
import com.tiptech.tipqaservices.service.migration.DmTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.FmeTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.GInspSkillLevelMigrationService;
import com.tiptech.tipqaservices.service.migration.GManufacturerMigrationService;
import com.tiptech.tipqaservices.service.migration.GOperationStatusMigrationService;
import com.tiptech.tipqaservices.service.migration.GSampleLevelMigrationService;
import com.tiptech.tipqaservices.service.migration.GSamplePlanMigrationService;
import com.tiptech.tipqaservices.service.migration.GtToolFamilyMigrationService;
import com.tiptech.tipqaservices.service.migration.GtTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.IpParameterMigrationService;
import com.tiptech.tipqaservices.service.migration.IpTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.NcTypeMigrationService;
import com.tiptech.tipqaservices.service.migration.NotificationTemplateMigrationService;
import com.tiptech.tipqaservices.service.migration.RiParameterMigrationService;
import com.tiptech.tipqaservices.service.migration.SnParametersMigrationService;
import com.tiptech.tipqaservices.service.migration.SpcParameterMigrationService;
import com.tiptech.tipqaservices.service.migration.SrCategoryMigrationService;
import com.tiptech.tipqaservices.service.migration.TcmParameterMigrationService;
import com.tiptech.tipqaservices.service.migration.TmParameterMigrationService;
import org.apache.commons.beanutils.PropertyUtils;
import org.apache.commons.io.FileUtils;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.ServletContext;
import java.beans.PropertyDescriptor;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.function.BiConsumer;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.FileUtils.readListFromFile;
import static com.tiptech.tipqadatamodel.util.FileUtils.readObjFromFile;
import static com.tiptech.tipqadatamodel.util.FileUtils.writeNonEmptyListAsJsonFile;
import static com.tiptech.tipqadatamodel.util.FileUtils.writeObjectAsJsonFile;
import static com.tiptech.tipqaservices.service.ReportService.convertToZipIncludingSubFolders;
import static com.tiptech.tipqaservices.service.ReportService.logger;
import static java.util.Objects.isNull;

@Service(value = "ImportExportBuSettingsService")
@Scope("singleton")
public class ImportExportBuSettingsService {

    @Autowired
    private ServletContext context;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private UserInfo userInfo;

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
    private FmeTypeService fmeTypeService;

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

    @Autowired
    private AmTypeMigrationService amTypeMigrationService;

    @Autowired
    private ChTypeMigrationService chTypeMigrationService;

    @Autowired
    private NcTypeMigrationService ncTypeMigrationService;

    @Autowired
    private AcParameterMigrationService acParameterMigrationService;

    @Autowired
    private TmParameterMigrationService tmParameterMigrationService;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private TcmParameterMigrationService tcmParameterMigrationService;

    @Autowired
    private FmeTypeMigrationService fmeTypeMigrationService;

    @Autowired
    private RiParameterMigrationService riParameterMigrationService;

    @Autowired
    private SrCategoryMigrationService srCategoryMigrationService;

    @Autowired
    private CmTypeMigrationService cmTypeMigrationService;

    @Autowired
    private AcBusinessUnitMigrationService acBusinessUnitMigrationService;

    @Autowired
    private IpParameterMigrationService ipParameterMigrationService;

    @Autowired
    private SnParametersMigrationService snParametersMigrationService;

    @Autowired
    private SpcParameterMigrationService spcParameterMigrationService;

    @Autowired
    private GExportImportLogDAO exportImportLogDAO;

    @Autowired
    private RskTypeMigrationService rskTypeMigrationService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ApprovalGroupMigrationService approvalGroupMigrationService;

    @Autowired
    private AcSecurityGroupMigrationService acSecurityGroupMigrationService;

    @Autowired
    private AcMenuItemAccessMigrationService acMenuItemAccessMigrationService;

    public ExportTypeListResponseDTO getExportTypeLists(BaseRequestDTO request) {
        ExportTypeListResponseDTO responseDTO = new ExportTypeListResponseDTO();

        responseDTO.setAmTypeList(getExportAmTypeList(request));
        responseDTO.setApqTypeList(getExportApqTypeList(request));
        responseDTO.setCaTypeList(getExportCaTypeList(request));
        responseDTO.setChTypeList(getExportChTypeList(request));
        responseDTO.setDmTypeList(getExportDmTypeList(request));
        responseDTO.setGtTypeList(getExportGtTypeList(request));
        responseDTO.setIpTypeList(getExportIpTypeList());
        responseDTO.setNcTypeList(getExportNcTypeList(request));
        responseDTO.setFmeTypeList(getExportFmeTypeList(request));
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

    private List<String> getExportIpTypeList() {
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

    private List<String> getExportFmeTypeList(BaseRequestDTO request) {
        FmeTypeResponseDTO fmeTypeResponseDTO = fmeTypeService.getFmeTypeList(request);
        List<String> response = fmeTypeResponseDTO.getFmeTypeList().stream()
                .map(FmeType::getType)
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

    private void exportDataFromDbToMigrationDto(ResultantMigrationDTO migrationDTO, ExportTracker exportTracker) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(exportTracker.getBusinessUnit());
        dmTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getDmTypeList()),
                businessUnitList
        );
        apqTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getApqTypeList()),
                businessUnitList
        );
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
                businessUnitList
        );
        amTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getAmTypeList()),
                businessUnitList
        );
        chTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getChTypeList()),
                businessUnitList
        );
        ncTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getNcTypeList()),
                businessUnitList
        );
        fmeTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getFmeTypeList()),
                businessUnitList
        );
        srCategoryMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getSrCategoryList()),
                businessUnitList
        );
        acParameterMigrationService.exportSingleRecord(migrationDTO, exportTracker);
        tmParameterMigrationService.exportSingleRecord(migrationDTO, exportTracker);
        tcmParameterMigrationService.exportSingleRecord(migrationDTO, exportTracker, businessUnitList);
        riParameterMigrationService.exportSingleRecord(migrationDTO, exportTracker, businessUnitList);
        ipParameterMigrationService.exportSingleRecord(migrationDTO, exportTracker, businessUnitList);
        snParametersMigrationService.exportSingleRecord(migrationDTO, exportTracker, businessUnitList);
        spcParameterMigrationService.exportSingleRecord(migrationDTO, exportTracker);
        rskTypeMigrationService.exportBatch(migrationDTO,
                exportTracker,
                new HashSet<>(exportTracker.getRequestParams().getRskTypeList()),
                businessUnitList
        );
    }

    private BaseDTO importDataFromMigrationDtoToDb(ResultantMigrationDTO migrationDTO, ImportTracker importTracker) {
        BaseDTO response;
        setLoginIdMapInImportTracker(importTracker, importTracker.getConfiguration().getBusinessUnitList());
        dmTypeMigrationService.importAllDmType(importTracker, migrationDTO);
        apqTypeMigrationService.importBatch(importTracker, migrationDTO);
        gtTypeMigrationService.importAllFromResultantMigrationDTO(importTracker, migrationDTO);
        ipTypeMigrationService.importAllFromResultantMigrationDTO(importTracker, migrationDTO);
        caTypeMigrationService.importBatch(importTracker, migrationDTO);
        amTypeMigrationService.importBatch(importTracker, migrationDTO);
        chTypeMigrationService.importBatch(importTracker, migrationDTO);
        response = ncTypeMigrationService.importBatch(importTracker, migrationDTO);
        acParameterMigrationService.importSingleRecord(importTracker, migrationDTO);
        tmParameterMigrationService.importSingleRecord(importTracker, migrationDTO);
        tcmParameterMigrationService.importSingleRecord(importTracker, migrationDTO);
        fmeTypeMigrationService.importBatch(importTracker, migrationDTO);
        riParameterMigrationService.importSingleRecord(importTracker, migrationDTO);
        srCategoryMigrationService.importBatch(importTracker, migrationDTO);
        ipParameterMigrationService.importSingleRecord(importTracker, migrationDTO);
        snParametersMigrationService.importSingleRecord(importTracker, migrationDTO);
        spcParameterMigrationService.importSingleRecord(importTracker, migrationDTO);
        rskTypeMigrationService.importBatch(importTracker, migrationDTO);
        return response;
    }

    public byte[] exportBuSettings(ExportBuSettingsRequestDTO req) throws Exception {
        ExportTracker tracker = new ExportTracker(exportImportLogDAO, dateUtils, req.getBusinessUnit());
        tracker.setRequestParams(req);
        tracker.setParentDirPath(getParentDirForMigration());
        tracker.setTemporaryZipDirPath(getTemporaryFolderNameForBuSettings(tracker.getBusinessUnit(), tracker.getParentDirPath(), true));

        File parentDir = new File(tracker.getParentDirPath());
        File zipDir = new File(tracker.getTemporaryZipDirPath());
        byte[] zipByteArr;
        tracker.logStart(userInfo.getLoginId(), userInfo.getFirstName(), userInfo.getLastName());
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
            } catch (Exception ex) {
                tracker.getMigrationLoggerService().exception("An exception occurred while preparing data from db for export.", ex);
                throw ex;
            } finally {
                cleanupTemporaryMigrationFiles(tracker, zipDir, zipFile);
            }
        } else {
            tracker.getMigrationLoggerService().exception("No write permission on path " + parentDir.getAbsolutePath() + ".", null);
            tracker.logComplete();
            throw new IOException("No write permission");
        }
        return zipByteArr;
    }

    private void cleanupTemporaryMigrationFiles(ExportTracker tracker, File zipDir, File zipFile) {
        try {
            if (zipDir.exists()) {
                FileUtils.forceDelete(zipDir);
            }
            if (zipFile != null && zipFile.exists()) {
                FileUtils.forceDelete(zipFile);
            }
        } catch (Exception ex) {
            tracker.getMigrationLoggerService().exception("An exception occurred while deleting temporary directories.", ex);
        }
        tracker.logComplete();
    }

    public BaseDTO importBuSettings(MultipartFile file, ImportConfiguration importConfiguration) throws IOException {
        BaseDTO response = new BaseDTO();
        importConfiguration.setBusinessUnit(userInfo.getBusinessUnit());
        importConfiguration.setBusinessUnitList(businessUnitService.getBusinessUnitList(importConfiguration.getBusinessUnit()));
        ImportTracker importTracker = new ImportTracker(exportImportLogDAO, dateUtils, userInfo.getBusinessUnit());
        importTracker.setConfiguration(importConfiguration);
        String parentDirPath = getParentDirForMigration();
        importTracker.setTemporaryExtractDirPath(getTemporaryFolderNameForBuSettings(importConfiguration.getBusinessUnit(),
                parentDirPath, false));

        File parentDir = new File(parentDirPath);
        File extractDir = new File(importTracker.getTemporaryExtractDirPath());
        importTracker.logStart(userInfo.getLoginId(), userInfo.getFirstName(), userInfo.getLastName());
        if(parentDir.exists() && parentDir.canWrite() && extractDir.mkdirs()) {
            try {
                com.tiptech.tipqadatamodel.util.FileUtils.unzip(file, importTracker.getTemporaryExtractDirPath());
                ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
                populateMigrationDtoFromExtractedFolder(importTracker, migrationDTO);
                AttachmentMigrationService.populateAttachmentGrpMapForImport(importTracker, migrationDTO);
                response = importDataFromMigrationDtoToDb(migrationDTO, importTracker);
            } catch (IOException | ClassNotFoundException e) {
                importTracker.getMigrationLoggerService().exception("Cannot Extract / Read / Parse files.", e);
            } finally {
                // delete the temporary directory
                importTracker.logComplete();
                if(extractDir.exists()) {
                    FileUtils.forceDelete(extractDir);
                }
            }
        } else {
            importTracker.getMigrationLoggerService().exception("No write permission on path " + parentDir.getAbsolutePath() + ".", null);
            importTracker.logComplete();
            throw new IOException("No write permission");
        }
        return response;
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

    private String getTemporaryFolderNameForReadableSetups(String parentDir) {
        String subFolderForReadableSetups = parentDir + File.separator + "Readable Setups";
        return  subFolderForReadableSetups;
    }

    private void exportFilesIntoZip(String absolutePath, ResultantMigrationDTO migrationDTO) throws IOException {
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNotificationTemplateList(), MigrationEnums.BU_MIGRATION_OBJECTS.GNotificationTemplate.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgTaskCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GTaskCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgCauseCodesList(), MigrationEnums.BU_MIGRATION_OBJECTS.GCauseCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgComplaintCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GComplaintCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgCategoryList(), MigrationEnums.BU_MIGRATION_OBJECTS.GCategory.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgCaCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GCaCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNcTaskPlanTemplateUpperList(), MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskPlanTemplateUpper.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgDefectLocationList(), MigrationEnums.BU_MIGRATION_OBJECTS.GDefectLocation.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getApprGroupList(), MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroups.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getApprGroupsToLoginRelList(), MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroupsToLoginRel.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getDmCategoryList(), MigrationEnums.BU_MIGRATION_OBJECTS.DmCategory.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getDmProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.DmProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getDefectCodesList(), MigrationEnums.BU_MIGRATION_OBJECTS.GDefectCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getClassCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GClassCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgAutoLevelList(), MigrationEnums.BU_MIGRATION_OBJECTS.GAutoLevel.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgSampleLevelList(), MigrationEnums.BU_MIGRATION_OBJECTS.GSampleLevelMigrationDTO.getFileName());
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
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getSupplierStatusList(), MigrationEnums.BU_MIGRATION_OBJECTS.SrValidStatus.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getAmTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.AmType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getChCustomerTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.ChCustomerType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getChEventLocationList(), MigrationEnums.BU_MIGRATION_OBJECTS.ChEventLocation.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getChProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.ChProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getChProductGroupList(), MigrationEnums.BU_MIGRATION_OBJECTS.ChProductGroup.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getChProductSubgroupList(), MigrationEnums.BU_MIGRATION_OBJECTS.ChProductSubgroup.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgDispCodesList(), MigrationEnums.BU_MIGRATION_OBJECTS.GDispCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgProgramCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GProgramCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgLocationCodesList(), MigrationEnums.BU_MIGRATION_OBJECTS.GLocationCodes.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgStandardDispList(), MigrationEnums.BU_MIGRATION_OBJECTS.GStandardDisp.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNcProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.NcProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getFmeProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.FmeProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNcTaskCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getTmTrainingTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.TmTrainingType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getSkillClassList(), MigrationEnums.BU_MIGRATION_OBJECTS.GInspSkillClass.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getSkillLevelList(), MigrationEnums.BU_MIGRATION_OBJECTS.SkillLevelMigrationDTO.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getTmTrainingMethodList(), MigrationEnums.BU_MIGRATION_OBJECTS.TmTrainingMethod.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getTmRoomSetupList(), MigrationEnums.BU_MIGRATION_OBJECTS.TmRoomSetup.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getTmCourseTemplatesList(), MigrationEnums.BU_MIGRATION_OBJECTS.TmCourseTemplates.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getTmSurveyFreqList(), MigrationEnums.BU_MIGRATION_OBJECTS.TmSurveyFreq.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getChTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.ChType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getgManufacturerList(), MigrationEnums.BU_MIGRATION_OBJECTS.GManufacturer.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getCountryCodeList(), MigrationEnums.BU_MIGRATION_OBJECTS.GCountryCode.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getNcTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.NcType.getFileName());
        writeObjectAsJsonFile(absolutePath, migrationDTO.getAcParameters(), MigrationEnums.BU_MIGRATION_OBJECTS.AcParameters.getFileName());
        writeObjectAsJsonFile(absolutePath, migrationDTO.getTmParameters(), MigrationEnums.BU_MIGRATION_OBJECTS.TmParameters.getFileName());
        writeObjectAsJsonFile(absolutePath, migrationDTO.getTcmParameters(), MigrationEnums.BU_MIGRATION_OBJECTS.TcmParameters.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getFmeTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.FmeType.getFileName());
        writeObjectAsJsonFile(absolutePath, migrationDTO.getRiParameters(), MigrationEnums.BU_MIGRATION_OBJECTS.RiParameters.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getSrCategoryList(), MigrationEnums.BU_MIGRATION_OBJECTS.SrCategory.getFileName());
        writeObjectAsJsonFile(absolutePath, migrationDTO.getIpParameters(), MigrationEnums.BU_MIGRATION_OBJECTS.IpParameters.getFileName());
        writeObjectAsJsonFile(absolutePath, migrationDTO.getSnSetup(), MigrationEnums.BU_MIGRATION_OBJECTS.SnParameters.getFileName());
        writeObjectAsJsonFile(absolutePath, migrationDTO.getSpcParameters(), MigrationEnums.BU_MIGRATION_OBJECTS.SpcParameters.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getRskProcessReportList(), MigrationEnums.BU_MIGRATION_OBJECTS.RskProcessReport.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getRskTypeList(), MigrationEnums.BU_MIGRATION_OBJECTS.RskType.getFileName());
        writeNonEmptyListAsJsonFile(absolutePath, migrationDTO.getRskPotAreaOfImpactsList(), MigrationEnums.BU_MIGRATION_OBJECTS.RskPotAreaOfImpact.getFileName());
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

    private <T> void setMigrationObjectForImport(ResultantMigrationDTO migrationDTO,
                                                     ImportTracker tracker,
                                                     MigrationEnums.BU_MIGRATION_OBJECTS type,
                                                     Class<T> className,
                                                     BiConsumer<ResultantMigrationDTO, T> setterOfMigrationDTO,
                                                     BiConsumer<RecordMapForImport, Map<String, RecordAndStatus<T>>> setterOfRecordMap,
                                                     Function<T, String> keyGetter) throws IOException, ClassNotFoundException {
        String directory = tracker.getTemporaryExtractDirPath();
        T obj = readObjFromFile(directory, type.getFileName() + ".json", className);
        if(setterOfMigrationDTO != null) {
            setterOfMigrationDTO.accept(migrationDTO, obj);
        }
        RecordMapForImport recordMap = tracker.getRecordMapForImport();
        if(recordMap != null && setterOfRecordMap != null && keyGetter != null) {
            setterOfRecordMap.accept(tracker.getRecordMapForImport(), RecordMapForImport.convertToObjtToRecordMap(obj, keyGetter));
        }
    }

    public void populateMigrationDtoFromExtractedFolder(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) throws IOException, ClassNotFoundException {
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GNotificationTemplate, GNotificationTemplate.class, ResultantMigrationDTO::setNotificationTemplateList, RecordMapForImport::setNotificationTemplateMap, NotificationTemplateMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GTaskCode, GTaskCode.class, ResultantMigrationDTO::setgTaskCodeList, RecordMapForImport::setgTaskCodeMap, GTaskCode::getTaskCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GCauseCodes, GCauseCodes.class, ResultantMigrationDTO::setgCauseCodesList, RecordMapForImport::setCauseCodeMap, GCauseCodes::getCauseCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GComplaintCode, GComplaintCode.class, ResultantMigrationDTO::setgComplaintCodeList, RecordMapForImport::setComplaintCodeMap, GComplaintCode::getComplaintCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GCategory, GCategory.class, ResultantMigrationDTO::setgCategoryList, RecordMapForImport::setCategoryCodeMap, GCategory::getCategory);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GCaCode, GCaCode.class, ResultantMigrationDTO::setgCaCodeList, RecordMapForImport::setCorrectCodeMap, GCaCode::getCorrectCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskPlanTemplateUpper, NcTaskPlanTemplateUpper.class, ResultantMigrationDTO::setNcTaskPlanTemplateUpperList, RecordMapForImport::setNcTaskPlanMap, NcTaskPlanTemplateUpper::getTemplateName);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GDefectLocation, GDefectLocation.class, ResultantMigrationDTO::setgDefectLocationList, RecordMapForImport::setDefectLocationMap, GDefectLocation::getDefectLocation);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroups, GApprGroups.class, ResultantMigrationDTO::setApprGroupList, RecordMapForImport::setApprovalGroupsMap, GApprGroups::getApprovalGroup);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GApprGroupsToLoginRel, GApprGroupsToLoginRel.class, ResultantMigrationDTO::setApprGroupsToLoginRelList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.DmCategory, DmCategory.class, ResultantMigrationDTO::setDmCategoryList, RecordMapForImport::setDmCategoryMap, DmCategoryCodeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.DmProcessReport, DmProcessReport.class, ResultantMigrationDTO::setDmProcessReportList, RecordMapForImport::setDmProcessReportMap, DmProcessReportMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GDefectCodes, GDefectCodes.class, ResultantMigrationDTO::setDefectCodesList, RecordMapForImport::setDefectCodesMap, GDefectCodes::getDefectCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GClassCode, GClassCode.class, ResultantMigrationDTO::setClassCodeList, RecordMapForImport::setClassCodeMap, GClassCode::getClassification);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GAutoLevel, GAutoLevel.class, ResultantMigrationDTO::setgAutoLevelList, RecordMapForImport::setgAutoLevelMap, GAutoLevel::getAutoLevel);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GSampleLevelMigrationDTO, GSampleLevelMigrationDTO.class, ResultantMigrationDTO::setgSampleLevelList, RecordMapForImport::setgSampleLevelMap, GSampleLevelMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GSamplePlanMigrationDTO, GSamplePlanMigrationDTO.class, ResultantMigrationDTO::setgSamplePlanList, RecordMapForImport::setgSamplePlanMap, GSamplePlanMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GOperationStatus, GOperationStatus.class, ResultantMigrationDTO::setgOperationStatusList, RecordMapForImport::setgOperationStatusMap, GOperationStatusMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChSource, ChSource.class, ResultantMigrationDTO::setChSourceCodeList, RecordMapForImport::setChSourceMap, ChSource::getSourceCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.SrQICCodes, SrQICCodes.class, ResultantMigrationDTO::setSrQicCodeList, RecordMapForImport::setSrQicCodesMap, SrQICCodes::getQicCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GTaskPlanTemplateUpper, GTaskPlanTemplateUpper.class, ResultantMigrationDTO::setgTaskPlanTemplateUpperList, RecordMapForImport::setgTaskPlanTempMap, GTaskPlanTemplateUpper::getTemplateName);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GProcessCodes, GProcessCodes.class, ResultantMigrationDTO::setgProcessCodesList, RecordMapForImport::setProcessCodesMap, GProcessCodes::getProcessCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GStandardText, GStandardText.class, ResultantMigrationDTO::setgStandardTextList, RecordMapForImport::setStandardTextMap, GStandardText::getShortDesc);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CaTaskPlanTemplateUpper, CaTaskPlanTemplateUpper.class, ResultantMigrationDTO::setCaTaskPlanTemplateUpperList, RecordMapForImport::setCaTaskPlanTempMap, CaTaskPlanTemplateUpper::getTemplateName);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GtToolFamily, GtToolFamily.class, ResultantMigrationDTO::setGtToolFamilyList, RecordMapForImport::setGtToolFamilyMap, GtToolFamilyMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GtStockRoom, GtStockRoom.class, ResultantMigrationDTO::setGtStockRoomList, RecordMapForImport::setGtStockRoomMap, GtStockRoom::getStockRoom);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CaProcessReport, CaProcessReport.class, ResultantMigrationDTO::setCaProcessReportList, RecordMapForImport::setCaProcessReportMap, CaProcessReport::getCaRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.AttachmentRequestDTO, MigrationAttachmentDTO.class, ResultantMigrationDTO::setAttachments, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ApqProcessReport, ApqProcessReport.class, ResultantMigrationDTO::setApqProcessReportList, RecordMapForImport::setApqProcessRptMap, ApqProcessReport::getApqRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GFactoryCode, GFactoryCode.class, ResultantMigrationDTO::setgFactoryCodeList, RecordMapForImport::setFactoryCodeMap, GFactoryCode::getFactoryCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CustomElementDTO, CustomElementDTO.class, ResultantMigrationDTO::setCustomElementsList, RecordMapForImport::setCustomElementMap, CustomElementMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.DmType, DmTypeMigrationDTO.class, ResultantMigrationDTO::setDmTypeList, RecordMapForImport::setDmTypeMap, DmTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ApqType, ApqTypeMigrationDTO.class, ResultantMigrationDTO::setApqTypeList, null, null);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GtType, GtTypeMigrationDTO.class, ResultantMigrationDTO::setGtTypeList, RecordMapForImport::setGtTypeMap, GtTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.CaType, CaTypeMigrationDTO.class, ResultantMigrationDTO::setCaTypeList, RecordMapForImport::setCaTypeMap, CaTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.IpType, IpTypeMigrationDTO.class, ResultantMigrationDTO::setIpTypeList, RecordMapForImport::setIpTypeMap, IpTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.SrValidStatus, SrValidStatus.class, ResultantMigrationDTO::setSupplierStatusList, RecordMapForImport::setSupplierStatusMap, SrValidStatus::getSupplierStatus);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.AmType, AmTypeMigrationDTO.class, ResultantMigrationDTO::setAmTypeList, RecordMapForImport::setAmTypeMap, AmTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChCustomerType, ChCustomerType.class, ResultantMigrationDTO::setChCustomerTypeList, RecordMapForImport::setChCustomerTypeMap, ChCustomerType::getCustomerType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChEventLocation, ChEventLocation.class, ResultantMigrationDTO::setChEventLocationList, RecordMapForImport::setChEventLocationMap, ChEventLocation::getEventLocation);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChProcessReport, ChProcessReport.class, ResultantMigrationDTO::setChProcessReportList, RecordMapForImport::setChProcessReportMap, ChProcessReport::getChRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChProductGroup, ChProductGroup.class, ResultantMigrationDTO::setChProductGroupList, RecordMapForImport::setChProductGroupMap, ChProductGroup::getProductGroup);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChProductSubgroup, ChProductSubgroup.class, ResultantMigrationDTO::setChProductSubgroupList, RecordMapForImport::setChProductSubgroupMap, ChProductSubgroup::getProductSubgroup);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GDispCodes, GDispCodes.class, ResultantMigrationDTO::setgDispCodesList, RecordMapForImport::setDispCodesMap, GDispCodes::getDisCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GProgramCode, GProgramCode.class, ResultantMigrationDTO::setgProgramCodeList, RecordMapForImport::setProgramCodeMap, GProgramCode::getProgramCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GLocationCodes, GLocationCodes.class, ResultantMigrationDTO::setgLocationCodesList, RecordMapForImport::setLocationCodeMap, GLocationCodes::getLocateCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GStandardDisp, GStandardDisp.class, ResultantMigrationDTO::setgStandardDispList, RecordMapForImport::setStandardDispMap, GStandardDisp::getShortDesc);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.NcProcessReport, NcProcessReport.class, ResultantMigrationDTO::setNcProcessReportList, RecordMapForImport::setNcProcessReportMap, NcProcessReport::getNcRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.FmeProcessReport, FmeProcessReport.class, ResultantMigrationDTO::setFmeProcessReportList, RecordMapForImport::setFmeProcessReportMap, FmeProcessReport::getFmeRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.NcTaskCode, NcTaskCode.class, ResultantMigrationDTO::setNcTaskCodeList, RecordMapForImport::setNcTaskCodeMap, NcTaskCode::getTaskCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.TmTrainingType, TmTrainingType.class, ResultantMigrationDTO::setTmTrainingTypeList, RecordMapForImport::setTrainingTypeMap, TmTrainingType::getTrainingType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GInspSkillClass, GInspSkillClass.class, ResultantMigrationDTO::setSkillClassList, RecordMapForImport::setSkillClassMap, GInspSkillClass::getSkillClass);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.SkillLevelMigrationDTO, SkillLevelMigrationDTO.class, ResultantMigrationDTO::setSkillLevelList, RecordMapForImport::setSkillLevelMap, GInspSkillLevelMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.TmTrainingMethod, TmTrainingMethod.class, ResultantMigrationDTO::setTmTrainingMethodList, RecordMapForImport::setTrainingMethodMap, TmTrainingMethod::getTrainingMethod);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.TmRoomSetup, TmRoomSetup.class, ResultantMigrationDTO::setTmRoomSetupList, RecordMapForImport::setRoomSetupMap, TmRoomSetup::getRoomSetup);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.TmCourseTemplates, TmCourseTemplates.class, ResultantMigrationDTO::setTmCourseTemplatesList, RecordMapForImport::setCourseTemplatesMap, TmCourseTemplates::getCourseId);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.TmSurveyFreq, TmSurveyFreq.class, ResultantMigrationDTO::setTmSurveyFreqList, RecordMapForImport::setSurveyFreqMap, TmSurveyFreq::getSurveyFreq);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.ChType, ChTypeMigrationDTO.class, ResultantMigrationDTO::setChTypeList, RecordMapForImport::setChTypeMap, ChTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GManufacturer, GManufacturerMigrationDTO.class, ResultantMigrationDTO::setgManufacturerList, RecordMapForImport::setManufacturerMap, GManufacturerMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.GCountryCode, GCountryCode.class, ResultantMigrationDTO::setCountryCodeList, RecordMapForImport::setCountryCodeMap, GCountryCode::getCountryCode);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.NcType, NcTypeMigrationDTO.class, ResultantMigrationDTO::setNcTypeList, RecordMapForImport::setNcTypeMap, NcTypeMigrationService::getKey);
        setMigrationObjectForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.AcParameters, GSetupDTO.class, ResultantMigrationDTO::setAcParameters, RecordMapForImport::setgSetupTypeMap, AcParameterMigrationService::getKey);
        setMigrationObjectForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.TmParameters, TmSetup.class, ResultantMigrationDTO::setTmParameters, RecordMapForImport::setTmParameterMap, TmParameterMigrationService::getKey);
        setMigrationObjectForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.TcmParameters, SaveImSetupRequestDTO.class, ResultantMigrationDTO::setTcmParameters, RecordMapForImport::setTcmParameterMap, TcmParameterMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.FmeType, FmeTypeMigrationDTO.class, ResultantMigrationDTO::setFmeTypeList, RecordMapForImport::setFmeTypeMap, FmeTypeMigrationService::getKey);
        setMigrationObjectForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.RiParameters, RiParameterMigrationDTO.class, ResultantMigrationDTO::setRiParameters, RecordMapForImport::setRiParameterMap, RiParameterMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.SrCategory, SrCategoryMigrationDTO.class, ResultantMigrationDTO::setSrCategoryList, RecordMapForImport::setSrCategoryMap, SrCategoryMigrationService::getKey);
        setMigrationObjectForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.IpParameters, IpSetupUpdateRequestDTO.class, ResultantMigrationDTO::setIpParameters, RecordMapForImport::setIpParameterMap, IpParameterMigrationService::getKey);
        setMigrationObjectForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.SnParameters, SnSetupDTO.class, ResultantMigrationDTO::setSnSetup, RecordMapForImport::setSnSetupMap, SnParametersMigrationService::getKey);
        setMigrationObjectForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.SpcParameters, SpcSetupDTO.class, ResultantMigrationDTO::setSpcParameters, RecordMapForImport::setSpcParameterMap, SpcParameterMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.RskType, RskTypeMigrationDTO.class, ResultantMigrationDTO::setRskTypeList, RecordMapForImport::setRskTypeMap, RskTypeMigrationService::getKey);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.RskProcessReport, RskProcessReport.class, ResultantMigrationDTO::setRskProcessReportList, RecordMapForImport::setRskProcessReportMap, RskProcessReport::getRskRptType);
        setMigrationObjectListForImport(migrationDTO, importTracker, MigrationEnums.BU_MIGRATION_OBJECTS.RskPotAreaOfImpact, RskPotAreaOfImpact.class, ResultantMigrationDTO::setRskPotAreaOfImpactsList, RecordMapForImport::setRskPotAreaOfImpactMap, RskPotAreaOfImpact::getPotAreaOfImpactName);
    }

    private void setLoginIdMapInImportTracker(ImportTracker importTracker, List<String> businesssUnitList) {
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<FindFormLoginIdDTO> loginIdList = userDAO.getLoginIdList(new FindFormLoginIdRequestDTO(), businesssUnitList, activeBySiteCode);
        if (loginIdList != null) {
            importTracker.setLoginIdMap(ListUtils.listToMap(loginIdList, FindFormLoginIdDTO::getLoginId));
        }
    }

    public ExportImportLogsResponseDTO getExportImportLogs(BaseCursorRequestDTO request) throws SQLException, IOException {
        ExportImportLogsResponseDTO responseDTO = new ExportImportLogsResponseDTO();
        responseDTO.setLogs(exportImportLogDAO.getExportImportLogs(request.getBusinessUnit(), request.getSkipRows(), request.getTakeRows()));
        if(request.getRequireTotalCount()) {
            responseDTO.setTotalCount(exportImportLogDAO.getLogCount(request.getBusinessUnit()));
        }
        return responseDTO;
    }

    public Pair<String, byte[]> exportReadableSettings(RefactorBuSettingsRequestDTO req) throws Exception {
        ExportTracker tracker = new ExportTracker(exportImportLogDAO, dateUtils, req.getBusinessUnit());
        tracker.setRequestParams(req.getExportReqDTO());
        tracker.setParentDirPath(getParentDirForMigration());
        tracker.setTemporaryZipDirPath(getTemporaryFolderNameForReadableSetups(tracker.getParentDirPath()));
        Pair<String, byte[]> exportData = new Pair<>("", new byte[0]);
        File parentDir = new File(tracker.getParentDirPath());
        File zipDir = new File(tracker.getTemporaryZipDirPath());
        if (!zipDir.exists()) {
            zipDir.mkdirs();
        }

        if (zipDir.canWrite() && parentDir.exists() && parentDir.canWrite()) {
            switch (req.getModule()) {
                case "APQ":
                    exportData = getAPQTypeSetups(req, tracker);
                    break;
                case "DM":
                    exportData = getDMTypeSetups(req, tracker);
                    break;
                case "CA":
                    exportData = getCATypeSetups(req, tracker);
                    break;
                case "CH":
                    exportData = getCHTypeSetups(req, tracker);
                    break;
                case "NC":
                    exportData = getNCTypeSetups(req, tracker);
                    break;
                case "FME":
                    exportData = getFMETypeSetups(req, tracker);
                    break;
                case "SR":
                    exportData = getSRCategorySetups(req, tracker);
                    break;
                case "CM":
                    exportData = getCMTypeSetups(req, tracker);
                    break;
                case "RSK":
                    exportData = getRSKTypeSetups(req, tracker);
                    break;
                case "GT":
                    exportData = getGTTypeSetups(req, tracker);
                    break;
                case "IP_TYPE":
                    exportData = getIPTypeSetups(req, tracker);
                    break;
                case "AM":
                    exportData = getAMTypeSetups(req, tracker);
                    break;
                case "AC_BU":
                    exportData = getACBusinessUnitSetups(req, tracker);
                    break;
                case "IP_GLOBAL":
                    exportData = getIpGlobalParameterSetups(req, tracker);
                    break;
                case "SN":
                    exportData = getSnParameterSetups(req, tracker);
                    break;
                case "RI":
                    exportData = getRiParameterSetups(req, tracker);
                    break;
                case "TCM":
                    exportData = getTcmParameterSetups(req, tracker);
                    break;
                case "TM":
                    exportData = getTmParameterSetups(req, tracker);
                    break;
                case "SPC":
                    exportData = getSpcParameterSetups(req, tracker);
                    break;
                case "AC_GLOBAL":
                    exportData = getAcGlobalParameters(req, tracker);
                    break;
                case "AC_APPR":
                    exportData = getAcApprovalGroups(req, tracker);
                    break;
                case "SEC_GRP":
                    exportData = getSecurityGroups(req, tracker);
                    break;
                case "MENU_ITEM_ACCESS":
                    exportData = getMenuItemAccess(req, tracker);
                    break;
                default:
                    logger.info("No module found");
            }
        }
        return exportData;
    }

    public Pair<String, byte[]> getAPQTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        apqTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getApqTypeList()),
                businessUnitList, true);

        List<ApqTypeMigrationDTO> apqTypeList = migrationDTO.getApqTypeList();
        String fileLocation = null;
        String fileName = null;

        for (ApqTypeMigrationDTO apqTypeDTO : apqTypeList) {
            Workbook workbook = new XSSFWorkbook();

            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "apqTypePk");

            populateSheetWithData(workbook, "APQ Type", apqTypeDTO.getApqType(), ignoreProperties);
            ignoreProperties = Arrays.asList("apqApprovalsPk");
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(apqTypeDTO.getApqApprovals(), ApqApprovals.class), ignoreProperties);
            ignoreProperties = Arrays.asList("apqTypeTaskPlanTmpltPk");
            populateSheetWithDataList(workbook, "Task Plan Template List", getRelationDataArray(apqTypeDTO.getApqTaskPlanTmpltList(), ApqTaskPlanTmplt.class), ignoreProperties);
            ignoreProperties = Arrays.asList("apqTypeRptTypeRelPk");
            populateSheetWithDataList(workbook, "Report Type", getRelationDataArray(apqTypeDTO.getApqTypeRptTypeRelList(), ApqTypeRptTypeRel.class), ignoreProperties);

            ApqType apqType = apqTypeDTO.getApqType();
            fileName = getReadableSetupFileName("APQ", apqType.getType(), apqType.getTypeDesc(),
                    Long.valueOf(apqType.getTypeRev()).toString(), apqType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (apqTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("APQ", req.getType());
        }

        return getByteArrayOfReadableSetups(apqTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getDMTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        dmTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getDmTypeList()),
                businessUnitList, true);

        List<DmTypeMigrationDTO> dmTypeList = migrationDTO.getDmTypeList();
        String fileLocation = null;
        String fileName = null;

        for (DmTypeMigrationDTO dto : dmTypeList) {
            Workbook workbook = new XSSFWorkbook();

            String[] extIgnoreProps = {"dmType", "businessUnit", "dmTypePk", "dmTypeCode"};
            PropertyHelper.copyProperties(dto.getDmType().getDmTypeExt(), dto.getDmType(), extIgnoreProps);

            populateSheetWithData(workbook, "DM Type", dto.getDmType(), new ArrayList<>(Arrays.asList("dmTypePk", "dmTypeExt", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(dto.getDmTypeToAprovalsList(), DmTypeToAprovals.class), new ArrayList<>(Arrays.asList("dmTypeToAprovalsPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Category List", getRelationDataArray(dto.getDmTypeToCatRelList(), DmTypeToCatRel.class), new ArrayList<>(Arrays.asList("dmTypeToCatRelPk", "attachmentGrp")));

            DmType dmType = dto.getDmType();
            fileName = getReadableSetupFileName("DM", dmType.getDmTypeCode(), dmType.getTypeDesc(),
                    Long.valueOf(dmType.getRevision()).toString(), dmType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (dmTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("DM", req.getType());
        }

        return getByteArrayOfReadableSetups(dmTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getCATypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        caTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getCaTypeList()),
                businessUnitList, true);

        List<CaTypeMigrationDTO> caTypeList = migrationDTO.getCaTypeList();
        String fileLocation = null;
        String fileName = null;

        for (CaTypeMigrationDTO dto : caTypeList) {
            Workbook workbook = new XSSFWorkbook();
//            getRelationDataArray(dto.getCaTypeApprovalsList(), CaApprovals.class)
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "caTypePk", "caTypeExt");
            String[] extIgnoreProps = {"caType", "businessUnit", "caTypePk", "typeRev"};
            PropertyHelper.copyProperties(dto.getCaType().getCaTypeExt(), dto.getCaType(), extIgnoreProps);

            populateSheetWithData(workbook, "CA Type", dto.getCaType(), ignoreProperties);
            ignoreProperties = Arrays.asList("caApprovalsPk");
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(dto.getCaTypeApprovalsList(), CaApprovals.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeCategoryCdRelPk");
            populateSheetWithDataList(workbook, "Category List", getRelationDataArray(dto.getCaTypeCategoryCodeList(), CaTypeCategoryCdRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeCcCdRelPk");
            populateSheetWithDataList(workbook, "Cause Code List", getRelationDataArray(dto.getCaTypeCauseCodeList(), CaTypeCcCdRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeCaCdRelPk");
            populateSheetWithDataList(workbook, "Correct Code List", getRelationDataArray(dto.getCaTypeCorrectCodeList(), CaTypeCaCdRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeDefectLocRelPk");
            populateSheetWithDataList(workbook, "Defect Location List", getRelationDataArray(dto.getCaTypeDefectLocationList(), CaTypeDefectLocationRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeFactoryCodeRelPk");
            populateSheetWithDataList(workbook, "Factory Code List", getRelationDataArray(dto.getCaTypeFactoryCodeList(), CaTypeFactoryCodeRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeProcessCdRelPk");
            populateSheetWithDataList(workbook, "Process Code List", getRelationDataArray(dto.getCaTypeProcessCodeList(), CaTypeProcessCdRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeStdLnRelPk");
            populateSheetWithDataList(workbook, "Standard Text List", getRelationDataArray(dto.getCaTypeStandardTextList(), CaTypeStdLnRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeTaskPlanTemplatePk");
            populateSheetWithDataList(workbook, "Task Plan Template List", getRelationDataArray(dto.getCaTypeTaskPlanTemplateList(), CaTypeTaskPlanTemplate.class), ignoreProperties);
            ignoreProperties = Arrays.asList("caTypeRptTypeRelPk");
            populateSheetWithDataList(workbook, "Report List", getRelationDataArray(dto.getCaTypeReportList(), CaTypeRptTypeRel.class), ignoreProperties);

            CaType caType = dto.getCaType();
            fileName = getReadableSetupFileName("CA", caType.getType(), caType.getTypeDesc(),
                    Long.valueOf(caType.getTypeRev()).toString(), caType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (caTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("CA", req.getType());
        }

        return getByteArrayOfReadableSetups(caTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getCHTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        chTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getChTypeList()),
                businessUnitList, true);

        List<ChTypeMigrationDTO> chTypeList = migrationDTO.getChTypeList();
        String fileLocation = null;
        String fileName = null;

        for (ChTypeMigrationDTO dto : chTypeList) {
            Workbook workbook = new XSSFWorkbook();

            List<String> ignoreProperties = Arrays.asList("chTypePk", "attachmentGrp", "chApprovalsPk", "chTypeCaTypeRelPk", "chTypeToCausePk",
                    "chTypeToSourcePk", "chTypeToComplaintPk", "chTypeRptTypeRelPk", "chTypeToProductGroupPk", "chTypeToProdSubgroupPk",
                    "chTypeToProgramCodePk", "chTypeExt");
            String[] extIgnoreProps = {"chType", "businessUnit", "chTypePk", "typeRev"};
            PropertyHelper.copyProperties(dto.getChType().getChTypeExt(), dto.getChType(), extIgnoreProps);

            populateSheetWithData(workbook, "CH Type", dto.getChType(), ignoreProperties);
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(dto.getChApprovalsList(), ChApprovals.class), ignoreProperties);
            populateSheetWithDataList(workbook, "CA Type List", getRelationDataArray(dto.getChTypeCaTypeRelList(), ChTypeCaTypeRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Cause List", getRelationDataArray(dto.getChTypeToCauseList(), ChTypeToCause.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Source List", getRelationDataArray(dto.getChTypeToSourceList(), ChTypeToSource.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Complaint List", getRelationDataArray(dto.getChTypeToComplaintList(), ChTypeToComplaint.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Process Report List", getRelationDataArray(dto.getChTypeRptTypeRelList(), ChTypeRptTypeRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Product Groups", getRelationDataArray(dto.getChTypeToProductGroupList(), ChTypeToProductGroup.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Product Subgroups", getRelationDataArray(dto.getChTypeToProductSubgroupList(), ChTypeToProductSubgroup.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Program Code List", getRelationDataArray(dto.getChTypeToProgramCodeList(), ChTypeToProgramCode.class), ignoreProperties);

            ChType chType = dto.getChType();
            fileName = getReadableSetupFileName("CH", chType.getChType(), chType.getTypeDesc(),
                    Long.valueOf(chType.getTypeRev()).toString(), chType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (chTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("CH", req.getType());
        }

        return getByteArrayOfReadableSetups(chTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getNCTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        ncTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getNcTypeList()),
                businessUnitList, true);

        List<NcTypeMigrationDTO> ncTypeList = migrationDTO.getNcTypeList();
        String fileLocation = null;
        String fileName = null;

        for (NcTypeMigrationDTO dto : ncTypeList) {
            Workbook workbook = new XSSFWorkbook();
            
            String[] extIgnoreProps = {"ncTypePk", "typeCode", "businessUnit", "ncType"};
            PropertyHelper.copyProperties(dto.getNcType().getNcTypeExt(), dto.getNcType(), extIgnoreProps);

            populateSheetWithData(workbook, "NC Type", dto.getNcType(), new ArrayList<>(Arrays.asList("ncTypePk", "ncTypeExt", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(dto.getNcApprovalsList(), NcApprovals.class), new ArrayList<>(Arrays.asList("ncApprovalsPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Task Plan Template List", getRelationDataArray(dto.getNcTaskPlanTemplateList(), NcTypeTaskPlanTemplate.class), new ArrayList<>(Arrays.asList("ncTypeTaskPlanTemplatePk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "CA Type List", getRelationDataArray(dto.getNcTypeCaTypeRelList(), NcTypeCaTypeRel.class), new ArrayList<>(Arrays.asList("ncTypeCaTypeRelPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Report Type List", getRelationDataArray(dto.getNcTypeRptTypeRelList(), NcTypeRptTypeRel.class),new ArrayList<>(Arrays.asList("ncTypeRptTypeRelPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Cause Code List", getRelationDataArray(dto.getNcTypeCcCdRelList(), NcTypeCcCdRel.class), new ArrayList<>(Arrays.asList("ncTypeCcCdRelPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Defect Code List", getRelationDataArray(dto.getNcTypDefCdRelList(), NcTypDefCdRel.class), new ArrayList<>(Arrays.asList("ncTypDefCdRelPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Disp Code List", getRelationDataArray(dto.getNcTypDisCdRelList(), NcTypDisCdRel.class),new ArrayList<>(Arrays.asList("ncTypDisCdRelPk", "attachmentGrp")));

            NcType ncType = dto.getNcType();
            fileName = getReadableSetupFileName("NC", ncType.getTypeCode(), ncType.getTypeDesc(),
                    Long.valueOf(ncType.getTypeRev()).toString(), ncType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (ncTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("NC", req.getType());
        }

        return getByteArrayOfReadableSetups(ncTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getFMETypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        fmeTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getFmeTypeList()),
                businessUnitList, true);

        List<FmeTypeMigrationDTO> fmeTypeList = migrationDTO.getFmeTypeList();
        String fileLocation = null;
        String fileName = null;

        for (FmeTypeMigrationDTO dto : fmeTypeList) {
            Workbook workbook = new XSSFWorkbook();

            populateSheetWithData(workbook, "FME Type", dto.getFmeType(), new ArrayList<>(Arrays.asList("fmeTypePk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(dto.getFmeApprovalsList(), FmeApprovals.class), new ArrayList<>(Arrays.asList("fmeApprovalsPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "CA Type List", getRelationDataArray(dto.getFmeTypeCaTypeRelList(), FmeTypeCaTypeRel.class), new ArrayList<>(Arrays.asList("fmeTypeCaTypeRelPk", "attachmentGrp")));
            populateSheetWithDataList(workbook, "Report Type List", getRelationDataArray(dto.getFmeTypeRptTypeRelList(), FmeTypeRptTypeRel.class), new ArrayList<>(Arrays.asList("fmeTypeRptTypeRelPk", "attachmentGrp")));

            FmeType fmeType = dto.getFmeType();
            fileName = getReadableSetupFileName("FME", fmeType.getType(), fmeType.getTypeDesc(),
                    Long.valueOf(fmeType.getTypeRev()).toString(), fmeType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (fmeTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("FME", req.getType());
        }

        return getByteArrayOfReadableSetups(fmeTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getSRCategorySetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        srCategoryMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getSrCategoryList()),
                businessUnitList, true);

        List<SrCategoryMigrationDTO> srCategoryList = migrationDTO.getSrCategoryList();
        String fileLocation = null;
        String fileName = null;

        for (SrCategoryMigrationDTO dto : srCategoryList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "srSetupPk");

            populateSheetWithData(workbook, "SR Category", dto.getSrSetup());
            ignoreProperties = Arrays.asList("srDelScalePk");
            populateSheetWithDataList(workbook, "Del Scale List", getRelationDataArray(dto.getSrDelScaleList(), SrDelScale.class), ignoreProperties);
            ignoreProperties = Arrays.asList("srPoScaleId");
            populateSheetWithDataList(workbook, "Po Scale List", getRelationDataArray(dto.getSrPoScaleList(), SrPoScale.class), ignoreProperties);
            ignoreProperties = Arrays.asList("srNcScalePk");
            populateSheetWithDataList(workbook, "NC Scale List", getRelationDataArray(dto.getSrNcScaleList(), SrNcScale.class), ignoreProperties);
            ignoreProperties = Arrays.asList("srQicWeightsId");
            populateSheetWithDataList(workbook, "Qic Weights List", getRelationDataArray(dto.getSrQicWeightsList(), SrQicWeights.class), ignoreProperties);

            SrSetup srCategory = dto.getSrSetup();
            fileName = getReadableSetupFileName("SR", srCategory.getSrCategory(), srCategory.getSrCategoryDesc(),
                    Long.valueOf(srCategory.getSrCategoryRev()).toString(), srCategory.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (srCategoryList.size() > 1) {
            fileName = getReadableSetupZipFileName("SR", req.getType());
        }

        return getByteArrayOfReadableSetups(srCategoryList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getCMTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        cmTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getCmTypeList()),
                businessUnitList, true);

        List<CmTypeMigrationDTO> cmTypeList = migrationDTO.getCmTypeList();
        String fileLocation = null;
        String fileName = null;

        for (CmTypeMigrationDTO dto : cmTypeList) {
            Workbook workbook = new XSSFWorkbook();

            List<String> ignoreProperties = Arrays.asList("cmTypePk", "attachmentGrp", "cmApprovalsPk", "cmTypeTaskPlanTmpltPk", "cmTypeRptTypeRelPk", "cmTypeCaTypeRelPk");

            populateSheetWithData(workbook, "CM Type", dto.getCmType(), ignoreProperties);
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(dto.getCmTypeApprovalList(), CmApprovals.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Task Plan Template List", getRelationDataArray(dto.getCmTypeTaskPlanTemplateList(), CmTaskPlanTmplt.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Report List", getRelationDataArray(dto.getCmTypeReportList(), CmTypeRptTypeRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "CA Type List", getRelationDataArray(dto.getCmTypeCaTypeList(), CmTypeCaTypeRel.class), ignoreProperties);

            CmType cmType = dto.getCmType();
            fileName = getReadableSetupFileName("CM", cmType.getType(), cmType.getTypeDesc(),
                    Long.valueOf(cmType.getTypeRev()).toString(), cmType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (cmTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("CM", req.getType());
        }

        return getByteArrayOfReadableSetups(cmTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getRSKTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        rskTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getRskTypeList()),
                businessUnitList, true);

        List<RskTypeMigrationDTO> rskTypeList = migrationDTO.getRskTypeList();
        String fileLocation = null;
        String fileName = null;

        for (RskTypeMigrationDTO dto : rskTypeList) {
            Workbook workbook = new XSSFWorkbook();

            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "rskTypePk");

            populateSheetWithData(workbook, "RSK Type", dto.getRskType(), ignoreProperties);
            ignoreProperties = Arrays.asList("rskApprovalsPk");
            populateSheetWithDataList(workbook, "Approval Groups", getRelationDataArray(dto.getRskApprovalsList(), RskApprovals.class), ignoreProperties);
            ignoreProperties = Arrays.asList("rskTypePotAreaOfImpactPk");
            populateSheetWithDataList(workbook, "Area Of Impacts List", getRelationDataArray(dto.getRskTypePotAreaOfImpactList(), RskTypePotAreaOfImpact.class), ignoreProperties);
            ignoreProperties = Arrays.asList("rskTypeRptTypeRelPk");
            populateSheetWithDataList(workbook, "Report List", getRelationDataArray(dto.getRskTypeRptTypeRelList(), RskTypeRptTypeRel.class), ignoreProperties);
            ignoreProperties = Arrays.asList("rskTypeCaTypeRelPk");
            populateSheetWithDataList(workbook, "CA Type List", getRelationDataArray(dto.getRskTypeCaTypeRelList(), RskTypeCaTypeRel.class), ignoreProperties);

            RskType rskType = dto.getRskType();
            fileName = getReadableSetupFileName("RSK", rskType.getType(), rskType.getTypeDesc(),
                    Long.valueOf(rskType.getTypeRev()).toString(), rskType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (rskTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("RSK", req.getType());
        }

        return getByteArrayOfReadableSetups(rskTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getGTTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        gtTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getGtTypeList()),
                businessUnitList, true);

        List<GtTypeMigrationDTO> gtTypeList = migrationDTO.getGtTypeList();
        String fileLocation = null;
        String fileName = null;

        for (GtTypeMigrationDTO dto : gtTypeList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "gtTypePk", "gtTypeExt");
            String[] extIgnoreProps = {"gtType", "businessUnit", "gtTypePk", "gtype", "typeRev"};
            PropertyHelper.copyProperties(dto.getGtType().getGtTypeExt(), dto.getGtType(), extIgnoreProps);

            populateSheetWithData(workbook, "GT Type", dto.getGtType(), ignoreProperties);

            GtType gtType = dto.getGtType();
            fileName = getReadableSetupFileName("GT", gtType.getGtype(), gtType.getGtypeDesc(),
                    Long.valueOf(gtType.getTypeRev()).toString(), gtType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (gtTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("GT", req.getType());
        }

        return getByteArrayOfReadableSetups(gtTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getIPTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        ipTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getIpTypeList()),
                businessUnitList, true);

        List<IpTypeMigrationDTO> ipTypeList = migrationDTO.getIpTypeList();
        String fileLocation = null;
        String fileName = null;

        for (IpTypeMigrationDTO dto : ipTypeList) {
            Workbook workbook = new XSSFWorkbook();

            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "ipTypePk", "ipTypeExt");
            String[] extIgnoreProps = {"ipType", "businessUnit", "ipTypePk", "typeRev", "typeCode"};
            PropertyHelper.copyProperties(dto.getIpType().getIpTypeExt(), dto.getIpType(), extIgnoreProps);

            populateSheetWithData(workbook, "IP Type", dto.getIpType(), ignoreProperties);

            IpType ipType = dto.getIpType();
            fileName = getReadableSetupFileName("IP", ipType.getTypeCode(), ipType.getTypeDesc(),
                    Long.valueOf(ipType.getTypeRev()).toString(), ipType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (ipTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("IP", req.getType());
        }

        return getByteArrayOfReadableSetups(ipTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getAMTypeSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        amTypeMigrationService.exportBatch(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getAmTypeList()),
                businessUnitList, true);

        List<AmTypeMigrationDTO> amTypeList = migrationDTO.getAmTypeList();
        String fileLocation = null;
        String fileName = null;

        for (AmTypeMigrationDTO dto : amTypeList) {
            Workbook workbook = new XSSFWorkbook();

            String[] extIgnoreProps = {"amType", "businessUnit", "amTypePk", "typeRev", "auditTypeCode"};
            PropertyHelper.copyProperties(dto.getAmType().getAmTypeExt(), dto.getAmType(), extIgnoreProps);

            populateSheetWithData(workbook, "AM Type", dto.getAmType(), new ArrayList<>(Arrays.asList("amTypePk", "attachmentGrp", "amTypeExt")));
            populateSheetWithDataList(workbook, "CA Type List", getRelationDataArray(dto.getAmTypeCaTypeRelList(), AmTypeCaTypeRel.class), new ArrayList<>(Arrays.asList("amTypeCaTypeRelPk")));

            AmType amType = dto.getAmType();
            fileName = getReadableSetupFileName("AM", amType.getAuditTypeCode(), amType.getTypeDesc(),
                    Long.valueOf(amType.getTypeRev()).toString(), amType.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (amTypeList.size() > 1) {
            fileName = getReadableSetupZipFileName("AM", req.getType());
        }

        return getByteArrayOfReadableSetups(amTypeList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getACBusinessUnitSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
//        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        acBusinessUnitMigrationService.processAndTrackBusinessUnits(migrationDTO, tracker, new HashSet<>(tracker.getRequestParams().getAcBusinessUnitList()), "A".equals(req.getSelectedExportOption()));

        List<BusinessUnitDTO> acBusinessUnitList = migrationDTO.getAcBusinessUnitList();
        String fileLocation = null;
        String fileName = null;
        List<String> ignoreProperties = Arrays.asList("GBusinessUnitPk", "reportHeaderImage", "reportHeaderImageFromBlob", "gBusinessUnitExt");

        for (BusinessUnitDTO dto : acBusinessUnitList) {
            Workbook workbook = new XSSFWorkbook();

            String[] extIgnoreProps = {"GBusinessUnitPk", "businessUnit", "businessUnitRev"};
            PropertyHelper.copyProperties(dto.getgBusinessUnitExt(), dto, extIgnoreProps);

            populateSheetWithData(workbook, "AC BusinessUnit", dto, ignoreProperties);

            fileName = getReadableSetupFileName("AC_BU", dto.getBusinessUnit(), dto.getBusinessUnitDesc(),
                    Long.valueOf(dto.getBusinessUnitRev()).toString(), dto.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (acBusinessUnitList.size() > 1) {
            fileName = getReadableSetupZipFileName("AC_BU", null);
        }

        return getByteArrayOfReadableSetups(acBusinessUnitList.size(), fileLocation, fileName, tracker);
    }

    private Pair<String, byte[]> getByteArrayOfReadableSetups(int numberOfFiles, String fileLocation, String fileName,
                                                              ExportTracker tracker) throws Exception{
        byte[] byteArr;
        Pair<String, byte[]> exportData;
        File parentDir = new File(tracker.getParentDirPath());
        File zipDir = new File(tracker.getTemporaryZipDirPath());

        if (zipDir.canWrite() && parentDir.exists() && parentDir.canWrite()) {
            File zipFile = null;
            try {

                // Delete attachment or any other associated folders exported from child exports
                File[] filesInTopFolder = zipDir.listFiles();
                for(int i=0; i<filesInTopFolder.length; i++) {
                    if (filesInTopFolder[i].isDirectory()) {
                        FileUtils.forceDelete(filesInTopFolder[i]);
                    }
                }

                if (numberOfFiles == 1) {
                    File file = new File(fileLocation);
                    byteArr = Files.readAllBytes(file.toPath());
                } else {
                    ZipOutputStream zipOutputStream = new ZipOutputStream(new FileOutputStream(tracker.getTemporaryZipDirPath() + ".zip"));
                    convertToZipIncludingSubFolders(zipDir, zipOutputStream, tracker.getTemporaryZipDirPath());
                    zipOutputStream.close();
                    zipFile = new File(tracker.getTemporaryZipDirPath() + ".zip");
                    byteArr = Files.readAllBytes(zipFile.toPath());
                }
                exportData = new Pair<>(fileName, byteArr);
            } catch (Exception ex) {
                tracker.getMigrationLoggerService().exception("An exception occurred while preparing data from db for export.", ex);
                throw ex;
            } finally {
                cleanupTemporaryMigrationFiles(tracker, zipDir, zipFile);
            }
        } else {
            tracker.getMigrationLoggerService().exception("No write permission on path " + parentDir.getAbsolutePath() + ".", null);
            tracker.logComplete();
            throw new IOException("No write permission");
        }
        return exportData;
    }

    private String getReadableSetupFileName(String moduleName, String type,
                                     String description, String revision, String businessUnit) {
        String fileName = "";
        fileName = fileName.concat(moduleName);
        if (!StringHelper.isNullorEmpty(type)) {
            fileName = fileName.concat(" " + type);
        }
        if (!StringHelper.isNullorEmpty(description)) {
            fileName = fileName.concat(" " + description);
        }
        if (!StringHelper.isNullorEmpty(revision)) {
            fileName = fileName.concat(" " + revision);
        }
        if (!StringHelper.isNullorEmpty(businessUnit)) {
            fileName = fileName.concat(" " + businessUnit);
        }
        fileName = reportService.removeSpecialCharacters(fileName);

        fileName = fileName.concat(".xlsx");

        return fileName;
    }

    private String getReadableSetupZipFileName(String moduleName, String type) {
        String fileName = "";
        fileName = fileName.concat(moduleName);
        if (!StringHelper.isNullorEmpty(type)) {
            fileName = fileName.concat(" " + type);
        }
        fileName = fileName.concat(" ALL" );
        fileName = fileName.concat(".zip");

        return fileName;
    }

    private String getFileLocationForReadableSetups(ExportTracker tracker, String fileName) {
        String path = tracker.getTemporaryZipDirPath();
        String fileLocation = path + File.separator + fileName;
        
        return fileLocation;
    }

    private void writeReadableSetupsToFile(Workbook workbook, String fileLocation) throws Exception {
        FileOutputStream outputStream = new FileOutputStream(fileLocation);
        try {
            workbook.write(outputStream);
        } catch (Exception ex) {
            logger.error(ex.getMessage());
        } finally {
            outputStream.close();
        }
    }

    private List<String> getBusinessUnitListForReadableSetups(RefactorBuSettingsRequestDTO req) throws Exception {
        List<String> businessUnitList = new ArrayList();
        if ("C".equals(req.getSelectedExportOption())) {
            businessUnitList.add(req.getBusinessUnit());
        } else {
            List<BusinessUnitDTO> businessUnitObjectList = businessUnitService.getAllBusinessUnitList().getBusinessUnitList();
            businessUnitList.addAll(businessUnitObjectList.stream().map(item->item.getBusinessUnit()).toList());
        }

        return businessUnitList;
    }

    private void populateSheetWithData(Workbook workbook, String sheetName, Object dataObject) throws Exception {
        List<Object> dataObjects = new ArrayList<>();
        dataObjects.add(dataObject);
        populateSheetWithDataList(workbook, sheetName, dataObjects, new ArrayList<>());
    }
    private void populateSheetWithData(Workbook workbook, String sheetName, Object dataObject, List<String> ignoreProperties) throws Exception {
        List<Object> dataObjects = new ArrayList<>();
        dataObjects.add(dataObject);
        populateSheetWithDataList(workbook, sheetName, dataObjects, ignoreProperties);
    }

    private void populateSheetWithDataList(Workbook workbook, String sheetName, List<Object> dataObjects,
                                           List<String> ignoreProperties) throws Exception {
        PropertyDescriptor[] objDescriptors = PropertyUtils.getPropertyDescriptors(dataObjects.get(0));
        Sheet sheet = workbook.createSheet(sheetName);
        List<String> ignoreList = new ArrayList<>();
        ignoreList.addAll(ignoreProperties);
        ignoreList.addAll(Arrays.asList("parentRecordBusinessUnitKey", "recordBusinessUnitKey"));
        populateSheetHeader(workbook, sheet, objDescriptors, ignoreList);
        int rowIndex = 1;   // Data row starts from second row

        for(Object dataObject: dataObjects) {
            Row data = sheet.createRow(rowIndex);   // Creating data row
            int index = 0;
            for (PropertyDescriptor objDescriptor : objDescriptors) {
                String propertyName = objDescriptor.getName();

                if (ignoreList.contains(propertyName)) {
                    continue;
                }

                Object propValue = PropertyUtils.getProperty(dataObject, propertyName);

                if (!isNull(propValue)) {
                    Cell dataCell = data.createCell(index);
                    dataCell.setCellValue(propValue.toString());
                }
                index++;
            }
            rowIndex++;
        }
    }

    private void populateSheetHeader(Workbook workbook, Sheet sheet, PropertyDescriptor[] objDescriptors,
                                     List<String> ignoreProperties) {
        Row header = sheet.createRow(0);    // Creating Header
        int headerIndex = 0;

            Font font = workbook.createFont();
            font.setBold(true);

            CellStyle style = workbook.createCellStyle();
            style.setFont(font);
        for (PropertyDescriptor objDescriptor : objDescriptors) {
            String propertyName = objDescriptor.getName();
            if (ignoreProperties.contains(propertyName)) {
                continue;
            }

            Cell headerCell = header.createCell(headerIndex);
            headerCell.setCellValue(propertyName);
            headerCell.setCellStyle(style);

            headerIndex++;
        }
    }

    public Pair<String, byte[]> getIpGlobalParameterSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        ipParameterMigrationService.exportBatch(migrationDTO, tracker, businessUnitList, true);

        List<IpSetupUpdateRequestDTO> ipSetupList = migrationDTO.getIpParametersList();
        String fileLocation = null;
        String fileName = null;

        for (IpSetupUpdateRequestDTO dto : ipSetupList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "ipSetupPk");

            populateSheetWithData(workbook, "IP Global Parameter", dto.getIpSetup());
            fileName = getReadableSetupFileName("IP Global Parameter", null, null,
                    Long.valueOf(dto.getIpSetup().getIpsetupSn()).toString(), dto.getIpSetup().getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (ipSetupList.size() > 1) {
            fileName = getReadableSetupZipFileName("IP_GLOBAL", req.getType());
        }

        return getByteArrayOfReadableSetups(ipSetupList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getSnParameterSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        snParametersMigrationService.exportBatch(migrationDTO, tracker, businessUnitList, true);

        List<SnSetupDTO> snSetupList = migrationDTO.getSnSetupList();
        String fileLocation = null;
        String fileName = null;

        for (SnSetupDTO dto : snSetupList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "snSetupPk");

            populateSheetWithData(workbook, "SN Parameter", dto);
            fileName = getReadableSetupFileName("SN Parameter", null, null,
                    Long.valueOf(dto.getSnsetupSn()).toString(), dto.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (snSetupList.size() > 1) {
            fileName = getReadableSetupZipFileName("SN", req.getType());
        }

        return getByteArrayOfReadableSetups(snSetupList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getRiParameterSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List<String> businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        riParameterMigrationService.exportBatch(migrationDTO, tracker, businessUnitList, true);

        List<RiParameterMigrationDTO> riSetupList = migrationDTO.getRiParameterList();
        String fileLocation = null;
        String fileName = null;

        for (RiParameterMigrationDTO dto : riSetupList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "riSetupPk");

            populateSheetWithData(workbook, "RI Parameter", dto.getRiSetupDTO().getRiSetup());
            fileName = getReadableSetupFileName("RI Parameter", null, null,
                    Long.valueOf(dto.getRiSetupDTO().getRiSetup().getRisetupSn()).toString(), dto.getRiSetupDTO().getRiSetup().getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (riSetupList.size() > 1) {
            fileName = getReadableSetupZipFileName("RI", req.getType());
        }

        return getByteArrayOfReadableSetups(riSetupList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getTcmParameterSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List<String> businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        tcmParameterMigrationService.exportBatch(migrationDTO, tracker, businessUnitList);

        List<SaveImSetupRequestDTO> tcmParameterList = migrationDTO.getTcmParameterList();
        String fileLocation = null;
        String fileName = null;

        for (SaveImSetupRequestDTO dto : tcmParameterList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("commentsAttachmentGrp", "imSetupPk");

            populateSheetWithData(workbook, "TCM Parameter", dto.getImSetup(), ignoreProperties);
            fileName = getReadableSetupFileName("TCM Parameter", null, null,
                    Long.valueOf(dto.getImSetup().getRevision()).toString(), dto.getImSetup().getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (tcmParameterList.size() > 1) {
            fileName = getReadableSetupZipFileName("TCM", req.getType());
        }

        return getByteArrayOfReadableSetups(tcmParameterList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getTmParameterSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List<String> businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        tmParameterMigrationService.exportBatch(migrationDTO, tracker, businessUnitList);

        List<TmSetup> tmSetupList = migrationDTO.getTmSetupList();
        String fileLocation = null;
        String fileName = null;

        for (TmSetup tmSetup : tmSetupList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "tmSetupPk");

            populateSheetWithData(workbook, "TM Parameter", tmSetup, ignoreProperties);
            fileName = getReadableSetupFileName("TM Parameter", null, null,
                    Long.valueOf(tmSetup.getTmsetupSn()).toString(), tmSetup.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (tmSetupList.size() > 1) {
            fileName = getReadableSetupZipFileName("TM", req.getType());
        }

        return getByteArrayOfReadableSetups(tmSetupList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getSpcParameterSetups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List<String> businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        spcParameterMigrationService.exportBatch(migrationDTO, tracker, businessUnitList);

        List<SpcSetupDTO> spcParameterList = migrationDTO.getSpcParameterList();
        String fileLocation = null;
        String fileName = null;

        for (SpcSetupDTO spcSetup : spcParameterList) {
            Workbook workbook = new XSSFWorkbook();
            List<String> ignoreProperties = Arrays.asList("attachmentGrp", "spcSetupPk");

            populateSheetWithData(workbook, "SPC Parameter", spcSetup, ignoreProperties);
            fileName = getReadableSetupFileName("SPC Parameter", null, null,
                    Long.valueOf(spcSetup.getSpcsetupSn()).toString(), spcSetup.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);

            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (spcParameterList.size() > 1) {
            fileName = getReadableSetupZipFileName("SPC", req.getType());
        }

        return getByteArrayOfReadableSetups(spcParameterList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getAcGlobalParameters(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        acParameterMigrationService.exportSingleRecord(migrationDTO, tracker);

        GSetupDTO acParameters = migrationDTO.getAcParameters();
        String fileLocation = null;
        String fileName = null;

        Workbook workbook = new XSSFWorkbook();
        List<String> ignoreProperties = Arrays.asList("gsetupSn, attachmentGrp");

        populateSheetWithData(workbook, "AC Global Parameter", acParameters, ignoreProperties);
        fileName = getReadableSetupFileName("AC Global Parameter", null, null,
                Long.valueOf(acParameters.getGsetupSn()).toString(), null);
        fileLocation = getFileLocationForReadableSetups(tracker, fileName);

        writeReadableSetupsToFile(workbook, fileLocation);
        workbook.close();

        return getByteArrayOfReadableSetups(1, fileLocation, fileName, tracker);   // AC Global Parameter is Business Unit independent
    }

    private <T> List<Object> getRelationDataArray(List<T> dataObjectList, Class<T> className) throws Exception {

        if (isNull(dataObjectList) || dataObjectList.isEmpty()) {
            List<T> testArr = new ArrayList<>();
            testArr.add(className.getDeclaredConstructor().newInstance());
            return Arrays.asList(testArr.toArray());
        }
        return Arrays.asList(dataObjectList.toArray());
    }

    public Pair<String, byte[]> getAcApprovalGroups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List<String> businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        approvalGroupMigrationService.exportBatch(migrationDTO, tracker, tracker.getRequestParams().getApprovalGroupList(), businessUnitList, true);

        List<GApprGroupMigrationDTO> apprGroupMigrationDTOList = migrationDTO.getgApprGroupMigrationDTOList();
        String fileLocation = null;
        String fileName = null;

        for (GApprGroupMigrationDTO approvalGroupMigrationDTO : apprGroupMigrationDTOList) {
            Workbook workbook = new XSSFWorkbook();

            GApprGroups apprGroups = approvalGroupMigrationDTO.getApprovalGroup();
            List<String> ignoreProperties = Arrays.asList("GApprGroupsPk");
            populateSheetWithData(workbook, "Approval Group", apprGroups, ignoreProperties);

            ignoreProperties = Arrays.asList("GApprGroupsToLoginRelPk");
            populateSheetWithDataList(workbook, "AM Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getAmApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "CA Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getCaApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "CH Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getChApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "DM Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getDmApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "NC Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getNcApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "TM Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getTmApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "APQ Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getApqApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "RSK Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getRskApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "FME Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getFmeApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "CM Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getCmApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "SFE Login ID Relation", getRelationDataArray(approvalGroupMigrationDTO.getSfeApprGroupsToLoginRelList(), GApprGroupsToLoginRel.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Approval Group Relation Overview", getRelationDataArray(approvalGroupMigrationDTO.getApprovalGroupOverviewList(), ApprGroupsOverviewDTO.class), new ArrayList<>());
            populateSheetWithDataList(workbook, "Supplier Access", getRelationDataArray(approvalGroupMigrationDTO.getApprovalGroupSuppRelList(), ApprovalGroupSuppRelDTO.class), new ArrayList<>());


            fileName = getReadableSetupFileName("Approval Group", apprGroups.getApprovalGroup(), apprGroups.getGroupName(), null, "BU "+ apprGroups.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);
            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (apprGroupMigrationDTOList.size() > 1) {
            fileName = getReadableSetupZipFileName("Approval Group", req.getType());
        }

        return getByteArrayOfReadableSetups(apprGroupMigrationDTOList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getSecurityGroups(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List<String> businessUnitList = getBusinessUnitListForReadableSetups(req);

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        acSecurityGroupMigrationService.exportBatch(migrationDTO, tracker, tracker.getRequestParams().getSecurityGroupList(), businessUnitList, true);

        List<SecurityGroupMigrationDTO> securityGroupMigrationDTOList = migrationDTO.getSecurityGroupMigrationDTOList();
        String fileLocation = null;
        String fileName = null;

        for (SecurityGroupMigrationDTO securityGroupMigrationDTO : securityGroupMigrationDTOList) {
            Workbook workbook = new XSSFWorkbook();

            AcSecurityGroup securityGroup = securityGroupMigrationDTO.getAcSecurityGroup();
            String[] extIgnoreProps = {"acSecurityGroupPk"};
            if (securityGroup.getAcSecurityGroupExt() != null) {
                PropertyHelper.copyProperties(securityGroup.getAcSecurityGroupExt(), securityGroup, extIgnoreProps);
            }

            List<String> ignoreProperties = Arrays.asList("acSecurityGroupPk", "acSecurityGroupExt");
            populateSheetWithData(workbook, "Security Group", securityGroup, ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToApprGrpPk");
            populateSheetWithDataList(workbook, "Approval Group Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToApprGrpList(), GSecToApprGrp.class), ignoreProperties);
            populateSheetWithDataList(workbook, "Login Id List", getRelationDataArray(securityGroupMigrationDTO.getSecGroupLoginRelDTOList(), SecGroupLoginRelDTO.class), new ArrayList<>());

            ignoreProperties = Arrays.asList("GSecToNcTypePk");
            populateSheetWithDataList(workbook, "NC Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToNcTypeList(), GSecToNcType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToCaTypePk");
            populateSheetWithDataList(workbook, "CA Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToCaTypeList(), GSecToCaType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToAmTypePk");
            populateSheetWithDataList(workbook, "AM Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToAmTypeList(), GSecToAmType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToDmTypePk");
            populateSheetWithDataList(workbook, "DM Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToDmTypeList(), GSecToDmType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToChTypePk");
            populateSheetWithDataList(workbook, "CH Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToChTypeList(), GSecToChType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("acGtAccessPk");
            populateSheetWithDataList(workbook, "Stock Room - Asset Type Rel", getRelationDataArray(securityGroupMigrationDTO.getAcGtAccessList(), AcGtAccess.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToDisCdRelPk");
            populateSheetWithDataList(workbook, "NC Disposition Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToDisCdRelList(), SecGrpToDispCdRelDTO.class), ignoreProperties);
            ignoreProperties = Arrays.asList("acItemMasterUiConfigPk");
            populateSheetWithDataList(workbook, "Item Master UI Configuration", getRelationDataArray(securityGroupMigrationDTO.getAcItemMasterUiConfigList(), AcItemMasterUiConfig.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToApqTypePk");
            populateSheetWithDataList(workbook, "APQ Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToApqTypeList(), GSecToApqType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToFmeTypePk");
            populateSheetWithDataList(workbook, "FME Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToFmeTypeList(), GSecToFmeType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToRskTypePk");
            populateSheetWithDataList(workbook, "RSK Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToRskTypeList(), GSecToRskType.class), ignoreProperties);
            ignoreProperties = Arrays.asList("GSecToCmTypePk");
            populateSheetWithDataList(workbook, "CM Type Relation", getRelationDataArray(securityGroupMigrationDTO.getgSecToCmTypeList(), GSecToCmType.class), ignoreProperties);


            fileName = getReadableSetupFileName("Security Group", securityGroup.getSecurityGroup(), securityGroup.getSecurityDesc(), null, "BU " + securityGroup.getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);
            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (securityGroupMigrationDTOList.size() > 1) {
            fileName = getReadableSetupZipFileName("Security Group", req.getType());
        }

        return getByteArrayOfReadableSetups(securityGroupMigrationDTOList.size(), fileLocation, fileName, tracker);
    }

    public Pair<String, byte[]> getMenuItemAccess(RefactorBuSettingsRequestDTO req, ExportTracker tracker) throws Exception {
        List<String> businessUnitList = getBusinessUnitListForReadableSetups(req);
        String moduleType = req.getExportReqDTO().getMenuItemAccessRequestDTO().getModuleType();

        ResultantMigrationDTO migrationDTO = new ResultantMigrationDTO();
        acMenuItemAccessMigrationService.exportBatch(migrationDTO, tracker, businessUnitList);

        List<MenuItemAccessMigrationDTO> menuItemAccessMigrationDTOList = migrationDTO.getMenuItemAccessMigrationDTOList();
        String fileLocation = null;
        String fileName = null;

        for (MenuItemAccessMigrationDTO menuItemAccessMigrationDTO : menuItemAccessMigrationDTOList) {
            Workbook workbook = new XSSFWorkbook();

            List<AcMenuItemDTO> menuItemAccessList = menuItemAccessMigrationDTO.getMenuItemsAccessList();
            populateSheetWithDataList(workbook, "Menu Item Access", getRelationDataArray(menuItemAccessList, AcMenuItemDTO.class), new ArrayList<>());
            populateSheetWithPwadminData(workbook, moduleType, menuItemAccessMigrationDTO);


            fileName = getReadableSetupFileName("Security Group ", menuItemAccessList.get(0).getSecurityGroup(),
                    menuItemAccessMigrationDTO.getSecurityGroupDescription() + ",",
                    "Module " + menuItemAccessList.get(0).getModuleType() + ",",
                    "BU " + menuItemAccessList.get(0).getBusinessUnit());
            fileLocation = getFileLocationForReadableSetups(tracker, fileName);
            writeReadableSetupsToFile(workbook, fileLocation);
            workbook.close();
        }

        if (menuItemAccessMigrationDTOList.size() > 1) {
            fileName = getReadableSetupZipFileName("Menu Item Access", req.getType());
        }

        return getByteArrayOfReadableSetups(menuItemAccessMigrationDTOList.size(), fileLocation, fileName, tracker);
    }

    private void populateSheetWithPwadminData(Workbook workbook, String moduleType, MenuItemAccessMigrationDTO menuItemAccessMigrationDTO) throws Exception {

        switch (moduleType) {
            case "AC":
                List<String> ignoreProperties = Arrays.asList("acPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getAcPwadminList(), AcPwadmin.class), ignoreProperties);
                break;
            case "NC":
                ignoreProperties = Arrays.asList("ncPwadminPk", "ncPwadminExt");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getNcPwadminList(), NcPwadmin.class), ignoreProperties);
                break;
            case "RI":
                ignoreProperties = Arrays.asList("riPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getRiPwadminList(), RiPwadmin.class), ignoreProperties);
                break;
            case "CA":
                ignoreProperties = Arrays.asList("caPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getCaPwadminList(), CaPwadmin.class), ignoreProperties);
                break;
            case "CH":
                ignoreProperties = Arrays.asList("chPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getChPwadminList(), ChPwadmin.class), ignoreProperties);
                break;
            case "AM":
                ignoreProperties = Arrays.asList("amPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getAmPwadminList(), AmPwadmin.class), ignoreProperties);
                break;
            case "DM":
                ignoreProperties = Arrays.asList("dmPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getDmPwadminList(), DmPwadmin.class), ignoreProperties);
                break;
            case "SR":
                ignoreProperties = Arrays.asList("srPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getSrPwadminList(), SrPwadmin.class), ignoreProperties);
                break;
            case "TM":
                ignoreProperties = Arrays.asList("tmPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getTmPwadminList(), TmPwadmin.class), ignoreProperties);
                break;
            case "IP":
                ignoreProperties = Arrays.asList("ipPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getIpPwadminList(), IpPwadmin.class), ignoreProperties);
                break;
            case "SN":
                ignoreProperties = Arrays.asList("snPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getSnPwadminList(), SnPwadmin.class), ignoreProperties);
                break;
            case "SPC":
                ignoreProperties = Arrays.asList("spcPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getSpcPwadminList(), SpcPwadmin.class), ignoreProperties);
                break;
            case "GT":
                ignoreProperties = Arrays.asList("gtPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getGtPwadminList(), GtPwadmin.class), ignoreProperties);
                break;
            case "SFE":
                ignoreProperties = Arrays.asList("sfePwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getSfePwadminList(), SfePwadmin.class), ignoreProperties);
                break;
            case "TCM":
                ignoreProperties = Arrays.asList("tcmPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getTcmPwadminList(), TcmPwadmin.class), ignoreProperties);
                break;
            case "MD":
                ignoreProperties = Arrays.asList("mdPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getMdPwadminList(), MdPwadmin.class), ignoreProperties);
                break;
            case "APQ":
                ignoreProperties = Arrays.asList("apqPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getApqPwadminList(), ApqPwadmin.class), ignoreProperties);
                break;
            case "FME":
                ignoreProperties = Arrays.asList("fmePwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getFmePwadminList(), FmePwadmin.class), ignoreProperties);
                break;
            case "RSK":
                ignoreProperties = Arrays.asList("rskPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getRskPwadminList(), RskPwadmin.class), ignoreProperties);
                break;
            case "CM":
                ignoreProperties = Arrays.asList("cmPwadminPk");
                populateSheetWithDataList(workbook, "Module Setup", getRelationDataArray(menuItemAccessMigrationDTO.getCmPwadminList(), CmPwadmin.class), ignoreProperties);
                break;
            default:
                break;
        }
    }
}
