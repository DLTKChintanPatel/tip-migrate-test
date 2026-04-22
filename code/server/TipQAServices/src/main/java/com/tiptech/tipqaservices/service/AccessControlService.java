// LINT_TAG 86F952575CF2B982027DAF4361761AD60F087AE105B6B037506F22697870DF26
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.FailureModeEffectsDAO;
import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.RiskManagementDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.domain.AcIdCountryCodeRel;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import com.tiptech.tipqadatamodel.domain.AcPersonnelTitle;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmRecordHist;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeExt;
import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChIdentificationAudit;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.CorrectHist;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmDocumentHist;
import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GMotd;
import com.tiptech.tipqadatamodel.domain.GMotdLastRead;
import com.tiptech.tipqadatamodel.domain.GProgramCodeRel;
import com.tiptech.tipqadatamodel.domain.GProgramCodeRelAudit;
import com.tiptech.tipqadatamodel.domain.GProjectIdRelAudit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumAudit;
import com.tiptech.tipqadatamodel.domain.TmWorkShift;
import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.CurrentBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdExportLicenseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdProgramCodeAccessHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessHistoryDTO;
import com.tiptech.tipqadatamodel.dto.MassDocReassignQueryRespObj;
import com.tiptech.tipqadatamodel.dto.MassDocReassignQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.MotdLastReadRequestDTO;
import com.tiptech.tipqadatamodel.dto.MotdLastReadResponseDTO;
import com.tiptech.tipqadatamodel.dto.MotdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.MotdQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormResponseListDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessHistoryDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupRequest;
import com.tiptech.tipqadatamodel.dto.TmPersonnelDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterSaveUpdateDTO;
import com.tiptech.tipqadatamodel.interfaces.Pwadmin;
import com.tiptech.tipqadatamodel.util.AcGtAccessCompare;
import com.tiptech.tipqadatamodel.util.AcModuleSortModuleMenuGt;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.domain.AcIdAssociationAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdCountryCodeRelAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdsAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdsBumAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AllBusinessUnitResponseDTO;
import com.tiptech.tipqaservices.dto.BaseLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.CopyMenuItemAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdProjectAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdExportLicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProgramCodeAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProgramCodeAccessSaveRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessSaveRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.MassDocumentReassignRequestDTO;
import com.tiptech.tipqaservices.dto.MassDocumentReassignmentUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLoginIdResponseDTO;
import com.tiptech.tipqaservices.dto.SaveMotdDTO;
import com.tiptech.tipqaservices.dto.SaveMotdLastReadDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.SetDefaultLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdResponseDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.inject.Singleton;
import java.lang.reflect.Constructor;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "AccessControlService")
@Singleton
public class AccessControlService {

    final static Logger logger = LogManager.getLogger(AccessControlService.class);

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    AccessControlDAO accessControlDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private TmPersonnelDAO tmPersonnelDAO;
    
    @Autowired
    private NonconformanceService nonconformanceService;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AuditDAO auditDAO;
    
    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;
    
    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;
    
    @Autowired
    private DMDocumentDAO dmDocumentDAO;
    
    @Autowired
    private GtTypeDOA gtTypeDao;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private SupplierPerformanceDAO supplierPerformanceDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private NextDateInRange nextDateInRange;
    
    @Autowired
    private EmailService emailService;
    
    @Autowired
    private CaTypeDAO caTypeDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private TrainingManagementService trainingManagementService;

    @Autowired
    private GtStockRoomDAO gtStockRoomDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private GUserSettingsDAO gUserSettingsDAO;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private ChangeManagementService changeManagementService;

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private AdvProductQualityService advProductQualityService;

    @Autowired
    private FailureModeEffectsDAO failureModeEffectsDAO;

    @Autowired
    private FmeTypeDAO fmeTypeDAO;

    @Autowired
    private FailureModeEffectsService failureModeEffectsService;

    @Autowired
    private RiskManagementDAO riskManagementDAO;

    @Autowired
    private RskTypeDAO rskTypeDAO;

    @Autowired
    private RiskManagementService riskManagementService;

    @Autowired
    private FindPersonOrApprGrpDAO findPersonOrApprGrpDAO;


    public LoginIdQueryResponseDTO getLoginIdQueryResult(LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = new LoginIdQueryResponseDTO();
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<LoginIdDTO> loginIdDTOs = accessControlDAO.getLoginIdQueryResult(request, maxplus);
        if (loginIdDTOs != null && max > 0 && loginIdDTOs.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            loginIdDTOs.subList(max, loginIdDTOs.size()).clear();
        }
        response.setLoginIdList(loginIdDTOs);
        return response;
    }

    public LoginIdQueryResponseDTO getLoginIdListQueryResult(LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = new LoginIdQueryResponseDTO();
        Map<String, String> loadOptions = request.getLoadOptions();

        // Check if pagination is requested through loadOptions
//        boolean isPaginationRequested = loadOptions != null &&
//                (loadOptions.containsKey("skip") ||
//                        loadOptions.containsKey("take") ||
//                        loadOptions.containsKey("requireTotalCount"));

        //if (isPaginationRequested) {
            // Determine showBusinessUnit based on request business unit property
            Boolean showBusinessUnit = isNullorEmpty(request.getAccesToBusinessUnit());
            
            // Use pagination approach
            Map<Long, List<LoginIdDTO>> resultMap = accessControlDAO.getLoginIdListQueryResultWithPagination(request, showBusinessUnit);

            // Extract results and total count
            Long totalCount = 0L;
            List<LoginIdDTO> resultList = new ArrayList<>();
            if (!resultMap.isEmpty()) {
                Map.Entry<Long, List<LoginIdDTO>> entry = resultMap.entrySet().iterator().next();
                totalCount = entry.getKey();
                resultList = entry.getValue();
            }

            response.setLoginIdList(resultList);

            // Set total count if required
            boolean requireTotalCount = loadOptions != null &&
                    Boolean.parseBoolean(loadOptions.getOrDefault("requireTotalCount", "false"));
            if (requireTotalCount) {
                response.setTotalCount(totalCount);
            }
       // }

        return response;
    }

    public LoginIdSupplierAccessResponseDTO getLoginIdSupplierAccess(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        LoginIdSupplierAccessResponseDTO response = new LoginIdSupplierAccessResponseDTO();
        List<LoginIdSupplierAccessDTO> loginIdSupplierAccessDTOs = accessControlDAO
                .getLoginIdSupplierAccess(loginId, businessUnit, businessUnitList);

        response.setLoginIdSupplierAccessList(loginIdSupplierAccessDTOs);

        return response;
    }

    public SaveOrUpdateLoginIdSupplierAccessResponseDTO saveOrUpdateLoginIdSupplierAccess
            (SaveOrUpdateLoginIdSupplierAccessRequestDTO request) throws Exception {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();

        String loginid = request.getLoginId();
        String whoModified = userInfo.getLoginId();
        String supplier = request.getSupplier();
        String siteCode = request.getSiteCode();
        String businessUnit = userInfo.getBusinessUnit();
        String isDefault = request.getIsDefault();

        LoginIdSupplierAccessDTO loginIdSupplierAccessDTO = accessControlDAO
                .saveLoginIdSupplierAccess(loginid, businessUnit, supplier, siteCode, whoModified, isDefault);

        response.setLoginIdSupplierAccess(loginIdSupplierAccessDTO);

        return response;
    }

    public void deleteLoginIdSupplierAccess(DeleteLoginIdSupplierAccessRequestDTO request) throws Exception {
        Long acIdSupplierRelPk = request.getAcIdSupplierRelPk();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.deleteLoginIdSupplierAccess(acIdSupplierRelPk, whoModified);
    }

    public LoginIdSupplierAccessHistoryResponseDTO getLoginIdSupplierAccessHistory
            (LoginIdSupplierAccessHistoryRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        
        LoginIdSupplierAccessHistoryResponseDTO response = new LoginIdSupplierAccessHistoryResponseDTO();
        List<LoginIdSupplierAccessHistoryDTO> loginIdSupplierAccessHistoryDTOS = accessControlDAO
                .getLoginIdSupplierAccessHistory(loginId, businessUnitList);

        response.setLoginIdSupplierAccessHistoryList(loginIdSupplierAccessHistoryDTOS);

        return response;
    }

    public LoginIdSupplierAccessAllBusinessUnitsResponseDTO getLoginIdSupplierAccessAllBusinessUnits
            (LoginIdSupplierAccessAllBusinessUnitsRequestDTO request) throws Exception {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        LoginIdSupplierAccessAllBusinessUnitsResponseDTO response = new LoginIdSupplierAccessAllBusinessUnitsResponseDTO();
        List<LoginIdSupplierAccessBusinessUnitDTO> loginIdSupplierAccessBusinessUnitDTOList = accessControlDAO
                .getLoginIdSupplierAccessAllBusinessUnits(loginId, businessUnitList);
        response.setLoginIdSupplierAccessBusinessUnitList(loginIdSupplierAccessBusinessUnitDTOList);

        return response;
    }

    public void setDefaultLoginIdSupplierAccess(SetDefaultLoginIdSupplierAccessRequestDTO request) throws Exception {
        long acIdSupplierRelPk = request.getAcIdSupplierRelPk();
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.setDefaultLoginIdSupplierAccess(loginId, businessUnit, acIdSupplierRelPk, whoModified);
    }

    public SecurityGroupAllBusinessUnitResponseDTO getLoginIdSecurityGroupListAllBusinessUnitsData(SecurityGroupAllBusinessUnitsRequestDTO request) {
        SecurityGroupAllBusinessUnitResponseDTO response = new SecurityGroupAllBusinessUnitResponseDTO();
        response.setAllBusinessUnitsData(accessControlDAO.getLoginIdSecurityGroupListAllBusinessUnitsData(request.getLoginid()));
        return response;
    }

    public SecurityGroupAuditTrailResponseDTO getLoginIdSecurityGroupListAuditTrailData(LoginIdSecurityGroupListRequestDTO request) {
        SecurityGroupAuditTrailResponseDTO response = new SecurityGroupAuditTrailResponseDTO();
        response.setAuditTrail(accessControlDAO.getLoginIdSecurityGroupListAuditTrailData(request.getLoginId(), userInfo.getBusinessUnit()));
        return response;
    }

    public LoginIdSecurityGroupListResponseDTO getLoginIdSecurityGroupListData(LoginIdSecurityGroupListRequestDTO request) {
        LoginIdSecurityGroupListResponseDTO response = new LoginIdSecurityGroupListResponseDTO();
        String businessUnit = "";
        try {
            businessUnit = userInfo.getBusinessUnit();
        } catch (BeanCreationException ex) {
            businessUnit = request.getBusinessUnit();
        }

        response.setSecurityGroupList(accessControlDAO.getLoginIdSecurityGroupListData(request.getLoginId(), businessUnit));
        return response;
    }

    public SaveLoginIdSecurityGroupListResponseDTO saveLoginIdSecurityGroupListData(SaveLoginIdSecurityGroupRequest request) throws SQLException {
        SaveLoginIdSecurityGroupListResponseDTO response = new SaveLoginIdSecurityGroupListResponseDTO();

        List<AcIdSecgrpRel> deletedSecurityGroups = request.getDeletedSecurityGroups();
        for (AcIdSecgrpRel group : deletedSecurityGroups) {
            group.setDateModified(dateUtils.getCurrentUTCDate());
            group.setWhoModified(getWhoModifiedInfo());
        }

        List<AcIdSecgrpRel> insertedSecurityGroups = request.getInsertedSecurityGroups();
        for (AcIdSecgrpRel group : insertedSecurityGroups) {
            group.setDateModified(dateUtils.getCurrentUTCDate());
            group.setWhoModified(getWhoModifiedInfo());
        }

        List<AcIdSecgrpRel> updatedSecurityGroups = request.getUpdatedSecurityGroups();
        for (AcIdSecgrpRel group : updatedSecurityGroups) {
            group.setDateModified(dateUtils.getCurrentUTCDate());
            group.setWhoModified(getWhoModifiedInfo());
        }

        response = accessControlDAO.saveLoginIdSecurityGroupListData(request);
        return response;
    }

    String getWhoModifiedInfo() {
        String whoModifiedInfo = "";
        try {
            whoModifiedInfo = userInfo.getLoginId();
        } catch (BeanCreationException ex) {
            whoModifiedInfo = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
        }
        return  whoModifiedInfo;
    }

    public LoginIdExportLicenseResponseDTO getLoginIdExportLicenseList(BaseLoginIdRequestDTO request) {
        LoginIdExportLicenseResponseDTO response = new LoginIdExportLicenseResponseDTO();
        List<LoginIdExportLicenseDTO> loginIdExportLicenseDTOs = accessControlDAO.getLoginIdExportLicenseList(request.getLoginId(), request.getBusinessUnit(), request.getMasterBusinessUnit());
        response.setExportLicenseList(loginIdExportLicenseDTOs);
        return response;
    }

    public LoginIdResponseDTO getLoginIdData(LoginIdRequestDTO request) {
        LoginIdResponseDTO response = new LoginIdResponseDTO();
        AcIds acIds = accessControlDAO.getLoginId(request.getLoginid());
        if(acIds != null) {
            AcIdsDTO acIdsDTO = new AcIdsDTO();
            PropertyHelper.copyProperties(acIds, acIdsDTO, PropertyHelper.getNullPropertyNames(acIds));
            response.setAcIds(acIdsDTO);
            AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(request.getLoginid(), userInfo.getBusinessUnit());
            if(acIdsBum != null) {
                CurrentBusinessUnitDTO currentBusinessUnitDTO = new CurrentBusinessUnitDTO();
                PropertyHelper.copyProperties(acIdsBum, currentBusinessUnitDTO, PropertyHelper.getNullPropertyNames(acIdsBum));
                getCurrentBusinessUnitDetails(currentBusinessUnitDTO);
                response.setCurrentBusinessUnit(currentBusinessUnitDTO);
            }
            response.setCountryCodeList(accessControlDAO.getCountryCodeByLoginId(request.getLoginid()));
            response.setAssociationList(accessControlDAO.getLoginAssociations(request.getLoginid()));
        }
        return response;
    }

    private void getCurrentBusinessUnitDetails(CurrentBusinessUnitDTO currentBusinessUnitDTO) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(currentBusinessUnitDTO.getBusinessUnit());

        if(!isNullorEmpty(currentBusinessUnitDTO.getPersonnelTitle())) {
            AcPersonnelTitle acPersonelTitle = accessControlDAO.getPersonnelTitle(currentBusinessUnitDTO.getPersonnelTitle(), businessUnits);
            if(acPersonelTitle != null) {
                currentBusinessUnitDTO.setPersonnelTitleDescription(acPersonelTitle.getPersonnelTitleDesc());
            }
        }

        if(!isNullorEmpty(currentBusinessUnitDTO.getSupervisor())) {
            AcIds supervisor = accessControlDAO.getLoginId(currentBusinessUnitDTO.getSupervisor());
            if(supervisor != null) {
                currentBusinessUnitDTO.setSupervisorFirstName(supervisor.getFirstname());
                currentBusinessUnitDTO.setSupervisroLastName(supervisor.getLastname());
            }
        }

        if(!isNullorEmpty(currentBusinessUnitDTO.getDeptNum())) {
            GDepartments gDepartment = accessControlDAO.getDepartmentByDepartmentNumber(currentBusinessUnitDTO.getDeptNum(), businessUnits);
            if(gDepartment != null) {
                currentBusinessUnitDTO.setDeptNumDescription(gDepartment.getDeptName());
            }
        }

        if(!isNullorEmpty(currentBusinessUnitDTO.getWorkShift())) {
            TmWorkShift tmWorkShift = accessControlDAO.getTmWorkShift(currentBusinessUnitDTO.getWorkShift(), businessUnits);
            if(tmWorkShift != null) {
                currentBusinessUnitDTO.setWorkShiftDescription(tmWorkShift.getWorkShiftDesc());
            }
        }

        if(!isNullorEmpty(currentBusinessUnitDTO.getRestrictCustomer())) {
            GCustomer gCustomer = customerDAO.getCustomerRecord(currentBusinessUnitDTO.getRestrictCustomer(), businessUnits);
            if(gCustomer != null) {
                currentBusinessUnitDTO.setRestrictCustomerName(gCustomer.getCustomerName());
            }
        }
    }

    @Transactional
    public SaveLoginIdResponseDTO saveOrUpdateLoginId(SaveLoginIdRequestDTO request) throws Exception {
        SaveLoginIdResponseDTO response = new SaveLoginIdResponseDTO();
        AcIdsDTO acIdsDTO = request.getAcIds();
        boolean createNew = false;
        boolean isValid = true;
        String errorMessage = null;
        AcIds existingAcIds = null;
        PersonnelIdFindFormResponseListDTO personnelListWithLoginId = null;
        AcIds acIdsToSave = new AcIds();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        if(!isNull(request)) {

            //Validation
            if(!isNull(acIdsDTO)){
                acIdsDTO.trimFirstAndLastName();
                existingAcIds = accessControlDAO.getLoginId(acIdsDTO.getLoginid(),acIdsDTO.getLoginidAlias());
                if(acIdsDTO.getAcIdsPk() == 0) {
                    if(!isNull(existingAcIds)) {
                        isValid = false;
                        if(existingAcIds.getRStatus().equals("A")) {
                            errorMessage = "DUPLICATE_LOGIN_ID_OR_LOGIN_ALIAS";
                        } else {
                            errorMessage = "LOGIN_ID_REACTIVATE_CONFIRM";
                        }
                        errorMessage += ":loginiddetails";
                    } else if(request.getSecurityGroups() == null || request.getSecurityGroups().size() == 0) {
                        isValid = false;
                        errorMessage = "LOGINID_MUST_HAVE_AT_LEAST_ONE_SECURITY_GROUP";
                        errorMessage += ":loginidsecuritygrouplist";
                    }

                }
                // check for valid default bu
                GBusinessUnit dbu = businessUnitDao.getGBusinessUnit(acIdsDTO.getDfltBusinessUnit());
                if (dbu == null) {
                    isValid = false;
                    errorMessage = "ENTER_VALID_DEFAULT_BU:loginiddetails";
                }
            }
            
            if(isValid && !isNull(acIdsDTO)){
                if(!isNullorEmpty(acIdsDTO.getPersonnelId()) && ((!isNull(acIdsDTO) && acIdsDTO.getAcIdsPk() == 0) || !acIdsDTO.getPersonnelId().equals(existingAcIds.getPersonnelId()))){  //NOPMD
                    PersonnelIdFindFormResponseListDTO personnelListValid = tmPersonnelDAO.getTmPersonnelRecordList(
                            businessUnitList, null, null, acIdsDTO.getPersonnelId(), null, null, null, null, null, null, null, null, null);
                    if(!isNull(personnelListValid.getPersonnelIdList()) && personnelListValid.getPersonnelIdList().size() > 0){
                        personnelListWithLoginId = tmPersonnelDAO.getTmPersonnelRecordList(
                                businessUnitList, "DO_NOT_CARE", acIdsDTO.getLoginid(), null, null, null, null, null, null, null, null, null, null);
                        if(personnelListWithLoginId.getPersonnelIdList().size() <= 0 && !isNullorEmpty(acIdsDTO.getPersonnelId())){
                            personnelListWithLoginId = personnelListValid;
                            if(!isNullorEmpty(personnelListWithLoginId.getPersonnelIdList().get(0).getLoginId())){
                                isValid = false;
                                errorMessage = PropertyUtil.getString("PERSONAL_ALREADY_ASSIGNED").replace("%1%", personnelListWithLoginId.getPersonnelIdList().get(0).getLoginId());
                            }
                        }
                        if(isNull(request.getIsPersonnelIdRecordModified()) || !request.getIsPersonnelIdRecordModified()){
                            if(!isNull(personnelListWithLoginId.getPersonnelIdList()) && personnelListWithLoginId.getPersonnelIdList().size() > 0 && ( isNullorEmpty(personnelListWithLoginId.getPersonnelIdList().get(0).getPersonnelId()) || !personnelListWithLoginId.getPersonnelIdList().get(0).getPersonnelId().equals(acIdsDTO.getPersonnelId()))){  //NOPMD
                                isValid = false;
                                errorMessage = "A_PERSONNEL_MASTER_RECORD_WITH_SAME_LOGIN_ID";
                            }
                        }
                    }
                    else{
                        isValid = false;
                        errorMessage = "PLEASE_ENTER_A_VALID_PERSONNEL_ID";
                    }
                }
            }
            
            if(isValid && !isNull(acIdsDTO)) {
                if(!isNullorEmpty(acIdsDTO.getDfltBusinessUnit())) {
                    GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(acIdsDTO.getDfltBusinessUnit());
                    if(gBusinessUnit == null) {
                        isValid = false;
                        errorMessage = "ENTER_VALID_DEFAULT_BUSINESS_UNIT";
                    }
                } else {
                    isValid = false;
                    errorMessage = "ENTER_VALID_DEFAULT_BUSINESS_UNIT";
                }
            }

            if(isValid && !isNull(acIdsDTO) && !isNullorEmpty(acIdsDTO.getEmail()) && !ValidationService.isValidEmailAddress(acIdsDTO.getEmail())) {
                isValid = false;
                errorMessage = "PLEASE_ENTER_VALID_EMAIL_STRING:loginiddetails";
            }

            if(isValid && !isNull(request.getCurrentBusinessUnit())) {
               CurrentBusinessUnitDTO currentBusinessUnitDTO = request.getCurrentBusinessUnit();
               List<String> businessUnits = businessUnitService.getBusinessUnitList(currentBusinessUnitDTO.getBusinessUnit());

               if(!isNullorEmpty(currentBusinessUnitDTO.getPersonnelTitle())) {
                    AcPersonnelTitle acPersonelTitle = accessControlDAO.getPersonnelTitle(currentBusinessUnitDTO.getPersonnelTitle(), businessUnits);
                    if(isNull(acPersonelTitle)) {
                        isValid = false;
                        errorMessage = "PLEASE_ENTER_A_VALID_TITLE_OCCUPATION_BEFORE_CONTINUING";
                    }
                }

                if(isValid && !isNullorEmpty(currentBusinessUnitDTO.getSupervisor())) {
                    AcIds supervisor = accessControlDAO.getLoginId(currentBusinessUnitDTO.getSupervisor());
                    if(isNull(supervisor)) {
                        isValid = false;
                        errorMessage = "PLEASE_ENTER_A_VALID_SUPERVISOR_LOGIN_ID_BEFORE_CONTINUING";
                    }
                }

                if(isValid && !isNullorEmpty(currentBusinessUnitDTO.getDeptNum())) {
                    GDepartments gDepartment = accessControlDAO.getDepartmentByDepartmentNumber(currentBusinessUnitDTO.getDeptNum(), businessUnits);
                    if(isNull(gDepartment)) {
                        isValid = false;
                        errorMessage = "PLEASE_ENTER_A_VALID_DEPARTMENT_BEFORE_CONTINUING";
                    }
                }

                if(isValid && !isNullorEmpty(currentBusinessUnitDTO.getWorkShift())) {
                    TmWorkShift tmWorkShift = accessControlDAO.getTmWorkShift(currentBusinessUnitDTO.getWorkShift(), businessUnits);
                    if(isNull(tmWorkShift)) {
                        isValid = false;
                        errorMessage = "PLEASE_ENTER_A_VALID_WORK_SHIFT_BEFORE_CONTINUING";
                    }
                }

                if(isValid && !isNullorEmpty(currentBusinessUnitDTO.getRestrictCustomer())) {
                    GCustomer gCustomer = customerDAO.getCustomerRecord(currentBusinessUnitDTO.getRestrictCustomer(), businessUnits);
                    if(isNull(gCustomer)) {
                        isValid = false;
                        errorMessage = "PLEASE_ENTER_A_VALID_CUSTOMER_BEFORE_CONTINUING";
                    }
                }

                if(!isValid) {
                    errorMessage += ":currentbusinessunit";
                }
            }
            
            // check association duplication
            if (isValid && request.getAddedAssociationList() != null && request.getAddedAssociationList().size() > 0) {
                List<AcIdAssociation> duplicateAssociations = new ArrayList<>();
                for (AcIdAssociation association : request.getAddedAssociationList()) {
                    AcIdAssociation acIdAssociation = accessControlDAO.getLoginAssociation(association.getAssociation(), association.getAssociationType());
                    if (acIdAssociation != null) {
                        duplicateAssociations.add(acIdAssociation);
                    }
                }

                if (duplicateAssociations.size() > 0) {
                    isValid = false;
                    errorMessage = "DUPLICATE_ASSOCIATION";
                    errorMessage += ":loginiddetails";
                    response.setDuplicateAssociations(duplicateAssociations);
                }
            }

            Session session = sessionFactory.getCurrentSession(); // since the method is already transactional, we can use current session, opening another session and transaction will cause ambiguity
            try{

                if(isValid && request.getCreatePersonnelRecord()) {
                    TmPersonnelMasterSaveUpdateDTO tmPersonnelMasterSaveRequestDTO = preparePersonnelMasterDTOFromLoginIdInfo(request);
                    TmPersonnelMasterSaveUpdateDTO tmPersonnelMasterSaveResponseDTO = trainingManagementService.saveOrUpdatePersonnelMaster(tmPersonnelMasterSaveRequestDTO, session);
                    if(!isNullorEmpty(tmPersonnelMasterSaveResponseDTO.getMessage())) {
                        isValid = false;
                        errorMessage = tmPersonnelMasterSaveResponseDTO.getMessage();
                    } else {
                        acIdsDTO.setPersonnelId(tmPersonnelMasterSaveResponseDTO.getTmPersonnelDTO().getPersonnelId());
                    }
                }

                if(isValid) {
                    PersonnelIdFindFormResponseListDTO personnelList = tmPersonnelDAO.getTmPersonnelRecordList(businessUnitList, null, request.getLoginid(), null,
                            null, null, null, null, null, null, null, null, null);
                    if(!isNull(personnelList.getPersonnelIdList()) && personnelList.getPersonnelIdList().size() > 0) {
                        String deptNumToSync = (!isNull(request.getCurrentBusinessUnit())
                                && !isNullorEmpty(request.getCurrentBusinessUnit().getDeptNum())
                                && !request.getCurrentBusinessUnit().getDeptNum().equals(personnelList.getPersonnelIdList().get(0).getDeptNum()))
                                ? request.getCurrentBusinessUnit().getDeptNum() : null;
                        this.saveTmPersonnelRelatedData(personnelList, session, deptNumToSync, acIdsDTO);
                    }
                    if(!isNull(acIdsDTO)) {
                    PropertyHelper.copyProperties(request.getAcIds(), acIdsToSave, PropertyHelper.getNullPropertyNames(acIdsDTO));

                    if(acIdsToSave.getAcIdsPk() == 0) {
                        acIdsToSave.setShowStatus("T");
                        acIdsToSave.setRStatus("A");
                        // acIdsToSave.setDmLimitedUser("F");
                        acIdsToSave.setRevision(1);
                        createNew = true;

                        for (AcIdSecgrpRel securityGroup: request.getSecurityGroups()) {
                            securityGroup.setLoginid(request.getLoginid());
                            securityGroup.setDateModified(dateUtils.getCurrentUTCDate());
                            securityGroup.setWhoModified(userInfo.getLoginId());
                        }
                    } else {
                        existingAcIds = accessControlDAO.getLoginId(session, acIdsToSave.getLoginid());
                        acIdsToSave.setRevision(existingAcIds.getRevision() + 1);
                        acIdsToSave.setPasswd(existingAcIds.getPasswd());
                        acIdsToSave.setPasswordSalt(existingAcIds.getPasswordSalt());
                        acIdsToSave.setPasswdExpireDate(existingAcIds.getPasswdExpireDate());
                        acIdsToSave.setPasswordChgDate(existingAcIds.getPasswordChgDate());
                        acIdsToSave.setPasswordChged(existingAcIds.getPasswordChged());
                        acIdsToSave.setPin(existingAcIds.getPin());
                        acIdsToSave.setPinSalt(existingAcIds.getPinSalt());
                        acIdsToSave.setPinChgDate(existingAcIds.getPinChgDate());
                        acIdsToSave.setChgPinNextLogin(existingAcIds.getChgPinNextLogin());
                        session.evict(existingAcIds);
                        createNew = false;
                    }

                    if(acIdsDTO.isAcIdsCommentTextUpdated()) {
                        acIdsToSave.setCommentsMtsn(memoService.saveMemo("AC", "???", acIdsDTO.getAcIdsCommentText(), acIdsToSave.getCommentsMtsn()));
                    }

                    acIdsToSave.setDateModified(dateUtils.getCurrentUTCDate());
                    acIdsToSave.setWhoModified(userInfo.getLoginId());
                    if(!isNull(request.getIsPersonnelIdRecordModified()) && request.getIsPersonnelIdRecordModified() && !isNull(personnelListWithLoginId) && !isNull(personnelListWithLoginId.getPersonnelIdList()) && personnelListWithLoginId.getPersonnelIdList().size() > 0){
                        acIdsToSave.setPersonnelId(personnelListWithLoginId.getPersonnelIdList().get(0).getPersonnelId());
                        personnelListWithLoginId.getPersonnelIdList().get(0).setLoginId(acIdsToSave.getLoginid());
                        this.saveTmPersonnelRelatedData(personnelListWithLoginId, session, null, acIdsDTO);
                    }

                    if(createNew) {
                        accessControlDAO.saveLoginIdWithSecurityGroups(acIdsToSave, request.getSecurityGroups(), session);
                    } else {
                        accessControlDAO.saveOrUpdateLoginId(acIdsToSave, createNew, session);
                    }

                    acIdsDTO = new AcIdsDTO();
                    PropertyHelper.copyProperties(acIdsToSave, acIdsDTO, PropertyHelper.getNullPropertyNames(acIdsToSave));
                    response.setAcIds(acIdsDTO);
                }

                    if(request.getAddedCountryCodeList() != null && request.getAddedCountryCodeList().size() > 0) {
                        for(GCountryCode countryCode: request.getAddedCountryCodeList()) {
                            AcIdCountryCodeRel acIdCountryCodeRel = new AcIdCountryCodeRel();
                            acIdCountryCodeRel.setCountryCode(countryCode.getCountryCode());
                            acIdCountryCodeRel.setLoginid(request.getLoginid());
                            acIdCountryCodeRel.setDateModified(dateUtils.getCurrentUTCDate());
                            acIdCountryCodeRel.setWhoModified(userInfo.getLoginId());
                            acIdCountryCodeRel.setRecordStatus("ADDED");
                            accessControlDAO.addOrDeleteAcIdCountryCode(acIdCountryCodeRel, true, session);
                        }
                    }

                    if(request.getDeletedCountryCodeList() != null && request.getDeletedCountryCodeList().size() > 0) {
                        for(GCountryCode countryCode: request.getDeletedCountryCodeList()) {
                            AcIdCountryCodeRel acIdCountryCodeRel = accessControlDAO.getAcIdCountryCodeRelByLoginIdAndCountryCode(
                                    request.getLoginid(), countryCode.getCountryCode(), session);

                            acIdCountryCodeRel.setDateModified(dateUtils.getCurrentUTCDate());
                            acIdCountryCodeRel.setWhoModified(userInfo.getLoginId());
                            acIdCountryCodeRel.setRecordStatus("REMOVED");
                            accessControlDAO.addOrDeleteAcIdCountryCode(acIdCountryCodeRel, false, session);
                        }
                    }

                    if(request.getAddedAssociationList()!= null && request.getAddedAssociationList().size() > 0) {
                        for(AcIdAssociation association: request.getAddedAssociationList()) {
                            AcIdAssociation acIdAssociation = new AcIdAssociation();
                            acIdAssociation.setAssociation(association.getAssociation());
                            acIdAssociation.setAssociationType(association.getAssociationType());
                            acIdAssociation.setLoginid(request.getLoginid());
                            acIdAssociation.setDateModified(dateUtils.getCurrentUTCDate());
                            acIdAssociation.setWhoModified(userInfo.getLoginId());
                            accessControlDAO.addOrDeleteAcIdAssociation(acIdAssociation, true, session);
                        }
                    }

                    if(request.getDeletedAssociationList() != null && request.getDeletedAssociationList().size() > 0) {
                        for(AcIdAssociation association: request.getDeletedAssociationList()) {
                            AcIdAssociation acIdAssociation = accessControlDAO.getLoginAssociation(association.getAssociation(), association.getAssociationType(), session);

                            acIdAssociation.setDateModified(dateUtils.getCurrentUTCDate());
                            acIdAssociation.setWhoModified(userInfo.getLoginId());
                            accessControlDAO.addOrDeleteAcIdAssociation(acIdAssociation, false, session);
                        }
                    }

                    //Save AcIdsBUM
                    if(request.getCurrentBusinessUnit() != null) {
                        AcIdsBum acIdsBum = new AcIdsBum();
                        CurrentBusinessUnitDTO currentBusinessUnitDTO = request.getCurrentBusinessUnit();
                        if(currentBusinessUnitDTO.isCommentTextUpdated()) {
                            currentBusinessUnitDTO.setCommentsMtsn(memoService.saveMemo("AC", request.getBusinessUnit(), currentBusinessUnitDTO.getCommentText(), currentBusinessUnitDTO.getCommentsMtsn()));
                        }
                        PropertyHelper.copyProperties(currentBusinessUnitDTO, acIdsBum, PropertyHelper.getNullPropertyNames(currentBusinessUnitDTO));
                        createNew = currentBusinessUnitDTO.getAcIdsBumPk() == 0;
                        if(createNew) {
                            acIdsBum.setLoginid(request.getLoginid());
                            acIdsBum.setProjectAccess("D");
                        }
                        acIdsBum.setRevision(acIdsBum.getRevision() + 1);
                        acIdsBum.setDateRevised(dateUtils.getCurrentUTCDate());
                        acIdsBum.setRevisedBy(userInfo.getLoginId());
                        accessControlDAO.saveOrUpdateAcIdsBum(acIdsBum, createNew, session);

                        currentBusinessUnitDTO = new CurrentBusinessUnitDTO();
                        PropertyHelper.copyProperties(acIdsBum, currentBusinessUnitDTO, PropertyHelper.getNullPropertyNames(acIdsBum));
                        getCurrentBusinessUnitDetails(currentBusinessUnitDTO);
                        response.setCurrentBusinessUnit(currentBusinessUnitDTO);
                    }

                } else {
                    response.setMessage(errorMessage);
                }
            } catch (Exception ex) {
                throw ex;
            }

        }

        return response;
    }

    private TmPersonnelMasterSaveUpdateDTO preparePersonnelMasterDTOFromLoginIdInfo (SaveLoginIdRequestDTO request) {
        TmPersonnelMasterSaveUpdateDTO tmPersonnelMasterSaveUpdateDTO = new TmPersonnelMasterSaveUpdateDTO();
        TmPersonnelDTO tmPersonnelDTO = new TmPersonnelDTO();
        AcIdsDTO acIdsDTO = request.getAcIds();

        tmPersonnelDTO.setPersonnelId(isNullorEmpty(request.getLoginid()) ? request.getLoginid() : request.getLoginid().toUpperCase());
        tmPersonnelDTO.setLoginid(request.getLoginid());
        tmPersonnelDTO.setFirstname(acIdsDTO.getFirstname());
        tmPersonnelDTO.setLastname(acIdsDTO.getLastname());
        tmPersonnelDTO.setBusinessUnit(acIdsDTO.getDfltBusinessUnit());
        tmPersonnelDTO.setFirstInitial(acIdsDTO.getFirstInitial());
        tmPersonnelDTO.setPhone(acIdsDTO.getPhone());
        tmPersonnelDTO.setPhoneExtension(acIdsDTO.getPhoneExtension());
        tmPersonnelDTO.setEmail(acIdsDTO.getEmail());
        tmPersonnelDTO.setValidDl("F");
        tmPersonnelDTO.setDevPlanCreated("F");

        CurrentBusinessUnitDTO currentBusinessUnitDTO = request.getCurrentBusinessUnit();
        if(currentBusinessUnitDTO != null) {
            tmPersonnelDTO.setDeptNum(currentBusinessUnitDTO.getDeptNum());
            tmPersonnelDTO.setWorkShift(currentBusinessUnitDTO.getWorkShift());
        }

        tmPersonnelMasterSaveUpdateDTO.setTmPersonnelDTO(tmPersonnelDTO);
        tmPersonnelMasterSaveUpdateDTO.setBusinessUnit(acIdsDTO.getDfltBusinessUnit());
        tmPersonnelMasterSaveUpdateDTO.setIsNew(true);
        tmPersonnelMasterSaveUpdateDTO.setBypassValidation(true);
        tmPersonnelMasterSaveUpdateDTO.setUserAcceptedWarnings(false);

        return tmPersonnelMasterSaveUpdateDTO;
    }

    public LoginIdResponseDTO activateOrDeleteLoginId(DeleteLoginIdRequestDTO request) throws SQLException {
        LoginIdResponseDTO response = new LoginIdResponseDTO();
        AcIds acIdsToDelete = accessControlDAO.getLoginId(request.getLoginid());
        if(acIdsToDelete != null) {
            if(acIdsToDelete.getRStatus().equals("A")) {
                acIdsToDelete.setRStatus("I");
            } else {
                acIdsToDelete.setRStatus("A");
            }

            acIdsToDelete.setRevision(acIdsToDelete.getRevision() + 1);
            acIdsToDelete.setWhoModified(userInfo.getLoginId());
            acIdsToDelete.setDateModified(dateUtils.getCurrentUTCDate());
            accessControlDAO.saveOrUpdateLoginId(acIdsToDelete, false);
            AcIdsDTO acIdsDTO = new AcIdsDTO();
            PropertyHelper.copyProperties(acIdsToDelete, acIdsDTO, PropertyHelper.getNullPropertyNames(acIdsToDelete));
            response.setAcIds(acIdsDTO);
            if(acIdsDTO.getRStatus().equals("A")) {
                AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(request.getLoginid(), userInfo.getBusinessUnit());
                if(acIdsBum != null) {
                    CurrentBusinessUnitDTO currentBusinessUnitDTO = new CurrentBusinessUnitDTO();
                    PropertyHelper.copyProperties(acIdsBum, currentBusinessUnitDTO, PropertyHelper.getNullPropertyNames(acIdsBum));
                    getCurrentBusinessUnitDetails(currentBusinessUnitDTO);
                    response.setCurrentBusinessUnit(currentBusinessUnitDTO);
                }
                response.setCountryCodeList(accessControlDAO.getCountryCodeByLoginId(request.getLoginid()));
            }
        }

        return response;
    }

    public void massUpdateAcIdsBum(LoginIdMassUpdateRequestDTO request) throws Exception {
        accessControlDAO.massUpdateAcIdsBum(request, userInfo.getLoginId());
    }

    public SuccessDTO clearFailedLoginCount(LoginIdRequestDTO request) {
        SuccessDTO response = new SuccessDTO();
        AcIds acIds = accessControlDAO.getLoginId(request.getLoginid());
        acIds.setFailedLogins(0);
        acIds.setRevision(acIds.getRevision() + 1);
        response.setSuccess(accessControlDAO.saveOrUpdateLoginId(acIds, false));
        return response;
    }

    public AcIdCountryCodeRelAuditResponseDTO getLoginIdCountryCodeAuditTrail(LoginIdRequestDTO request) {
        AcIdCountryCodeRelAuditResponseDTO response = new AcIdCountryCodeRelAuditResponseDTO();
        response.setAcIdCountryCodeRelAuditList(accessControlDAO.getAcIdCountryCodeRelAuditByLoginId(request.getLoginid()));
        return response;
    }

    public AcIdsAuditResponseDTO getLoginIdAuditTrail(LoginIdRequestDTO request) {
        AcIdsAuditResponseDTO response = new AcIdsAuditResponseDTO();
        response.setAcIdsAuditList(accessControlDAO.getLoginIdAuditByLoginId(request.getLoginid()));
        return response;
    }

    public AcIdsBumAuditResponseDTO getCurrentBusinessUnitAuditTrail(LoginIdRequestDTO request) {
        AcIdsBumAuditResponseDTO response = new AcIdsBumAuditResponseDTO();
        response.setAcIdsBumAuditList(accessControlDAO.getCurrentBusinessUnitAuditTrail(request.getLoginid(), userInfo.getBusinessUnit()));
        return response;
    }

    public LoginIdProjectAccessResponseDTO getLoginIdProjectAccess(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        LoginIdProjectAccessResponseDTO response = new LoginIdProjectAccessResponseDTO();
        List<ProjectAccessLoginIdDTO> projectAccessLoginIdDTOList = accessControlDAO
                .getLoginIdProjectAccess(loginId, businessUnit, businessUnitList);

        response.setProjectAccessLoginIdList(projectAccessLoginIdDTOList);
        return response;
    }

    public LoginIdProjectAccessHistoryResponseDTO getLoginIdProjectAccessHistory(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        LoginIdProjectAccessHistoryResponseDTO response = new LoginIdProjectAccessHistoryResponseDTO();
        List<GProjectIdRelAudit> loginIdSupplierAccessHistoryDTOS = accessControlDAO
                .getLoginIdProjectAccessHistory(loginId, businessUnit, businessUnitList);

        response.setgProjectIdRelAuditList(loginIdSupplierAccessHistoryDTOS);

        return response;
    }

    public LoginIdProjectAccessAllBusinessUnitsResponseDTO getLoginIdProjectAccessAllBusinessUnits(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        LoginIdProjectAccessAllBusinessUnitsResponseDTO response = new LoginIdProjectAccessAllBusinessUnitsResponseDTO();
        List<ProjectAccessBusinessUnitDTO> projectAccessBusinessUnitDTOList = accessControlDAO
                .getLoginIdProjectAccessAllBusinessUnits(loginId, businessUnitList);

        response.setProjectAccessBusinessUnitList(projectAccessBusinessUnitDTOList);
        return response;
    }

    public void deleteLoginIdProjectAccess(DeleteLoginIdProjectAccessRequestDTO request) throws Exception {
        Long gProjectIdRelPk = request.getgProjectIdRelPk();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.deleteLoginIdProjectAccess(gProjectIdRelPk, whoModified);
    }

    public void saveLoginIdProjectAccess(LoginIdProjectAccessSaveRequestDTO request) throws Exception {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        String project = request.getProject();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.saveLoginIdProjectAccess(loginId, businessUnit, project, whoModified);
    }
    
    public AllBusinessUnitResponseDTO getAllBusinessUnits(LoginIdRequestDTO request) {
        AllBusinessUnitResponseDTO response = new AllBusinessUnitResponseDTO();
        response.setBusinessUnitList(accessControlDAO.getAllBusinessUnits(request.getLoginid()));
        return response;
    }
    
    private void saveTmPersonnelRelatedData(PersonnelIdFindFormResponseListDTO personnelListWithLoginId, Session session, String deptNum, AcIdsDTO acIdsDTO) throws SQLException, Exception{
        TmPersonnel tmPersonnel = tmPersonnelDAO.getTmPersonnelRecordByPk(personnelListWithLoginId.getPersonnelIdList().get(0).getTmPersonnelPk());
        tmPersonnel.setLoginid(personnelListWithLoginId.getPersonnelIdList().get(0).getLoginId());
        if (acIdsDTO != null) {
            if (acIdsDTO.getFirstname() != null && !Objects.equals(acIdsDTO.getFirstname(), tmPersonnel.getFirstname()))           { tmPersonnel.setFirstname(acIdsDTO.getFirstname()); }
            if (acIdsDTO.getLastname() != null && !Objects.equals(acIdsDTO.getLastname(), tmPersonnel.getLastname()))               { tmPersonnel.setLastname(acIdsDTO.getLastname()); }
            if (acIdsDTO.getFirstInitial() != null && !Objects.equals(acIdsDTO.getFirstInitial(), tmPersonnel.getFirstInitial()))   { tmPersonnel.setFirstInitial(acIdsDTO.getFirstInitial()); }
            if (acIdsDTO.getPhone() != null && !Objects.equals(acIdsDTO.getPhone(), tmPersonnel.getPhone()))                       { tmPersonnel.setPhone(acIdsDTO.getPhone()); }
            if (acIdsDTO.getPhoneExtension() != null && !Objects.equals(acIdsDTO.getPhoneExtension(), tmPersonnel.getPhoneExtension())) { tmPersonnel.setPhoneExtension(acIdsDTO.getPhoneExtension()); }
            if (acIdsDTO.getInspStampId() != null && !Objects.equals(acIdsDTO.getInspStampId(), tmPersonnel.getInspStampId()))     { tmPersonnel.setInspStampId(acIdsDTO.getInspStampId()); }
            if (acIdsDTO.getEmail() != null && !Objects.equals(acIdsDTO.getEmail(), tmPersonnel.getEmail()))                       { tmPersonnel.setEmail(acIdsDTO.getEmail()); }
        }
        tmPersonnel.setRevision(tmPersonnel.getRevision() + 1);
        tmPersonnel.setWhoModified(userInfo.getLoginId());
        tmPersonnel.setDateModified(dateUtils.getCurrentUTCDate());

        TmPersonnelBum tmPersonnelBum = tmPersonnelDAO.getTmPersonnelBumRecordByPk(personnelListWithLoginId.getPersonnelIdList().get(0).getTmPersonnelBumPk());
        tmPersonnelBum.setRevision(tmPersonnelBum.getRevision() + 1);
        tmPersonnelBum.setWhoModified(userInfo.getLoginId());
        tmPersonnelBum.setDateModified(dateUtils.getCurrentUTCDate());
        if (!isNullorEmpty(deptNum)) {
            tmPersonnelBum.setDeptNum(deptNum);
        }

        if (session == null) {
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnel);
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnelBum);
        } else {
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnel, session);
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnelBum, session);
        }

        TmPersonnelAudit tmPersonnelAudit =  new TmPersonnelAudit();
        BeanUtils.copyProperties(tmPersonnel, tmPersonnelAudit);
        TmPersonnelBumAudit tmPersonnelBumAudit =  new TmPersonnelBumAudit();
        BeanUtils.copyProperties(tmPersonnelBum, tmPersonnelBumAudit);

        if (session == null) {
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnelAudit);
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnelBumAudit);
        } else {
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnelAudit, session);
            tmPersonnelDAO.saveOrUpdateObject(tmPersonnelBumAudit, session);
        }
    }
    
    public MassDocReassignQueryResponseDTO getMassDocsReassignmentQueryResult(MassDocumentReassignRequestDTO request) throws Exception {
        MassDocReassignQueryResponseDTO response = null;
        List<String> businessUnitList;
        if(request.getQueryLbu()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response = "SUPERVISOR".equals(request.getQueryBy())
                    ? accessControlDAO.getMassDocReassignQueryResult(request.getSupervisor(), businessUnitList)
                    : accessControlDAO.getMassDocReassignQueryResult(request.getSeqNumber(), request.getAssignedTo(), request.getAuthor(), request.getModuleList(), businessUnitList);
        return response;
    }
    
    public MassDocumentReassignmentUpdateRequestDTO updateMassDocsReassignment(MassDocumentReassignmentUpdateRequestDTO request) throws SQLException, Exception{
        MassDocumentReassignmentUpdateRequestDTO response = new MassDocumentReassignmentUpdateRequestDTO();
        List<MassDocReassignQueryRespObj> docList = request.getDocList();
        if(!isNull(docList) && !docList.isEmpty() && (!isNullorEmpty(request.getNewAssignedTo()) || !isNullorEmpty(request.getNewAuthor()) || !isNullorEmpty(request.getNewSupervisor()))){
            BaseDTO baseResponse = null;
            if(!isNullorEmpty(request.getNewAssignedTo())){
                baseResponse = nonconformanceService.validateAssignToData(request.getNewAssignedTo());
            } else if(!isNullorEmpty(request.getNewAuthor())){
                baseResponse = nonconformanceService.validateAssignToData(request.getNewAuthor());
            } else if(!isNullorEmpty(request.getNewSupervisor())) {
                baseResponse = nonconformanceService.validateAssignToData(request.getNewSupervisor());
            }
            if(!isNullorEmpty(baseResponse.getMessage())){
                response.setMessage(baseResponse.getMessage());
                return response;
            }
            Session session = sessionFactory.openSession();
            
            Transaction transaction = null;
            try {
                transaction = session.beginTransaction();
                transaction.setTimeout(1000);
                String newAssignedTo = request.getNewAssignedTo();
                String newAuthor = request.getNewAuthor();
                String newSupervisor = request.getNewSupervisor();
                String whoModified = userInfo.getLoginId();
                for(MassDocReassignQueryRespObj docRecord: docList){
                    if(!docRecord.getBusinessUnit().equals(request.getBusinessUnit())){
                        continue;
                    }
                    Date currDbDate = dateUtils.getCurrentUTCDate();
                    if(!isNullorEmpty(newSupervisor)) {
                        this.updateLoginRecord(session, docRecord, whoModified, currDbDate, newSupervisor);
                    } else {
                        String module = docRecord.getModule();
                        switch(module){
                            case "AM":
                                this.updateAmRecord(session, docRecord, whoModified, currDbDate, newAssignedTo);
                                break;
                            case "CA":
                                this.updateCaRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
                            case "CH":
                                this.updateChRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
                            case "DM":
                                this.updateDmRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
                            case "NC":
                                this.updateNcRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
                            case "CM":
                                this.updateCmRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
                            case "APQ":
                                this.updateApqRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
                            case "FME":
                                this.updateFmeRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
                            case "RSK":
                                this.updateRskRecord(session, docRecord, whoModified, currDbDate, newAssignedTo, newAuthor);
                                break;
//                            Commented out this code as we are not sure about the other use cases of this module
//                            case "SPR":
//                            SprIdentification sprRecord = supplierPerformanceDAO.getSprIdentificationRecord(session, docRecord.getSequence(), docRecord.getBusinessUnit()) ;
//                            if (!isNull(sprRecord)) {
//                                SprIdentificationHist sprRecordHist = new SprIdentificationHist();
//                                if(!isNullorEmpty(newAssignedTo)){
//                                    sprRecord.setWhoResp(newAssignedTo);
//                                    docRecord.setAssigned(newAssignedTo);
//                                }
//                                else if(!isNullorEmpty(newAuthor)){
//                                    sprRecord.setSprInspector(newAuthor);
//                                    docRecord.setAuthor(newAuthor);
//                                }
//                                sprRecord.setRevision(sprRecord.getRevision() + 1);
//                                sprRecord.setWhoModified(whoModified);
//                                sprRecord.setDateModified(currDbDate);
//                                BeanUtils.copyProperties(sprRecord, sprRecordHist);
//                                session.update(sprRecord);
//                                session.save(sprRecordHist);
//                            }
//                            break;
                            default:
                                break;
                        }
                    }
                }

                transaction.commit();
                session.close();
            } catch ( Exception e ) {
                if ( transaction != null ) {
                    transaction.rollback();
                }

                session.close();
                throw e;
            }
//            accessControlDAO.updateMassRecReassignment(docList, request.getNewAssignedTo(), request.getNewAuthor(), userInfo.getLoginId());
        }
        response.setDocList(docList);
        return response;
    }
    
    private void updateAmRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo ) throws SQLException, Exception{
        AmRecord amRecord = auditDAO.getAmRecord(session, docRecord.getSequence(), docRecord.getBusinessUnit());
        if (!isNull(amRecord)) {
            AmRecordHist amRecordHist = new AmRecordHist();
            amRecord.setAssignedTo(newAssignedTo);
            amRecord.setRevision(amRecord.getRevision() + 1);
            amRecord.setWhoModified(whoModified);
            amRecord.setDateModified(currDbDate);
            docRecord.setAssigned(newAssignedTo);
            amRecord.setLastEscLoginid("");
            // escalation values
            List<String> buList = new ArrayList<>();
//            buList.add(amRecord.getBusinessUnit());
            buList = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
            AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), buList);
            if ( "T".equals(amType.getResetEscIfReassign()) && amType.getEscNotify() != null ) {
                Date dateToday = dateUtils.getCurrentUTCDate();
                int escNotify = amType.getEscNotify().intValue();
                amRecord.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotify, amRecord.getBusinessUnit()));
            }
            AmTypeExt amTypeExObj = amType.getAmTypeExt();
            BeanUtils.copyProperties(amRecord, amRecordHist);
            session.update(amRecord);
            session.save(amRecordHist);
            if(!isNullorEmpty(newAssignedTo) && amTypeExObj != null){
                notificationTemplateService.writeEmailRecordForAm(amRecord, amTypeExObj.getNotiTempltAssigned(), "", false, newAssignedTo, "");
            }
        }
    }
    
    private void updateNcRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws SQLException, Exception{
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(session, docRecord.getSequence(), docRecord.getBusinessUnit()) ;
        if (!isNull(ncRecord)) {
            NonconformHist ncRecordHist = new NonconformHist();
            if(!isNullorEmpty(newAssignedTo)){
                ncRecord.setNcWhoResp(newAssignedTo);
                docRecord.setAssigned(newAssignedTo);
                NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistForBu(session, ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
                if (!isNull(ncTypeObj)) {
                    nonconformanceService.reassignNc(session, ncRecord, ncRecord.getBusinessUnit(), ncTypeObj, newAssignedTo, null, false); // TODO SESSION
                }
            }
            else if(!isNullorEmpty(newAuthor)){
                ncRecord.setNcInspector(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            ncRecord.setRevision(ncRecord.getRevision() + 1);
            ncRecord.setWhoModified(whoModified);
            ncRecord.setDateModified(currDbDate);
            BeanUtils.copyProperties(ncRecord, ncRecordHist);
            session.update(ncRecord);
            session.save(ncRecordHist);
        }
    }
    
     private void updateDmRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws SQLException, Exception{
        DmDocument dmRecord = dmDocumentDAO.getupperLevelDocument(session, docRecord.getBusinessUnit(), docRecord.getSequence(), false) ;
        if (!isNull(dmRecord)) {
            DmDocumentHist dmRecordHist = new DmDocumentHist();
            if(!isNullorEmpty(newAssignedTo)){
                dmRecord.setWhoResp(newAssignedTo);
                docRecord.setAssigned(newAssignedTo);
                dmRecord.setLastEscLoginid("");
            }
            else if(!isNullorEmpty(newAuthor)){
                dmRecord.setDocAuthor(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            dmRecord.setRevision(dmRecord.getRevision() + 1);
            dmRecord.setWhoModified(whoModified);
            dmRecord.setDateModified(currDbDate);
            String dmsn = Long.toString(dmRecord.getDmsn()); // TODO
            BeanUtils.copyProperties(dmRecord, dmRecordHist);
            session.update(dmRecord);
            session.save(dmRecordHist);
            if(!isNullorEmpty(newAssignedTo)){
                emailService.createEmailRecord(session,dmsn, "DM", dmRecord.getWhoResp(), dmRecord.getDmStatus(),
                        userInfo.getLoginId(), dmRecord.getBusinessUnit(), null, null,
                        null, ((dmRecord.getNcsn() == null) ? 0 : dmRecord.getNcsn()), 0, null,  null,
                        null, null,  false,
                        false,"", "", "", null, null, "REASSIGN");
            }
        }
    }
     
    private void updateCaRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws SQLException, Exception{
        Correct caRecord = correctiveActionDAO.getCaRecords(session, docRecord.getBusinessUnit(), docRecord.getSequence());
        if (!isNull(caRecord)) {
            CorrectHist caRecordHist = new CorrectHist();
            if(!isNullorEmpty(newAssignedTo)){
                caRecord.setCaWhoResp(newAssignedTo);
                docRecord.setAssigned(newAssignedTo);
                List<String> businessUnitList = businessUnitService.getBusinessUnitListWithSession(session, caRecord.getBusinessUnit());
                CaTypeHistDTO caTypeObj = caTypeDAO.getCaTypeHistDTO(session, caRecord.getCaType(), caRecord.getTypeRev(), businessUnitList);
                if (!isNull(caTypeObj)) {
                    this.reassignCaForMassDoc(session, caRecord, caRecord.getBusinessUnit(), caTypeObj, newAssignedTo, false, whoModified);
                }
            }
            else if(!isNullorEmpty(newAuthor)){
                caRecord.setCaInspector(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            caRecord.setRevision(caRecord.getRevision() + 1);
            caRecord.setWhoModified(whoModified);
            caRecord.setDateModified(currDbDate);
            BeanUtils.copyProperties(caRecord, caRecordHist);
            session.update(caRecord);
            session.save(caRecordHist);
        }
    }
    
    private void reassignCaForMassDoc(Session session, Correct correctObj, String businessUnit, CaTypeHistDTO caTypeObj, String assignedTo, boolean isProcessing, String whoModified) throws SQLException, Exception {
        //EnumTypes.EMAIL_TYPE emailType = EnumTypes.EMAIL_TYPE.ASSIGN;
        logger.debug("reassignCaForMassDoc unused assignedTo: " + assignedTo);
        logger.debug("reassignCaForMassDoc unused whoModified: " + whoModified);
        if ("T".equals(caTypeObj.getResetEscIfReassign()) || isProcessing) {
            correctObj.setLastEscLoginid("");
            //List all state in which escalation is required when processing or reassignment
            if ("NEW".equals(correctObj.getCaStatus())) {
                Integer escNotifyNEW = caTypeObj.getEscNotifyNew();
                if (escNotifyNEW != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyNEW, businessUnit));
                }
            }
            if ("WA".equals(correctObj.getCaStatus())) {
                Integer escNotifyWa = caTypeObj.getEscNotifyWa();
                if (escNotifyWa != null && "T".equals(caTypeObj.getResetEscIfReassign())) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyWa, businessUnit));
                }
                //emailType = EnumTypes.EMAIL_TYPE.APPROVALS;
            }
            if ("WFL".equals(correctObj.getCaStatus())) {
                Integer escNotifyWFL = caTypeObj.getEscNotifyWfl();
                if (escNotifyWFL != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyWFL, businessUnit));
                }
            }
            if ("WCL".equals(correctObj.getCaStatus())) {
                Integer escNotifyWCL = caTypeObj.getEscNotifyWcl();
                if (escNotifyWCL != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    correctObj.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyWCL, businessUnit));
                }
            }
        }
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(correctObj.getBusinessUnit());
        if((caTypeObj.getUseEmailForCa() == null || caTypeObj.getUseEmailForCa().isEmpty()) && gBusinessUnit != null) {           
            caTypeObj.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
        }
        if("T".equals(caTypeObj.getUseEmailForCa())) {
            notificationTemplateService.writeEmailRecordForCa(correctObj, caTypeObj.getNotiTempltReassigned(), null, false, "", null, false, "", false, false, false);
        }
    }
    
    private void updateChRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws SQLException, Exception{
        ChIdentification chRecord = complaintHandlingDAO.getChRecord(session, docRecord.getSequence(), docRecord.getBusinessUnit());
        if (!isNull(chRecord)) {
            ChIdentificationAudit chRecordHist = new ChIdentificationAudit();
            if(!isNullorEmpty(newAssignedTo)){
                chRecord.setChWhoResp(newAssignedTo);
                docRecord.setAssigned(newAssignedTo);
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(chRecord.getBusinessUnit());
                ChType chType = complaintHandlingDAO.getChType(session, chRecord.getChType(), businessUnitList, "A");
                if (!isNull(chType)) {
                    this.setEscalationDate(session, chType, chRecord, chRecord.getBusinessUnit());
                }
            }
            else if(!isNullorEmpty(newAuthor)){
                chRecord.setChAuthor(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            chRecord.setRevision(chRecord.getRevision() + 1);
            chRecord.setWhoModified(whoModified);
            chRecord.setDateModified(currDbDate);
            BeanUtils.copyProperties(chRecord, chRecordHist);
            session.update(chRecord);
            session.save(chRecordHist);
            if(!isNullorEmpty(newAssignedTo)){
                String customEmailValue = "";
                if (!isNullorEmpty(chRecord.getCustomerNumber())) {
                    customEmailValue = " Customer: " + chRecord.getCustomerNumber();
                }
                emailService.createEmailRecord(session, chRecord.getChnumber(), "CH", chRecord.getChWhoResp(), chRecord.getChStatus(),
                        userInfo.getLoginId(), chRecord.getBusinessUnit(), null, null, customEmailValue, chRecord.getChsn(),
                        0, chRecord.getChQtyCh(), null, null, null, false, false, "", "", "", chRecord.getChSummary(), null, "REASSIGN");
            }
        }
 
    }

    private void updateCmRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws Exception {
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(session, docRecord.getSequence(), docRecord.getBusinessUnit());
        if (!isNull(cmRecord)) {
            if(!isNullorEmpty(newAssignedTo)) {
                List<String> buList = businessUnitService.getBusinessUnitList(session, docRecord.getBusinessUnit());
                CmTypeHist typeHist = cmTypeDAO.getCmTypeHistByRevision(session, cmRecord.getCmType(), cmRecord.getTypeRev(), buList);
                changeManagementService.prepareCmRecordForSaving(cmRecord, whoModified, currDbDate);
                cmRecord.setLastEscLoginid(null);
                List<CmAppr> cmApprList = changeManagementDAO.getApprovalsForCmRecord(session, cmRecord.getCmsn(), cmRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDao.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(typeHist.getUseEmailForCm()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                changeManagementService.populateReassignFieldsAndSendEmail(cmRecord, typeHist, newAssignedTo, "",
                        "", sendEmail, false, cmApprList);
                docRecord.setAssigned(newAssignedTo);
            } else if (!isNullorEmpty(newAuthor)) {
                changeManagementService.prepareCmRecordForSaving(cmRecord, whoModified, currDbDate);
                cmRecord.setCmInspector(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            changeManagementDAO.saveOrUpdateCmRecord(session, cmRecord);
            changeManagementService.updateActionHistory(session, cmRecord, cmRecord.getBusinessUnit(), cmRecord.getCmWhoResp(), cmRecord.getCmStatus(),
                    cmRecord.getCmStatus(), "", 0L);
        }
    }

    private void updateApqRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws Exception {
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(session, docRecord.getSequence(), docRecord.getBusinessUnit());
        if (!isNull(apqRecord)) {
            if(!isNullorEmpty(newAssignedTo)) {
                List<String> buList = businessUnitService.getBusinessUnitList(session, docRecord.getBusinessUnit());
                ApqTypeHist typeHist = apqTypeDAO.getApqTypeHist(session, apqRecord.getApqType(), apqRecord.getTypeRev(), buList);
                advProductQualityService.prepareApqRecordForSaving(apqRecord, whoModified, currDbDate);
                List<ApqAppr> apqApprList = advProductQualityDAO.getApprovalsForApqRecord(session, apqRecord.getApqsn(), apqRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDao.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                advProductQualityService.populateReassignFieldsAndSendEmail(apqRecord, typeHist, newAssignedTo, "",
                        "", sendEmail, false, apqApprList);
                docRecord.setAssigned(newAssignedTo);
            } else if (!isNullorEmpty(newAuthor)) {
                advProductQualityService.prepareApqRecordForSaving(apqRecord, whoModified, currDbDate);
                apqRecord.setApqInspector(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            advProductQualityDAO.updateApqRecord(session, apqRecord);
            advProductQualityService.updateActionHistory(session, apqRecord, apqRecord.getBusinessUnit(), userInfo.getLoginId(), apqRecord.getApqStatus(),
                    apqRecord.getApqStatus(), "", 0L);
        }
    }

    private void updateFmeRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws Exception {
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(session, docRecord.getSequence(), docRecord.getBusinessUnit());
        if (!isNull(fmeRecord)) {
            if(!isNullorEmpty(newAssignedTo)) {
                List<String> buList = businessUnitService.getBusinessUnitList(session, docRecord.getBusinessUnit());
                FmeTypeHist typeHist = fmeTypeDAO.getFmeTypeHist(session, fmeRecord.getFmeType(), fmeRecord.getTypeRev(), buList);
                failureModeEffectsService.prepareFmeRecordForSaving(fmeRecord, whoModified, currDbDate);
                List<FmeAppr> fmeApprList = failureModeEffectsDAO.getApprovalsForFmeRecord(session, fmeRecord.getFmesn(), fmeRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDao.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                failureModeEffectsService.populateReassignFieldsAndSendEmail(fmeRecord, typeHist, newAssignedTo, "",
                        "", sendEmail, false, fmeApprList);
                docRecord.setAssigned(newAssignedTo);
            } else if(!isNullorEmpty(newAuthor)) {
                failureModeEffectsService.prepareFmeRecordForSaving(fmeRecord, whoModified, currDbDate);
                fmeRecord.setFmeInspector(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            failureModeEffectsDAO.updateFmeRecord(session, fmeRecord);
            failureModeEffectsService.updateActionHistory(session, fmeRecord, fmeRecord.getBusinessUnit(), userInfo.getLoginId(), fmeRecord.getFmeStatus(),
                    fmeRecord.getFmeStatus(), "", 0L);
        }
    }

    private void updateRskRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newAssignedTo, String newAuthor ) throws Exception {
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(session, docRecord.getSequence(), docRecord.getBusinessUnit());
        if (!isNull(rskRecord)) {
            if(!isNullorEmpty(newAssignedTo)) {
                List<String> buList = businessUnitService.getBusinessUnitList(session, docRecord.getBusinessUnit());
                RskTypeHist typeHist = rskTypeDAO.getRskTypeHist(session, rskRecord.getRskType(), rskRecord.getTypeRev(), buList);
                riskManagementService.prepareRskRecordForSaving(rskRecord, whoModified, currDbDate);
                List<RskAppr> rskApprList = riskManagementDAO.getApprovalsForRskRecord(session, rskRecord.getRsksn(), rskRecord.getBusinessUnit(), false);
                GBusinessUnit businessUnitRecord = businessUnitDao.getGBusinessUnit(userInfo.getBusinessUnit());
                boolean sendEmail = "T".equals(typeHist.getUseEmailForRsk()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent());
                riskManagementService.populateReassignFieldsAndSendEmail(rskRecord, typeHist, newAssignedTo, "",
                        "", sendEmail, false, rskApprList);
                docRecord.setAssigned(newAssignedTo);
            } else if(!isNullorEmpty(newAuthor)) {
                riskManagementService.prepareRskRecordForSaving(rskRecord, whoModified, currDbDate);
                rskRecord.setRskInspector(newAuthor);
                docRecord.setAuthor(newAuthor);
            }
            riskManagementDAO.updateRskRecord(session, rskRecord);
            riskManagementService.updateActionHistory(session, rskRecord, rskRecord.getBusinessUnit(), rskRecord.getWhoModified(), rskRecord.getRskStatus(),
                    rskRecord.getRskStatus(), "", 0L);

        }
    }
    
    private void setEscalationDate(Session session, ChType chTypeObj, ChIdentification chRecord, String businessUnit) throws SQLException{
        if ("T".equals(chTypeObj.getResetEscIfReassign())) {
            chRecord.setLastEscLoginid("");
            //List all state in which escalation is required when processing or reassignment
            if ("NEW".equals(chRecord.getChStatus())) {
                Integer escNotifyNEW = chTypeObj.getEscNotifyNew();
                if (escNotifyNEW != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    chRecord.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyNEW, businessUnit));
                }
            }
            if ("WE".equals(chRecord.getChStatus())) {
                Integer escNotifyWe = chTypeObj.getEscNotifyWe();
                if (escNotifyWe != null ) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    chRecord.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyWe, businessUnit));
                }
            }
            if ("WCA".equals(chRecord.getChStatus())) {
                Integer escNotifyWCA = chTypeObj.getEscNotifyWca();
                if (escNotifyWCA != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    chRecord.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyWCA, businessUnit));
                }
            }
            if ("WA".equals(chRecord.getChStatus())) {
                Integer escNotifyWa = chTypeObj.getEscNotifyWa();
                if (escNotifyWa != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    chRecord.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyWa, businessUnit));
                }
            }
            if ("WCL".equals(chRecord.getChStatus())) {
                Integer escNotifyWcl = chTypeObj.getEscNotifyWcl();
                if (escNotifyWcl != null) {
                    Date dateToday = dateUtils.getCurrentUTCDate();
                    chRecord.setNextEscDate(nextDateInRange.calculateNextDate(session, dateToday, escNotifyWcl, businessUnit));
                }
            }
        }
    }

    public MotdQueryResponseDTO getMotdQueryResult(MotdQueryRequestDTO request) {
        MotdQueryResponseDTO response = new MotdQueryResponseDTO();
        String businessUnit = userInfo.getBusinessUnit();
        Date expireTo = null;
        if (request.getExpireDateTo() != null) {
            Calendar c = Calendar.getInstance(); 
            c.setTime(request.getExpireDateTo()); 
            c.add(Calendar.DATE, 1);
            expireTo = c.getTime(); 
        }
        response.setMotdList(accessControlDAO.getMotdQueryResult(
                businessUnit,
                request.getMotdTitle(),
                request.getExpireDateFrom(),
                expireTo,
                request.getReadEveryLogin(),
                request.getAppliesToAc(),
                request.getAppliesToCa(),
                request.getAppliesToGt(),
                request.getAppliesToIp(),
                request.getAppliesToNc(),
                request.getAppliesToRi(),
                request.getAppliesToSn(),
                request.getAppliesToSpc(),
                request.getAppliesToSr(),
                request.getAppliesToAm(),
                request.getAppliesToCh(),
                request.getAppliesToTm(),
                request.getAppliesToDm(),
                request.getAppliesToDmv(),
                request.getAppliesToSpr(),
                request.getAppliesToSfe(),
                request.getDmvUnrestricted(),
                request.getAppliesToApq(),
                request.getAppliesToFme(),
                request.getAppliesToRsk(),
                request.getAppliesToCm()
                ));
        return response;
    }
    
    public SaveMotdDTO saveOrUpdateMotd(SaveMotdDTO request, Boolean isDelete) throws SQLException {
        SaveMotdDTO response = new SaveMotdDTO();
        GMotd motd = request.getMotd();
        GMotd motdTitle = request.getMotd();
        motdTitle = accessControlDAO.getMotdTitle(motdTitle.getMotdTitle(), motdTitle.getBusinessUnit());
        if (motdTitle != null  && motd.getGMotdPk() == 0 && !isDelete) {
            response.setMessage("DUPLICATE_MESSAGE_OF_DAY_TITLE_EXIST");
        } else {
            if(motd.isCommentsUpdated()){
                motd.setMotdMtsn(memoService.saveMemo("G", userInfo.getBusinessUnit(), motd.getMotdCommentText(), motd.getMotdMtsn()));
            }
            motd = accessControlDAO.saveOrUpdateMotd(request.getMotd(), isDelete);
            motd = accessControlDAO.getMotd(motd.getMotdSn(), motd.getBusinessUnit());
            //response.setSuccess(accessControlDAO.saveOrUpdateMotd(request.getMotd(), isDelete));
            response.setMotd(motd);
        }
        return response;
    }
    
    public MotdLastReadResponseDTO getMotdLastRead(MotdLastReadRequestDTO request) throws SQLException {
        return accessControlDAO.getMotdLastRead(userInfo.getBusinessUnit(), userInfo.getLoginId(), request.getModuleCode());
    }
    
    public SaveMotdLastReadDTO saveOrUpdateMotdLastRead(SaveMotdLastReadDTO request) throws SQLException {
        SaveMotdLastReadDTO response = new SaveMotdLastReadDTO();
        GMotdLastRead motdLastRead = request.getMotdLastRead();
        if (!isNull(motdLastRead)) {
            response.setSuccess(accessControlDAO.saveOrUpdateMotdLastRead(request.getMotdLastRead()));
            response.setMotdLastRead(motdLastRead);
        }
        return response;
    }
    
    private <T> T getListItem(List<T> list, int idx) {
        T response = null;
        if(idx < list.size()) {
            response = list.get(idx);
        }
        return response;
    }

    public boolean hasExtensionTableOfPwadmin(Class pwadminClass,String extTableName) {
        Field[] fields = pwadminClass.getDeclaredFields();
        for (Field field : fields) {
            if(extTableName.equals(field.getName())) {
                return true;
            }
        }
        return false;
    }

    public void processExtensionTableCopyForPwadmin(Class pwadminClass, Object sourcePwadmin, Object targetPwadmin,
                                                        String extTableName,  String [] excludes) throws Exception {
        if(isNull(sourcePwadmin) || isNull(targetPwadmin) || !hasExtensionTableOfPwadmin(pwadminClass, extTableName)) {
            return;
        }
        Method sourceMethods[] = sourcePwadmin.getClass().getMethods();
        List<String> sourceObjectProperties = new ArrayList<>();
        sourceObjectProperties.add(extTableName);
        Map<String, Method> mapSourcePropToGetterMethod = utilDAO.getPropToMethod(sourceObjectProperties, sourceMethods,
                "get");

        Object srcExt = mapSourcePropToGetterMethod.get(sourceObjectProperties.get(0)).invoke(sourcePwadmin);
        Object tarExt = mapSourcePropToGetterMethod.get(sourceObjectProperties.get(0)).invoke(targetPwadmin);
        PropertyHelper.copyProperties(srcExt, tarExt, excludes);
    }
    
    @Transactional
    public SuccessDTO copyMenuItemAccess(CopyMenuItemAccessRequestDTO req) throws Exception {
        SuccessDTO response = new SuccessDTO();
        response.setSuccess(false);
        
        Session session = sessionFactory.getCurrentSession();
        

            // copy pwadmin entries 
//            String[] modules = { "AC", "AM", "CA", "CH", "DM", "IP", "NC", "PS", "RI", "SFE", "SN", "SPC", "SPR", "SR", "TCM", "TM" };
            // removing ps_pwadmin - no domain item and no longer supported in web
            String[] modules = { "AC", "AM", "CA", "CH", "DM", "IP", "NC", "RI", "SFE", "SN", "SPC", "SPR", "SR", "TCM", "TM", "APQ"};//,"RSK" }; //TODO Need to Add RSK module or any other New module to use Copy wizard.

            String[] excludes = { "securityGroup", "businessUnit", "pkName", "PwadminExt"};
            StringBuilder className = new StringBuilder(44);
            className.append("com.tiptech.tipqadatamodel.domain.");
                
            for (int i = 0; i < modules.length ; i++) {
                String module = modules[i];
                String pkName = module.toLowerCase() + "PwadminPk";
                String extTableName = module.toLowerCase() + "PwadminExt";
                excludes[2] = pkName;
                excludes[3] = extTableName;

                className.setLength(34);
                className.append(module.substring(0, 1));
                className.append(module.substring(1).toLowerCase());
                className.append("Pwadmin");
                Class cls = Class.forName(className.toString());
                
                List src = securityDAO.getPwadmin(session, req.getSourceGroup(), req.getSourceBusUnit(), cls);
                List tgt = securityDAO.getPwadmin(session, req.getTargetGroup(), req.getTargetBusUnit(), cls);
                
                if (src.isEmpty()) {
                    continue;
                }
                
                boolean isNew = false;
                Object sobj = src.get(0);
                Object tobj = null;
                
                if (tgt.isEmpty()) {
                    Constructor[] ctors = cls.getDeclaredConstructors();
                    Constructor ctor = null;
                    for (int j = 0; j < ctors.length; j++) {
                        ctor = ctors[j];
                        if (ctor.getGenericParameterTypes().length == 0) {
                            break;
                        }
                    }
                    tobj = ctor.newInstance();
                    ((Pwadmin)tobj).setBusinessUnit(req.getTargetBusUnit());
                    ((Pwadmin)tobj).setSecurityGroup(req.getTargetGroup());
                    isNew = true;
                } else {
                    tobj = tgt.get(0);
                }

                PropertyHelper.copyProperties(sobj, tobj, excludes);
                processExtensionTableCopyForPwadmin(cls, sobj, tobj, extTableName, excludes);
                if(isNew) {
                    session.save(tobj);
                } else {
                    session.update(tobj);
                }
            }
            // "GT", is special and different... must be same BU
            if(req.getSourceBusUnit().equals(req.getTargetBusUnit())) {
                // copy AC_GT_ACCESS
                List<AcGtAccess> accessSourceList = accessControlDAO.getAcGtAccessList(session, req.getSourceGroup(), req.getSourceBusUnit());
                List<AcGtAccess> accessTargetList = accessControlDAO.getAcGtAccessList(session, req.getTargetGroup(), req.getSourceBusUnit());
                List<AcGtAccess> gtAccessList = new ArrayList<>();
                gtAccessList.addAll(accessTargetList);
                int sidx = 0;
                int tidx = 0;
                
                AcGtAccessCompare acComp = new AcGtAccessCompare();
                
                String[] excluded = { "acGtAccessPk", "securityGroup", "businessUnit", "acGtsn" };
                while (sidx < accessSourceList.size()) {
                    AcGtAccess source = getListItem(accessSourceList, sidx);
                    AcGtAccess target = getListItem(accessTargetList, tidx);

                    int relate = acComp.compare(source, target);

                    if (relate < 0) {
                        AcGtAccess newRec = new AcGtAccess();
                        PropertyHelper.copyProperties(source, newRec, excluded);
                        newRec.setSecurityGroup(req.getTargetGroup());
                        newRec.setBusinessUnit(req.getTargetBusUnit());
                        gtTypeDao.saveOrUpdateAcGtAccessOnly(session, newRec, userInfo.getLoginId());
                        gtAccessList.add(newRec);
                        sidx++;
                    } else if (relate == 0) {
                        sidx++;
                        tidx++;
                    } else {
                        tidx++;
                    }
                }
                // get GT_PWADMIN
                List<GtPwadmin> pwSourceList = securityDAO.getGtPwadminList(session,req.getSourceBusUnit(), req.getSourceGroup());
                List<GtPwadmin> pwTargetList = securityDAO.getGtPwadminList(session,req.getSourceBusUnit(), req.getTargetGroup());
                
                String[] ignore = { "acGtsn", "gtPwadminPk" };
                for ( GtPwadmin srcPw : pwSourceList ) {
                    // find acGtAccess that goes with the src pw
                    AcGtAccess srcAcAccess = (AcGtAccess) accessSourceList.stream()
                            .filter(e -> e.getAcGtsn() == srcPw.getAcGtsn())
                            .findFirst()
                            .orElse(null);
                    
                    AcGtAccess tgtAcAccess = gtAccessList.stream()
                            .filter(e -> e.getGtype().equals(srcAcAccess.getGtype()))
                            .filter(e -> e.getStockRoom().equals(srcAcAccess.getStockRoom()))
                            .findFirst()
                            .orElse(null);
                   
                    GtPwadmin tgtPw = pwTargetList.stream()
                            .filter(e -> e.getAcGtsn() == tgtAcAccess.getAcGtsn())
                            .findFirst()
                            .orElse(null);
                    
                    boolean isNew = false;
                    if (tgtPw == null) {
                        tgtPw = new GtPwadmin();
                        tgtPw.setAcGtsn(tgtAcAccess.getAcGtsn());
                        isNew = true;
                    }
                    PropertyHelper.copyProperties(srcPw, tgtPw, ignore);
                    
                    session.saveOrUpdate(tgtPw);
                    if ( isNew ) {
                        pwTargetList.add(tgtPw);
                    }
                }
                // ensure Pwadmin for each AC_GT_ACCESS
                for ( AcGtAccess acAccess : gtAccessList ) {
                    GtPwadmin tgtPw = pwTargetList.stream()
                            .filter(e -> e.getAcGtsn() == acAccess.getAcGtsn())
                            .findFirst()
                            .orElse(null);
                    
                    if (tgtPw == null) {
                        tgtPw = new GtPwadmin(0, acAccess.getAcGtsn(), "F", "T", "F", "F", acAccess.getBusinessUnit(), "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F");
                        session.save(tgtPw);
                    }
                }
            } else {
                response.setMessage("GAGE_TOOL_NOT_COPIED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
            //
            List<AcModuleAccess> sourceList = accessControlDAO.getAcModuleAccessList(session, req.getSourceGroup(), req.getSourceBusUnit());

            List<AcModuleAccess> targetList = accessControlDAO.getAcModuleAccessList(session, req.getTargetGroup(), req.getTargetBusUnit());

            if (!sourceList.isEmpty()) {
                // Copy permissions (E/V/N) from source, leaving any entries in target that source does not have
                String[] exclude = {"acModuleAccessPk", "securityGroup", "businessUnit", "acGtsn"};

                int tidx = 0;
                int sidx = 0;
                AcModuleSortModuleMenuGt comp = new AcModuleSortModuleMenuGt();

                while (sidx < sourceList.size()) {
                    AcModuleAccess target = getListItem(targetList, tidx);
                    AcModuleAccess source = getListItem(sourceList, sidx);
                    if(target != null && "GT".equals(target.getModuleType())) {
                        AcGtAccess targetGt = gtStockRoomDAO.getGtAccess(session, target.getSecurityGroup(), target.getBusinessUnit(), target.getAcGtsn());
                        target.setGtype(targetGt.getGtype());
                        target.setStockRoom(targetGt.getStockRoom());
                    }
                    if("GT".equals(source.getModuleType())) {
                        AcGtAccess sourceGt = gtStockRoomDAO.getGtAccess(session, source.getSecurityGroup(), source.getBusinessUnit(), source.getAcGtsn());
                        source.setGtype(sourceGt.getGtype());
                        source.setStockRoom(sourceGt.getStockRoom());
                    }

                    int relate = comp.compare(source, target);

                    if (relate < 0) {
                        AcModuleAccess newRec = new AcModuleAccess();
                        PropertyHelper.copyProperties(source, newRec, exclude);
                        newRec.setSecurityGroup(req.getTargetGroup());
                        newRec.setBusinessUnit(req.getTargetBusUnit());
                        if("GT".equals(newRec.getModuleType())) {
                            if (!isNullorEmpty(source.getGtype()) && !isNullorEmpty(source.getStockRoom())) {
                                AcGtAccess gtAcc = gtStockRoomDAO.getGtAccess(session, newRec.getSecurityGroup(), source.getStockRoom(), source.getGtype(), newRec.getBusinessUnit());
                                if (!isNull(gtAcc)) {
                                    AcModuleAccess oldAcModuleAccess =  accessControlDAO.getAcModuleAccessForCopyWizard(req.getTargetGroup(), source.getMenuId(),gtAcc.getAcGtsn(), source.getModuleType(), req.getTargetBusUnit());
                                    if (oldAcModuleAccess != null) {
                                        // existing record
                                        oldAcModuleAccess.setAccessType(source.getAccessType());
                                        session.saveOrUpdate(oldAcModuleAccess);
                                    } else {
                                        newRec.setAcGtsn(gtAcc.getAcGtsn());
                                        session.saveOrUpdate(newRec);
                                    }
                                }
                            }
                        } else {
                            session.saveOrUpdate(newRec);
                        }
                        sidx++;
                    } else if (relate == 0) {
                        target.setAccessType(source.getAccessType());
                        session.saveOrUpdate(target);
                        sidx++;
                        tidx++;
                    } else {
                        tidx++;
                    }
                }
            }
            // done
            response.setSuccess(true);

        
        return response;
    }
    
    public AcIdAssociationAuditResponseDTO getLoginIdAssociationAuditTrail(LoginIdRequestDTO request) {
        AcIdAssociationAuditResponseDTO response = new AcIdAssociationAuditResponseDTO();
        response.setAssociationAuditRecords(accessControlDAO.getLoginAssociationsAudit(request.getLoginid()));
        return response;
    }

    public void saveLoginIdProgramCodeAccess(LoginIdProgramCodeAccessSaveRequestDTO request) throws Exception {

        request.getProgramCodeList().forEach(programCodeRecord -> {
            GProgramCodeRel gProgramCodeRel = new GProgramCodeRel();
            if (programCodeRecord.getgProgramCodeRelPk() == 0) {
                gProgramCodeRel.setLoginid(programCodeRecord.getLoginId());
                gProgramCodeRel.setBusinessUnit(userInfo.getBusinessUnit());
                gProgramCodeRel.setProgramCode(programCodeRecord.getProgramCode());
                gProgramCodeRel.setWhoModified(userInfo.getLoginId());
                gProgramCodeRel.setDateModified(dateUtils.getCurrentUTCDate());
                gProgramCodeRel.setRecordStatus(AccessControlDAO.RECORD_STATUS.ADDED);
                accessControlDAO.saveOrUpdate(gProgramCodeRel);
            } else {
                gProgramCodeRel = accessControlDAO.getGProgramCodeByPk(programCodeRecord.getgProgramCodeRelPk());
                gProgramCodeRel.setRecordStatus(AccessControlDAO.RECORD_STATUS.REMOVED);
                accessControlDAO.deleteObject(gProgramCodeRel);
            }

            GProgramCodeRelAudit gProgramCodeRelAudit = new GProgramCodeRelAudit(gProgramCodeRel);
            accessControlDAO.saveOrUpdate(gProgramCodeRelAudit);
        });
    }
    public LoginIdProgramCodeAccessResponseDTO getLoginIdProgramCodeAccess(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        LoginIdProgramCodeAccessResponseDTO response = new LoginIdProgramCodeAccessResponseDTO();
        List<ProgramCodeAccessLoginIdDTO> result = accessControlDAO
                .getLoginIdProgramCodeAccess(loginId, businessUnit, businessUnitList);
        response.setProgramCodeAccessLoginIdList(result);
        return response;
    }
    public LoginIdProgramCodeAccessHistoryResponseDTO getLoginIdProgramCodeAccessHistory(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        LoginIdProgramCodeAccessHistoryResponseDTO response = new LoginIdProgramCodeAccessHistoryResponseDTO();
        List<ProgramCodeAccessHistoryDTO> loginIdSupplierAccessHistoryDTOS = accessControlDAO
                .getLoginIdProgramCodeAccessHistory(loginId, businessUnit, businessUnitList);

        response.setProgramCodeAccessHistoryData(loginIdSupplierAccessHistoryDTOS);

        return response;
    }
    public LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO getLoginIdProgramCodeAccessAllBusinessUnits(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO response = new LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO();
        List<ProgramCodeAccessBusinessUnitDTO> programCodeAccessBusinessUnitDTOList = accessControlDAO
                .getLoginIdProgramCodeAccessAllBusinessUnits(loginId);

        response.setProgramCodeAccessBusinessUnitList(programCodeAccessBusinessUnitDTOList);
        return response;
    }

    public SupervisedLoginIdResponseDTO getSupervisedLoginIdList(SupervisedLoginIdRequestDTO request) {
        SupervisedLoginIdResponseDTO response = new SupervisedLoginIdResponseDTO();
        if (isNullorEmpty(request.getLoginId())) {
            return response;
        }
        List<String> supervisedLoginIds = accessControlDAO.getSupervisedLogins(request.getLoginId());
        response.setSupervisedLoginIdList(supervisedLoginIds);
        return response;
    }

    public boolean validateDocumentReassignmentUser(PortalRequestDTO request) {
        boolean isLoginId = request.getLoginId().equals(request.getLoginId().toLowerCase());
        boolean isCcLoginIdBlank = isNullorEmpty(request.getCcLoginId());
        boolean isCcLoginId = !isCcLoginIdBlank && request.getCcLoginId().equals(request.getCcLoginId().toLowerCase());
        boolean isValidLoginId = true;
        boolean isValidCcLoginId = true;

        if (!isLoginId && !isCcLoginId) {
            return true;
        }

        if (isLoginId) {
            isValidLoginId = isLoginIdValid(request, request.getLoginId());
        }

        if (isCcLoginId) {
            isValidCcLoginId = isLoginIdValid(request, request.getCcLoginId());
        }

        return isValidLoginId && isValidCcLoginId;
    }

    public boolean isLoginIdValid(PortalRequestDTO request, String loginId) {
        boolean isWhoRespSupplierRestricted = gUserSettingsDAO.checkWhoRespInternal(loginId, request.getBusinessUnit());
        if (isWhoRespSupplierRestricted) {
            FindAssigneeRequestDTO findAssigneeRequestDTO = new FindAssigneeRequestDTO(request.getBusinessUnit(), request.getSupplier(),
                    request.getSiteCode(), userInfo.getSiteCodesBySupplierNum(), request.getActivateSupplierBySiteCode());
            List<Object[]> personList = findPersonOrApprGrpDAO.findAssigneeBySupplier(findAssigneeRequestDTO);
            return personList.stream().anyMatch(person -> person[3].toString().equals(loginId));
        }
        return true;
    }

    public boolean validateDmDocumentReassignmentUser(PortalRequestDTO request) {
        boolean isLoginId = request.getLoginId().equals(request.getLoginId().toLowerCase());
        boolean isCcLoginIdBlank = isNullorEmpty(request.getCcLoginId());
        boolean isCcLoginId = !isCcLoginIdBlank && request.getCcLoginId().equals(request.getCcLoginId().toLowerCase());
        boolean isValidLoginId = true;
        boolean isValidCcLoginId = true;

        if (!isLoginId && !isCcLoginId) {
            return true;
        }

        if (isLoginId) {
            boolean isWhoRespSupplierRestricted = gUserSettingsDAO.checkWhoRespInternal(request.getLoginId(), request.getBusinessUnit());
            if (isWhoRespSupplierRestricted) {
                List<AcIdSupplierRel> supplierRelList = accessControlDAO.getAcidDmSupplierRel(request.getLoginId(), request.getBusinessUnit(),
                        request.getActivateSupplierBySiteCode(), request.getDmsn());
                isValidLoginId = (!isNull(supplierRelList) && supplierRelList.size() > 0);
            }
        }

        if (isCcLoginId) {
            boolean isCcLoginSupplierRestricted = gUserSettingsDAO.checkWhoRespInternal(request.getCcLoginId(), request.getBusinessUnit());
            if (isCcLoginSupplierRestricted) {
                List<AcIdSupplierRel> supplierRelList = accessControlDAO.getAcidDmSupplierRel(request.getCcLoginId(), request.getBusinessUnit(),
                        request.getActivateSupplierBySiteCode(), request.getDmsn());
                isValidCcLoginId = (!isNull(supplierRelList) && supplierRelList.size() > 0);
            }
        }

        return isValidLoginId && isValidCcLoginId;
    }

    private void updateLoginRecord(Session session, MassDocReassignQueryRespObj docRecord, String whoModified, Date currDbDate, String newSupervisor ) throws SQLException, Exception{
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(docRecord.getLoginId(), docRecord.getBusinessUnit());
        if (!isNull(acIdsBum)) {
            acIdsBum.setRevision(acIdsBum.getRevision() + 1);
            acIdsBum.setDateRevised(currDbDate);
            acIdsBum.setRevisedBy(whoModified);
            acIdsBum.setSupervisor(newSupervisor);
            docRecord.setSupervisor(newSupervisor);
            accessControlDAO.saveOrUpdateAcIdsBum(acIdsBum, false, session);
        }
    }
}
