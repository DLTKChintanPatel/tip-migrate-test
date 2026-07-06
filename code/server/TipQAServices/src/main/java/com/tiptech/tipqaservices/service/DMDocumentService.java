// LINT_TAG B687FF9F32669192DF0ADE12AB6F11FAAF61C6227D91A59505B0A15113021A6D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DMRepositoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.DmApprDAO;
import com.tiptech.tipqadatamodel.dao.DmNotificationDAO;
import com.tiptech.tipqadatamodel.dao.DmProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.DmReleasedDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.dao.EmailDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.KeywordDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.PurchasingDetailDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.DmAging;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmChildDocs;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmDocumentHist;
import com.tiptech.tipqadatamodel.domain.DmDocumentToKeyword;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.domain.DmNotificationsHist;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmReleased;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.DmSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeExt;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import com.tiptech.tipqadatamodel.domain.DmTypePageHeaderRequestDTO;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.domain.DmWhereUsed;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GSecToDmType;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTaskPlan;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.dto.ApplyDMTemplateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApplyDMTemplateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.DMAttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMLowerLevelDocumentResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeRespListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMViewerBUResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmApprRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmApprovalForReportHeaderDTO;
import com.tiptech.tipqadatamodel.dto.DmApprovalsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmAttachmentToRiLinkRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmChildDocsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmChildDocsResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateAttachmentDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateAttachmentWithoutContentDTO;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import com.tiptech.tipqadatamodel.dto.DmCreateMultipleResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCustomersDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentListResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentReverseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentSecondaryDocRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmGetDocumentSubscriptionRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmGetDocumentSubscriptionRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmItemDTO;
import com.tiptech.tipqadatamodel.dto.DmLoadProcessedChildDocumentsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmLoadProcessedChildDocumentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmNotificationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmPageHeaderDTO;
import com.tiptech.tipqadatamodel.dto.DmRecordGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmRecordGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmReportHeaderPrintRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmSubscriptionDTO;
import com.tiptech.tipqadatamodel.dto.DmSupplierDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToAprovalsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToCatRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmUpdateSubscriptionRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmValidateFilesRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmWhereUsedChangeRequestDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyNodeView;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyTreeView;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewRequestDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewResponseDTO;
import com.tiptech.tipqadatamodel.dto.ExportItemDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.GEscalationDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.dmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProgramAccess;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ApprGroupsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.DMVoidDocumentRequestDTO;
import com.tiptech.tipqaservices.dto.DmApprResponseListDTO;
import com.tiptech.tipqaservices.dto.DmApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.DmApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.DmChildListResponseDTO;
import com.tiptech.tipqaservices.dto.DmDcoumentManagementResponseDTO;
import com.tiptech.tipqaservices.dto.DmDocumentCheckInOutRequestDTO;
import com.tiptech.tipqaservices.dto.DmDocumentNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.DmNotificationsListResponseDTO;
import com.tiptech.tipqaservices.dto.DmNotificationsResponseDTO;
import com.tiptech.tipqaservices.dto.DmSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.DmTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.DmTypeResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedResponseDTO;
import com.tiptech.tipqaservices.dto.GEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.GetDmEscalationListRequestDTO;
import com.tiptech.tipqaservices.dto.GetDmEscalationListResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignDmRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignDmResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.UpdateDmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateDmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.ValidationResponse;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.DebugUtility;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.tuple.ImmutablePair;
import org.apache.commons.lang3.tuple.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.lang.reflect.InvocationTargetException;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.SortedSet;
import java.util.TreeSet;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

//import com.tiptech.tipqadatamodel.dao.GDepartmentToAprovalsDAO;
//import net.sf.jasperreports.engine.JREmptyDataSource;

/**
 * @author Anand
 */
@Service( value = "DMDocumentService" )
@Scope( "singleton" )
public class DMDocumentService {

    final static Logger logger = LogManager.getLogger( SupplierMasterService.class );

    @Autowired
    private AgingService agingService;
    
    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private DmApprDAO dmApprDAO;
    
    @Autowired
    DMCategoryDAO dMCategoryDAO;
    
    @Autowired
    DMDocumentDAO dmDocumentDAO;

    @Autowired
    private DmNotificationDAO dmNotificationsDAO;
    
    @Autowired
    DmReleasedDAO dmReleasedDAO;
    
    @Autowired
    PurchasingDetailDAO purchasingDetailDao;
    
    @Autowired
    private DMTypeDAO dmTypeDAO;

    @Autowired
    private EmailDAO emailDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private GTaskPlanTemplateService gTaskPlanTemplateService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private ProjectAccess projectAccess;
     
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private QueryService queryService;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private KeywordDAO keywordDAO;
    
    @Autowired
    private DMRepositoryDAO dmRepositoryDAO;
    
    @Autowired
    private NextDateInRange nextDateInRange;
    
    @Autowired
    private SubscriptionDAO subscriptionDAO;
    
    @Autowired
    private AuditDAO auditDAO;
    
    @Autowired
    private ReceivingDAO receivingDAO;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private NonconformanceService ncService;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;
    
//    @Autowired
//    private RecordLockingService recordLockingService;

    @Autowired
    private NotificationTemplateService notificationTemplateService;
    
    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private DmProcessReportDAO dmProcessReportDAO;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private ReportService reportService;

    @Autowired
    private UserService userService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private ProgramAccess programAccess;

    @Autowired
    private FeatureFlagService featureFlagService;

    @Autowired
    private DmTaskCodeDAO dmTaskCodeDAO;
        
//    @Autowired
//    private GDepartmentToAprovalsDAO gDepartmentToAprovalsDAO;

    @Autowired
    private UtilService utilService;
    @Autowired
    private ProgramDAO programDAO;
    
    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private UiLayoutService uiLayoutService;
        
    public List<DmDocumentResultDTO> getDmDocumentList ( DMDocumentQueryRequestDTO req ) throws Exception {
        Map<String, List<String>> allowDenyMap = new HashMap<>();
        List<String> businessUnitList = new ArrayList<>();
        DmPwadmin dmPwAdmin = null;
        boolean limitedTypes = false;
        List<String> dmTypes = new ArrayList<>();
        List<DmDocumentResultDTO> responseList = new ArrayList<>();
        if(req.isAuthenticated()) {
            dmPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(),
                    DmPwadmin.class);
            AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(userInfo.getLoginId(), req.getBusinessUnit());

            if (acIdsBum != null && !isNullorEmpty(acIdsBum.getDmViewerOnly()) && "T".equals(acIdsBum.getDmViewerOnly())) {
                limitedTypes = true;
            }
            businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            allowDenyMap = userService.getAllowDenyMap(req.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
            if (isNull(allowDenyMap)) {
                throw new IllegalArgumentException(DebugUtility.objToString(allowDenyMap, Map.class));
            }
            dmTypes = allowDenyMap.get("DMTypesView");
        } else {
            businessUnitList = req.getBusinessUnits();
            limitedTypes = true;
        }
        String programCodeAllowDenySql = programAccess.createProgramAllowDenySQL("d.PROGRAM_CODE", userInfo.getLoginId(), businessUnitList);
        List<DmDocumentResultDTO> dmRecordsWithPartNumbers = dmDocumentDAO.getDmDocumentQueryList( req, businessUnitList, dmTypes, dmPwAdmin, limitedTypes,programCodeAllowDenySql, userInfo.isActivateSupplierBySiteCode());

        if(dmRecordsWithPartNumbers != null && dmRecordsWithPartNumbers.size() > 0 && req.getFromDmViewer() ) {

            List<DmDocumentResultDTO> voidDocuments = filterVoidDocuments(dmRecordsWithPartNumbers);

            if(voidDocuments != null && voidDocuments.size() > 0) {
                dmRecordsWithPartNumbers.removeIf(resultDoc -> voidDocuments.stream().anyMatch(voidDoc -> (voidDoc.getDmsn() == resultDoc.getDmsn() && voidDoc.getBusinessUnit().equals(resultDoc.getBusinessUnit()))));
            }
        }
        List<ExportItemDTO<DmDocumentResultDTO>> expItems = new ArrayList<>();
        Map<Pair<Long,String>, Integer> dmsnCnt = new HashMap<>();


        // preparing expItems and counting records for each (dmsn, bu) pair
        if(dmRecordsWithPartNumbers != null && dmRecordsWithPartNumbers.size() > 0) {
            for (DmDocumentResultDTO dmRecord : dmRecordsWithPartNumbers) {
                Pair<Long, String> dmsnBu = new ImmutablePair<>(dmRecord.getDmsn(), dmRecord.getBusinessUnit());
                expItems.add(new ExportItemDTO<>(dmRecord.getPartNumber(), dmRecord.getProprietary(), dmRecord.getCountryCode(), dmRecord));
                if (dmsnCnt.containsKey(dmsnBu)) {
                    dmsnCnt.compute(dmsnBu, (k, v) -> v + 1); //increasing count of (dmsn, bu) pair
                } else {
                    dmsnCnt.put(dmsnBu, 1);
                }
            }
        }

        List<DmDocumentResultDTO> filteredDmRecords = new ArrayList<>();
        if (req.isAuthenticated()) {
            filteredDmRecords = exportLicenseSvc.filterExportUnrestricted(expItems);
        } else {
            filteredDmRecords = dmRecordsWithPartNumbers;
        }
        if(req.getFromDmViewer()){
            Map<String, DmDocumentResultDTO> filterDuplicateWithSaveRev = new HashMap<>();
            for(DmDocumentResultDTO dmRecord : filteredDmRecords) {
                String KeyUsingDmsnDocRevBu = Long.toString(dmRecord.getDmsn()) + "_" + dmRecord.getDocRev() + "_" + dmRecord.getBusinessUnit();
                if(filterDuplicateWithSaveRev.containsKey(KeyUsingDmsnDocRevBu)){
                    if("OBS".equals(dmRecord.getDmStatus())) {
                        filterDuplicateWithSaveRev.put(KeyUsingDmsnDocRevBu,dmRecord);
                    }
                } else{
                    filterDuplicateWithSaveRev.put(KeyUsingDmsnDocRevBu,dmRecord);
                }

            }
            for(DmDocumentResultDTO dmRecord : filterDuplicateWithSaveRev.values()) {
                responseList.add(dmRecord);
            }
            return responseList;
        }
        // adding if none of (dmsn, bu) records is excluded by checking count
        for (DmDocumentResultDTO dmRecord : filteredDmRecords) {
            Pair<Long,String> dmsnBu = new ImmutablePair<>(dmRecord.getDmsn(), dmRecord.getBusinessUnit());
            if (dmsnCnt.get(dmsnBu) == 1) {
                responseList.add(dmRecord);
            } else {
                dmsnCnt.compute(dmsnBu, (k, v) -> v-1); //decreasing count of (dmsn, bu) pair
            }
        }


        return responseList;
    }

    public DMViewerBUResponseDTO getDmViewerBusinessUnitObjList (DMDocumentQueryRequestDTO req ) throws Exception {
        DMViewerBUResponseDTO response = new DMViewerBUResponseDTO();
        req.setBusinessUnits(businessUnitDAO.getAllBusinessUnitList().stream().map(e -> (e.getBusinessUnit() )).collect(
                Collectors.toList()));
        List<DmDocumentResultDTO> dmList = getDmDocumentList(req);
        if(dmList == null || dmList.size() == 0){
            response.setMessage("DM_VIEWER_NO_RECORDS_FOUND");
            return response;
        }
        HashSet<String> filterBUList = new HashSet<>(dmList.stream().map(dm -> (dm.getBusinessUnit() )).collect(
                Collectors.toList()));
        List<GBusinessUnit> allBUs = businessUnitDAO.getAllBusinessUnitList(filterBUList.stream().toList());
        List<BusinessUnitDTO> buList = this.convertBusinessUnitListToTreeList(allBUs, false);
        if(allBUs != null && allBUs.size() == 1) {
            response.setResultList(dmList);
        }
        response.setBusinessUnitList(buList);
        return response;
    }

    private List<BusinessUnitDTO> convertBusinessUnitListToTreeList(List<GBusinessUnit> buObjList, Boolean userHistory) throws SQLException{
        List<BusinessUnitDTO> response = new ArrayList<>();
        if(!isNull(buObjList) && !buObjList.isEmpty() ){
            for(GBusinessUnit buObj: buObjList){
                BusinessUnitDTO buDTO = new BusinessUnitDTO();
                PropertyHelper.copyProperties(buObj, buDTO);
                buDTO.setReportHeaderImageFromBlob(buObj.getReportHeaderImage());
                if(buDTO.getBuIsMasterBu().equals("T") || isNullorEmpty(buDTO.getParentBu()) || buDTO.getParentBu().equals(buDTO.getBusinessUnit()) || userHistory){
                    buDTO.setParentId(null);
                }
                else{
                    buDTO.setParentId(buDTO.getParentBu());
                }
                response.add(buDTO);
            }
        }
        return response;
    }

    public dmPwAdminResponseDTO getPwadmin ( pwAdminRequestDTO request ) throws Exception {
        DmPwadmin dmPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(),
                DmPwadmin.class);
        dmPwAdminResponseDTO response = new dmPwAdminResponseDTO();
        response.setDmPwadmin( dmPwAdmin );
        return response;
    }

    public DMTypeResponseDTO getDmType ( DmTypeRequestDTO request ) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits( request.getBusinessUnit() );
        DmType dmType = dmTypeDAO.getDmType( businessUnitList, request.getDmType() );
        DMTypeResponseDTO response = new DMTypeResponseDTO();
        response.setDmType( dmType );
        return response;
    }

    public DMTypeListResponseDTO getDmTypeList ( DmTypeListRequestDTO request ) throws Exception {

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        DMTypeListResponseDTO response = new DMTypeListResponseDTO();
        List<String> viewAllowedTypeList = null;
        if(utilService.isSupplierRestricted()){
            viewAllowedTypeList = allowDenyMap.get("DMTypesView");
        }
        if (request.isForDmFindForm()) {
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
            viewAllowedTypeList = allowDenyMap.get("DMTypesView");
            response.setDmTypeList(dmTypeDAO.getDmTypeList(businessUnitList, viewAllowedTypeList));
        } else if (request.getForDmViewerQuery()) {
            List<String> businessUnitList = new ArrayList<>();
            if (!isNullorEmpty(request.getBusinessUnit())) {
                businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
            } else {
                List<GBusinessUnit> allBUs = businessUnitDAO.getAllBusinessUnitList();
                businessUnitList = allBUs.stream().map(x -> x.getBusinessUnit()).toList();
            }
            List<DmType> dmTypeList = dmTypeDAO.getDmTypeListForDMViewerQuery(businessUnitList, true, viewAllowedTypeList);
            response.setDmTypeList(dmTypeList);
        } else {
            List<String> dmTypes = allowDenyMap.get("DMTypesCreate");
            if (dmTypes == null || dmTypes.isEmpty()) {
                throw new IllegalStateException(PropertyUtil.getString("NO_DOCUMENT_TYPES_HAVE_BEEN_CONFIGURED_FOR_DOCUMENT_SUBMITTAL"));
            }
            List<DmType> dmTypeList = dmTypeDAO.getDmTypeList(request.getBusinessUnit(), dmTypes, viewAllowedTypeList);
            response.setDmTypeList(dmTypeList);
        }

        return response;
    }

    public DocumentFamilyViewResponseDTO getDocumentFamilyView(
            DocumentFamilyViewRequestDTO req) throws IllegalAccessException, InvocationTargetException {
        DocumentFamilyViewResponseDTO response = new DocumentFamilyViewResponseDTO();
        List<DocumentFamilyNodeView> dmNodeViewList = new ArrayList<>();
        List<DmDocumentHist> upperLevelList = new ArrayList<>();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        if(!req.getFromRelDocScreen()) {
            //Get a parent level dm document
            DmDocument upperLevelDm = dmDocumentDAO.getupperLevelDocumentForBusinessUnits(businessUnitList, req.getDmsn(),
                    req.isShowAll());
            if (!isNull(upperLevelDm) && "T".equals(upperLevelDm.getAlwReleaseSecdOnly()) &&
                    upperLevelDm.getFilenameSecondary() != null &&
                    upperLevelDm.getDmrsnSecondary() != 0) {
                upperLevelDm.setFilename(upperLevelDm.getFilenameSecondary());
            }
            DmDocumentHist dmDocumentHistTemp = new DmDocumentHist();
            BeanUtils.copyProperties(dmDocumentHistTemp, upperLevelDm);
            upperLevelList.add(dmDocumentHistTemp);
        } else {
            upperLevelList = dmDocumentDAO.getupperLevelDocumentHistListForBusinessUnits(businessUnitList, req.getDmsn());
        }

        Map<String, String> majorMinor = getMajorMinorMap(upperLevelList);
        Boolean isLatestRivRec = true;
        List<String> parentDmDocRevList = new ArrayList<>();
        for(DmDocumentHist upperLevel : upperLevelList) {
            String major = majorRev(upperLevel.getDocRev());
            if (StringUtils.isEmpty(major)) {
                continue;
            }
            String minor = upperLevel.getDocRev().substring(major.length());
            if (StringUtils.isEmpty(minor)) {
                continue;
            }
            if (minor.equals(majorMinor.get(major))) {
                DocumentFamilyViewResponseDTO tempResponse = documentFamilyViews(upperLevel, req.isShowAll());
                //setting parent record for tree view with parentId of 0(top node)
                List<DocumentFamilyTreeView> tempTree = tempResponse.getDocumentFamilyTreeView();
                DocumentFamilyTreeView parentTree = new DocumentFamilyTreeView();
                BeanUtils.copyProperties(parentTree, upperLevel);
                parentTree.setKeyId(upperLevel.getDmsn());
                parentTree.setParentId(0L);
                tempTree.add(parentTree);
                if(isLatestRivRec) {
                    // Adding the latest doc rev for screens(like DMViewer > List  >  View DM Family) that display the most recent document revision tree only.
                    response.setDocumentFamilyTreeView(tempTree);
                    isLatestRivRec = false;
                }
                dmNodeViewList.add(tempResponse.getDocumentFamilyNodeView());
                parentDmDocRevList.add(upperLevel.getDocRev());
            }
        }
        if(!dmNodeViewList.isEmpty()) {
            response.setDocumentFamilyNodeView(dmNodeViewList.get(0));
            response.setDocumentFamilyNodeViewList(dmNodeViewList);
            response.setParentDmDocRevList(parentDmDocRevList);
        }
        return response;
    }

    public DocumentFamilyViewResponseDTO documentFamilyViews(DmDocumentHist req,
                                                             boolean showAllDocs) throws IllegalAccessException,
            InvocationTargetException {
        DocumentFamilyViewResponseDTO response = new DocumentFamilyViewResponseDTO();
        DocumentFamilyNodeView responseChart = new DocumentFamilyNodeView();
        DocumentFamilyNodeView childChart = new DocumentFamilyNodeView();
        List<DocumentFamilyNodeView> chartChildren = new ArrayList<>();
        List<DocumentFamilyTreeView> responseTree = new ArrayList<>();

        //Get ChildUseGroup number 
        DmChildDocs dmChildDocs = dmDocumentDAO.getDMChildUseGroup(req.getBusinessUnit(), req.getDmsn(),
                req.getDocRev());

        if ( dmChildDocs != null) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            List<DMLowerLevelDocumentResponseDTO> lowerList = dmDocumentDAO.getDMLowerLevelDocuments(
                    req.getBusinessUnit(), req.getDmsn(), userInfo.getLoginId(), dmChildDocs.getChildUseGroup(), showAllDocs, businessUnitList);
            for ( DMLowerLevelDocumentResponseDTO lowerList1 : lowerList ) {
                DmDocument upperLevel = dmDocumentDAO.getupperLevelDocument(lowerList1.getBusinessUnit(),
                        lowerList1.getChildDmsn(), true);
                DocumentFamilyNodeView tempChart = new DocumentFamilyNodeView();
                DocumentFamilyTreeView tempTree = new DocumentFamilyTreeView();
                DmDocumentHist dmDocumentHist = new DmDocumentHist();
                BeanUtils.copyProperties(dmDocumentHist, upperLevel);
                BeanUtils.copyProperties( tempTree, upperLevel );
                tempTree.setParentId( req.getDmsn() );
                tempTree.setOwnedByParent(lowerList1.getOwnedByParent());
                if ( "T".equals( lowerList1.getDocSuperseded() ) ) {
                    tempChart.setClassName( "supersededDoc" );
                } else if ( "OBS".equals( lowerList1.getDmStatus() ) ) {
                    tempChart.setClassName( "obsoleteDoc" );
                }
                tempChart.setDescription(
                        DMViewerNodeStgGen(lowerList1.getDmsn(), lowerList1.getDocRev(), lowerList1.getDmStatus(),
                                lowerList1.getDocTitle(), lowerList1.getOwnedByParent(),
                                lowerList1.getDocumentRevision(), lowerList1.getDmTypeCode(), null,
                                lowerList1.getDmReferenceDoc(), lowerList1.getDocumentIdentifier()));

                if ( upperLevel != null ) {
                    DocumentFamilyViewResponseDTO responseTemp = new DocumentFamilyViewResponseDTO();
                    responseTemp = documentFamilyViews( dmDocumentHist, showAllDocs );
                    childChart = responseTemp.getDocumentFamilyNodeView();
                    chartChildren.add( childChart );
                    BeanUtils.copyProperties( tempTree, upperLevel );
                    tempTree.setKeyId( upperLevel.getDmsn() );
                    responseTree.add( tempTree );
                    responseTree.addAll( responseTemp.getDocumentFamilyTreeView() );

                } else {
                    chartChildren.add( tempChart );
                    //Dev Extreme required a keyId to keep from matching with upperlevel ulsn turn negative
                    tempTree.setKeyId( ( upperLevel.getDmsn() * -1 ) );
                    responseTree.add( tempTree );
                }
            }
        }

        if ( "T".equals( req.getDocSuperseded() ) ) {
            responseChart.setClassName( "supersededDoc" );
        } else if ( "OBS".equals( req.getDmStatus() ) ) {
            responseChart.setClassName( "obsoleteDoc" );
        }
        responseChart.setDescription(
                DMViewerNodeStgGen(req.getDmsn(), req.getDocRev(), req.getDmStatus(), req.getDocTitle(), null,
                        req.getDocumentRevision(), req.getDmTypeCode(), null, req.getDmReferenceDoc(),
                        req.getDocumentIdentifier()));
        responseChart.setChildren( chartChildren );

        response.setDocumentFamilyTreeView( responseTree );

        response.setDocumentFamilyNodeView( responseChart );

        return response;
    }

    private Map<String, String> getMajorMinorMap(List<DmDocumentHist> upperLevelList) {
        Map<String, String> majorMinor = new HashMap<>();
        for(DmDocumentHist upperLevel : upperLevelList) {
            String major = majorRev(upperLevel.getDocRev());
            if (StringUtils.isEmpty(major)) {
                continue;
            }
            String minor = upperLevel.getDocRev().substring(major.length());
            if (StringUtils.isEmpty(minor)) {
                continue;
            }
            String last = majorMinor.get(major);
            if (last == null) {
                majorMinor.put(major, minor);
            } else if (last.compareTo(minor) < 0) {
                majorMinor.put(major, minor);
            }
        }
        return majorMinor;
    }
    
    public DocumentFamilyViewResponseDTO getDocumentFamilyViewAll(
            DocumentFamilyViewRequestDTO req) throws IllegalAccessException, InvocationTargetException {
         DocumentFamilyViewResponseDTO response = new DocumentFamilyViewResponseDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<DmDocumentHist> upperLevelList = dmDocumentDAO.getupperLevelDocumentHistListForBusinessUnits(businessUnitList,
                req.getDmsn());
        Map<String, String> majorMinor = getMajorMinorMap(upperLevelList);

        for(DmDocumentHist upperLevel : upperLevelList) {
            String major = majorRev(upperLevel.getDocRev());
            if (StringUtils.isEmpty(major)) {
                continue;
            }
            String minor = upperLevel.getDocRev().substring(major.length());
            if (StringUtils.isEmpty(minor)) {
                continue;
            }
            if ( minor.equals(majorMinor.get(major))) {
                DocumentFamilyViewResponseDTO tempResponse = documentFamilyViewsAll(upperLevel, req.isShowAll());
                List<DocumentFamilyTreeView> tempTree = tempResponse.getDocumentFamilyTreeView();
                //setting parent record for tree view with parentId of 0(top node)
                DocumentFamilyTreeView parentTree = new DocumentFamilyTreeView();
                BeanUtils.copyProperties(parentTree, upperLevel);
                // Get documentStoredAs from DM_RELEASED table
                DmReleased dmReleased = dmDocumentDAO.getDmReleased(upperLevel.getBusinessUnit(), upperLevel.getDmsn(), upperLevel.getDocRev());
                if (dmReleased != null) {
                    parentTree.setDocumentStoredAs(dmReleased.getDocumentStoredAs());
                }
                parentTree.setKeyId(upperLevel.getDmDocumentHistPk());
                parentTree.setParentId(0L);
                tempTree.add(parentTree);
                response.addDocumentFamilyTreeView(tempTree);
            }
        }
        return response;
    }
    
    public DocumentFamilyViewResponseDTO documentFamilyViewsAll(DmDocumentHist req,
                                                                boolean showAllDocs) throws IllegalAccessException,
            InvocationTargetException {
        DocumentFamilyViewResponseDTO response = new DocumentFamilyViewResponseDTO();
        List<DocumentFamilyTreeView> responseTree = new ArrayList<>();

        //Get ChildUseGroup number 
        DmChildDocs dmChildDocs = dmDocumentDAO.getDMChildUseGroup(req.getBusinessUnit(), req.getDmsn(),
                req.getDocRev());

        if ( dmChildDocs != null ) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            List<DMLowerLevelDocumentResponseDTO> lowerList = dmDocumentDAO.getDMLowerLevelDocuments(
                    req.getBusinessUnit(), req.getDmsn(), userInfo.getLoginId(), dmChildDocs.getChildUseGroup(), showAllDocs, businessUnitList);
            for ( DMLowerLevelDocumentResponseDTO lowerList1 : lowerList ) {
                DmDocument upperLevelDm = dmDocumentDAO.getupperLevelDocument(lowerList1.getBusinessUnit(),
                        lowerList1.getChildDmsn(), true);
                DmDocumentHist upperLevel = dmDocumentDAO.getDmDocumentHist(lowerList1.getChildDmsn(),
                        lowerList1.getBusinessUnit(), upperLevelDm.getRevision());
                DocumentFamilyTreeView tempTree = new DocumentFamilyTreeView();
                if ( upperLevel != null ) {
                    BeanUtils.copyProperties( tempTree, upperLevel );
                    tempTree.setDocumentStoredAs(lowerList1.getDocumentStoredAs());
                    tempTree.setParentId( req.getDmDocumentHistPk() );
                    DocumentFamilyViewResponseDTO responseTemp = new DocumentFamilyViewResponseDTO();
                    responseTemp = documentFamilyViewsAll( upperLevel, showAllDocs );
                    BeanUtils.copyProperties( tempTree, upperLevel );
                    tempTree.setKeyId( upperLevel.getDmDocumentHistPk());
                    responseTree.add( tempTree );
                    responseTree.addAll( responseTemp.getDocumentFamilyTreeView() );
                }
            }
        }

        response.setDocumentFamilyTreeView( responseTree );

        return response;
    }

    public ApplyDMTemplateResponseDTO applyDMTemplate ( ApplyDMTemplateRequestDTO req ) {
        ApplyDMTemplateResponseDTO response = new ApplyDMTemplateResponseDTO();
        AttachmentUpdateRequestDTO attachUpdateReq = new AttachmentUpdateRequestDTO();
        PropertyHelper.copyProperties(req, attachUpdateReq);
        if ("T".equals(req.getStoreFile())) {
            try {
                DMAttachmentRequestDTO dmAttachReq = new DMAttachmentRequestDTO();
                dmAttachReq.setBusinessUnit( req.getDmsnBusinessUnit() );
                dmAttachReq.setMasterBusinessUnit(businessUnitDAO.getGBusinessUnit( req.getDmsnBusinessUnit() ).getParentBu());
                dmAttachReq.setLoginId( req.getLoginId() );
                dmAttachReq.setDmsn( req.getDmsn() );
                dmAttachReq.setAtRev( 0 );
                AttachmentResponseDTO dmAttachResponse = attachmentsDAO.getDMAttachment(dmAttachReq);
                if (dmAttachResponse == null || dmAttachResponse.getAttachment() == null || dmAttachResponse.getAttachment().length == 0) {
                    response.setMessage("NO_ATTACH_FOUND");
                    return response;
                }
                attachUpdateReq.setAttachment( dmAttachResponse.getAttachment() );
            } catch (SQLException e) {
                response.setMessage(e.getMessage());
                return response;
            }
        }
        attachUpdateReq.setUpdateKind( UpdateKind.Insert );
        attachUpdateReq.setDocViewed( "F" );
        attachUpdateReq.setAtSn( 0 );
        attachUpdateReq.setAtRev( 0 );
        attachUpdateReq.setStoreDoc("T");
        AttachmentResponseDTO attachUpdateResponse;
        try {
            attachUpdateResponse = attachmentsDAO.updateAttachment( attachUpdateReq );
        } catch ( SQLException e ) {
            response.setMessage( e.getMessage() );
            return response;
        }
        response.setAttachmentGrp( attachUpdateResponse.getAttachmentGrp() );
        response.setAtSn( attachUpdateResponse.getAtSn() );
        response.setAtRev( attachUpdateResponse.getAtRev() );
        return response;
    }

    public String DMViewerNodeStgGen(Long dmsn, String docRev, String dmStatus, String docTitle, String ownedByParent,
                                     String documentRevision, String dmTypeCode, String dmCategory,
                                     String dmReferenceDoc, String documentIdentifier) {
        String response = "";
        if ( dmsn != null ) {
            response += ( "DMSN: " + dmsn + "</br>" );
        }
        if ( docRev != null ) {
            response += ( "DM Revision: " + docRev + "</br>" );
        }
        if ( dmStatus != null ) {
            response += ( "Status: " + dmStatus + "</br>" );
        }
        if ( docTitle != null ) {
            response += ( "Title: " + docTitle + "</br>" );
        }
        if ( ownedByParent != null ) {
            response += ( "Owned By Parent: " + ownedByParent + "</br>" );
        }
        if ( documentRevision != null ) {
            response += ( "Document Revision: " + documentRevision + "</br>" );
        }
        if ( dmTypeCode != null ) {
            response += ( "DM Type Code: " + dmTypeCode + "</br>" );
        }
        if ( dmCategory != null ) {
            response += ( "DM Category Code: " + dmCategory + "</br>" );
        }
        if ( dmReferenceDoc != null ) {
            response += ( "Reference Document: " + dmReferenceDoc + "</br>" );
        }
        if ( documentIdentifier != null ) {
            response += ( "Identifier: " + documentIdentifier + "</br>" );
        }

        return response;
    }

    private String getDocumentApprovalEmailText ( DmDocument document, String by, String fullName, String email ) {
        String msgText = null;
        String base = null;

        long dmsn = document.getDmsn();
        String title = document.getDocTitle();
        String status = document.getDmStatus();
        String bu = document.getBusinessUnit();

        if ( !StringHelper.isUpperCase( document.getWhoResp() ) ) {
            AcIds assigned = userDAO.getAcIds( document.getWhoResp() );
            String fullAssign = assigned.getFirstname() + " " + assigned.getLastname();
            String emailAssign = StringUtils.isNotEmpty(
                    assigned.getEmail()) ? assigned.getEmail() : "Email not on file";
            base = "DM document %1$d Title %2$s at Status %3$s in Business Unit %4$s was assigned to %5$s ( %6$s - " +
            "%7$s )  by %8$s ( %9$s - %10$s )  on %11$Tm/%11$Td/%11$TY %11$Tr without comment.";
            msgText = String.format(base, dmsn, title, status, bu, assigned.getLoginid(), fullAssign, emailAssign, by,
                    fullName, email, document.getDateModified());
        } else {
            // we're a group not a person
            base = "DM document %1$d Title %2$s at Status %3$s in Business Unit %4$s was assigned to approval group " +
             "%5$s by %6$s ( %7$s - %8$s )  on %9$Tm/%9$Td/%9$TY %9$Tr without comment.";
            msgText = String.format(base, dmsn, title, status, bu, document.getWhoResp(), by, fullName, email,
                    document.getDateModified());
        }

        return msgText;
    }

    private String getDocumentNotifyEmailText ( DmDocument document /*, String by, String fullName, String email*/ ) {
        String msgText = null;
        String base = null;

        long dmsn = document.getDmsn();
        String title = document.getDocTitle();
        String status = document.getDmStatus();
        String bu = document.getBusinessUnit();

        if ( !StringHelper.isUpperCase( document.getWhoResp() ) ) {
            AcIds assigned = userDAO.getAcIds( document.getWhoResp() );
            String fullAssign = assigned.getFirstname() + " " + assigned.getLastname();
//            String emailAssign = StringUtils.isNotEmpty( assigned.getEmail() ) ? assigned.getEmail() : "Email not
//            on file";
            base = "DM document %1$d Title %2$s at Status %3$s in Business Unit %4$s was assigned to %5$s ( %6$s ) " +
             "has been released at version %7$s and is available for viewing on %8$Tm/%8$Td/%8$TY %8$Tr.";
            msgText = String.format(base, dmsn, title, status, bu, assigned.getLoginid(), fullAssign,
                    document.getDocRev(), document.getDateModified());
        } else {
            // we're a group not a person
            base = "DM document %1$d Title %2$s at Status %3$s in Business Unit %4$s was assigned to approval group " +
             "%5$s has been released at version %6$s and is available for viewing on %7$Tm/%7$Td/%7$TY %7$Tr.";
            msgText = String.format(base, dmsn, title, status, bu, document.getWhoResp(), document.getDocRev(),
                    document.getDateModified());
        }

        return msgText;
    }

    public boolean sendDocumentEmail(String to_loginId, String type, DmDocument document,
                                     Session session) throws Exception {
        AcIds user = userDAO.getAcIds( to_loginId );
        if ( user == null || !"T".equals( user.getReceiveDmEmail() ) || StringUtils.isEmpty( user.getEmail() ) ) {
            return false;
        }

        String toEmail = user.getEmail();

        AcIds by = userDAO.getAcIds( userInfo.getLoginId() );
        String fullBy = by.getFirstname() + " " + by.getLastname();
        String emailBy = StringUtils.isNotEmpty( by.getEmail() ) ? by.getEmail() : "Email not on file";

        String msgText = null;
        if ( "approval".equals( type ) ) {
            msgText = getDocumentApprovalEmailText( document, by.getLoginid(), fullBy, emailBy );
        } else if ( "notify".equals( type ) ) {
            msgText = getDocumentNotifyEmailText( document/*, by.getLoginid(), fullBy, emailBy*/ );
        } else {
            msgText = "DM Document " + document.getDmsn();
        }

        GEmailMsgWeb anEmail = new GEmailMsgWeb();
        anEmail.setRecipientCode( to_loginId );
        anEmail.setRecipientType( "U" );
        anEmail.setRecipntEmailAddr( toEmail );
        anEmail.setMessageType( "DM" );
        anEmail.setMessageText( msgText );
        anEmail.setrStatus( "A" );
        anEmail.setMessageMtsn( 0 );
        anEmail.setDocumentSn( document.getDmsn() );
        anEmail.setBusinessUnit( userInfo.getBusinessUnit() );

        if ( session == null ) {
            emailDAO.insertEmailMsg( anEmail );
        } else {
            emailDAO.insertEmailMsg( anEmail, session );
        }

        return true;
    }

    public DmTypeResponseDTO saveOrUpdateDmType(DmTypePageHeaderRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        String success = "";
        DmTypeResponseDTO dmType1 = new DmTypeResponseDTO();
        DmTypeHist dmTypeHist = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<DmType> dmTypeList = dmTypeDAO.getDmTypeDocumentList(businessUnits, req.getDmTypeCode(), null);

        if (dmTypeList.isEmpty()) {
            dmTypeHist = dmTypeDAO.getDmTypeHist(businessUnits, req.getDmTypeCode());
        }

        if (!dmTypeList.isEmpty() && req.getDmTypePk() == 0) {
            dmType1.setMessage("DUPLICATE_DMTYPE_CODE");
            return dmType1;
        } else {
            if (dmTypeHist != null && req.getDmTypePk() == 0 && isNullorEmpty(req.getUseHistory())) {
                dmType1.setMessage("DUPLICATE_DMTYPE_CODE_IN_HIST");
                return dmType1;
            } else {
                Set<String> excludeSet = PropertyHelper.getNullPropertyNamesSet(req);
                String[] propertiesToIgnore = new String[excludeSet.size()];
                propertiesToIgnore = excludeSet.toArray(propertiesToIgnore);
                if (req.getDmTypePk() == 0) {
                    DmType dmType4 = new DmType();
                    DmTypeExt dmTypeExt4 = new DmTypeExt();
                    PropertyHelper.copyProperties(req, dmType4, propertiesToIgnore);
                    PropertyHelper.copyProperties(req, dmTypeExt4, propertiesToIgnore);
                    PropertyHelper.copyProperties(req.getDmTypeExt(), dmTypeExt4,
                            PropertyHelper.getNullPropertyNames(req.getDmTypeExt()));
                    dmType4.setCommentsMtsn(
                            memoService.saveMemo("DM", req.getBusinessUnit(), req.getCommentsStringMtsn(),
                                    Long.valueOf(0)));
                    dmType4.setRevisedBy(userInfo.getLoginId());
                    dmType4.setRevisionDate(dateUtils.getCurrentUTCDate());
                    dmType4.setDmTypeExt(dmTypeExt4);
                    dmTypeExt4.setDmType(dmType4);
                    DmType dmType3 = dmTypeDAO.saveOrUpdateDmType(dmType4);
                    dmType1.setDmType(dmType3);
                    dmType1.getDmType().setDmTypeExt(dmTypeExt4);
                } else {
                    DmType dmType2 = new DmType();
                    DmTypeExt dmTypeExt2 = new DmTypeExt();

                    if (req.getDmTypeExt().getUseEmailForDm() == null) {
                        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
                        req.getDmTypeExt().setUseEmailForDm(gBusinessUnit.getUseEmailForDm());
                    }

                    PropertyHelper.copyProperties(req, dmType2, propertiesToIgnore);
                    PropertyHelper.copyProperties(req, dmTypeExt2, propertiesToIgnore);
                    PropertyHelper.copyProperties(req.getDmTypeExt(), dmTypeExt2,
                            PropertyHelper.getNullPropertyNames(req.getDmTypeExt()));

                    dmType2.setDmTypeExt(dmTypeExt2);
                    dmTypeExt2.setDmType(dmType2);

                    if (isNullorEmpty(req.getUseHistory())) {
                        DmType dmType = dmTypeList.stream().filter(item -> item.getBusinessUnit().equals(req.getBusinessUnit()))
                                .collect(Collectors.toList())
                                .get(0);
                        dmType2.setRevision(dmType.getRevision() + 1);
                    }
                    dmType2.setRevisedBy(userInfo.getLoginId());
                    dmType2.setRevisionDate(dateUtils.getCurrentUTCDate());
                    if (!isNullorEmpty(req.getUseHistory()) && ("T").equals(req.getUseHistory())) {
                        dmType2.setDmTypePk(0l);
                        dmTypeExt2.setDmTypePk(0l);
                    }
//                    Long commentsMtsnToSave = ((dmType != null && dmType.getCommentsMtsn() != null) ? dmType.getCommentsMtsn() : 0L);
                    long savedComments = memoService.saveMemo("DM", req.getBusinessUnit(), req.getCommentsStringMtsn(),
                            0L);
                    dmType2.setCommentsMtsn(savedComments);
                    DmType dmType3 = dmTypeDAO.saveOrUpdateDmType(dmType2);
                    dmType1.setDmType(dmType3);
                    dmType1.getDmType().setDmTypeExt(dmTypeExt2);
                }
                success = req.getDmTypePk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        if (req.getDmTypePk() == 0) {
            Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(req.getBusinessUnit(), businessUnits, userInfo.getSecurityGroups());
            userInfo.setAllowDenyMap(allowDenyMap);
            dmType1.setDmTypesToEdit(allowDenyMap.get("DMTypesEdit"));
        }
        dmType1.getDmType().getDmTypeExt().setDmType(null);
        return dmType1;
    }

    public GEscalationResponseDTO getDmVoidDocumentList(GEscalationDocumentQueryRequestDTO req) {
        GEscalationResponseDTO response = new GEscalationResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<DmDocument> result = dmTypeDAO.getDmVoidDocumentList(buList, req);
        response.setDmDocumentList(result);

        return response;
    }

    public GEscalationResponseDTO fetchDmVoidDocumentList(GEscalationDocumentQueryRequestDTO req) {
        GEscalationResponseDTO response = new GEscalationResponseDTO();
        req.setLoginId(userInfo.getLoginId());
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> dmTypesToView = allowDenyMap.get("DMTypesView");
        List<DmDocument> tlist = dmDocumentDAO.getDmVoidDocumentList(req, dmTypesToView, userInfo.isActivateSupplierBySiteCode());
        List<DmDocument> resultList = new ArrayList<>();
        
        for(DmDocument doc: tlist){
            boolean isAllowedToView = true;
            
            List<String> partNumbers = dmDocumentDAO.getPartsByDoc(doc.getDmsn(), doc.getBusinessUnit());
            if(partNumbers.size()>0){
                for(String partNumber: partNumbers){
                    if(isAllowedToView && exportLicenseSvc.exportRestricted(partNumber, "", Boolean.TRUE)){
                        isAllowedToView = false;
                    }
                }
            }
            
            if ( isAllowedToView ) {
                resultList.add(doc);
            }
        }
        
        response.setDmDocumentList(resultList);
        return response;
    }

    public GEscalationResponseDTO getDmNumberVoidDocumentList(GEscalationDocumentQueryRequestDTO req) {
        GEscalationResponseDTO response = new GEscalationResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<DmDocument> result = dmTypeDAO.getDmNumberVoidDocumentList(buList, req);
        response.setDmDocumentList(result);

        return response;
    }

    public DMTypeRespListResponseDTO getDmTypeDocumentList(DmTypeListRequestDTO req) {
        DMTypeRespListResponseDTO response = new DMTypeRespListResponseDTO();
        List<DmType> finalResult = new ArrayList<>();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());


        List<DmType> result = dmTypeDAO.getDmTypeDocumentList(buList, req.getDmTypeCode(), req.getTypeDesc());
        if (result.size() > 0) {
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
            for (DmType dmType : result) {
                dmType.setCommentsStringMtsn(
                        gTaskPlanTemplateService.getConvertedTextOfMemo("DM", dmType.getBusinessUnit(),
                                dmType.getCommentsMtsn(), null));

                if (dmType.getDmTypeExt() == null ) {
                    DmTypeExt dmTypeExt = new DmTypeExt();
                    dmType.setDmTypeExt(dmTypeExt);
                }

                if (dmType.getDmTypeExt().getUseEmailForDm() == null) {
                    dmType.getDmTypeExt().setUseEmailForDm(gBusinessUnit.getUseEmailForDm());
                }

                dmType.getDmTypeExt().setDmType(null);
                finalResult.add(dmType);
            }
            response.setDmTypeList(finalResult);
        }
        return response;
    }

    public ResultDTO updateVoidDocument(GEscalationDocumentQueryRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        DmDocument dmDocument = null;
        boolean success = false;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        dmDocument = dmTypeDAO.getDmDocument(businessUnits, req);

        if (dmDocument != null && req.getDmDocumentPk() == 0) {
            response.setMessage("Record Not Found");
        } else {
            if (dmDocument != null && req.getDmDocumentPk() != 0) {
                if (req.getDmStatus().equals("VD")) {
                    dmDocument.setDmStatus("VD");
                }
                dmDocument.setNextEscDate(req.getNextEscDate());
                dmDocument.setLastEscLoginid(req.getLastEscLoginid());
                success = dmTypeDAO.updateVoidDocument(dmDocument);
                if (success) {
                    response.setMessage("RECORD_UPDATED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(success);
                }

            }
        }
        return response;
    }
    
    public ResultDTO saveOrUpdateDmTypeToApprovals(DmTypeToAprovalsRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        String success = "";
        DmTypeToAprovals dmTypeToAprovals =null;
       
        for(DmTypeToAprovals dmTypeToAproval:req.getDmTypeToAprovalsList()){
            dmTypeToAprovals = dmTypeDAO.getDmTypeToAprovals(req.getDmTypeCode(), dmTypeToAproval.getApprovalGroup(),
                    dmTypeToAproval.getBusinessUnit());
            if (dmTypeToAprovals != null && utilService.isDuplicateBasedOnPk(dmTypeToAproval.getDmTypeToAprovalsPk(), dmTypeToAprovals.getDmTypeToAprovalsPk())) {
                response.setMessage("DUPLICATE_APPROVALS_CODE");
                return response;
            } else {
                validationAssignToDataResponseDTO validInfo = ncService.validateAssignToData(
                        dmTypeToAproval.getApprovalGroup());
                if(isNullorEmpty(validInfo.getMessage())){
                    dmTypeToAproval.setDmTypeCode(req.getDmTypeCode());
                    if(!isNull(validInfo.getAppGroup())) {
                        dmTypeToAproval.setOrigBusinessUnit(validInfo.getAppGroup().getBusinessUnit());
                    } else {
                        dmTypeToAproval.setOrigBusinessUnit(userInfo.getBusinessUnit());
                    }
                    dmTypeDAO.saveOrUpdateDmTypeToApprovals(dmTypeToAproval);
                    success = dmTypeToAproval.getDmTypeToAprovalsPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                    response.setMessage(success);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                } else {
                    response.setMessage(validInfo.getMessage());
                    return response;
                }

            }
        }
        
        return response;
    }
    
     public ResultDTO saveOrUpdateDmTypeToCatRel(DmTypeToCatRelRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        String success = "";
        DmTypeToCatRel dmTypeToCatRels =null;
       
        for(DmTypeToCatRel dmTypeToCatRel:req.getDmTypeToCatRelList()){
             dmTypeToCatRels = dmTypeDAO.getDmTypeToCatRel(req.getDmTypeCode(), dmTypeToCatRel.getDmCategory(), req.getBusinessUnit());
            if (dmTypeToCatRels != null && dmTypeToCatRel.getDmTypeToCatRelPk() == 0) {
             response.setMessage("DUPLICATE_DMCATEGORY_CODE");
             return response;
        } else {
            dmTypeToCatRel.setDmTypeCode(req.getDmTypeCode());
            dmTypeDAO.saveOrUpdateDmTypeToCatRel(dmTypeToCatRel);
            success = dmTypeToCatRel.getDmTypeToCatRelPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
            response.setPkValue(Long.valueOf(dmTypeToCatRel.getDmTypeToCatRelPk()));
            response.setMessage(success);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        }
        return response;
    }
     
    public void saveOrUpdateDmDocumentToKeyword(DmDocumentManagementRequestDTO req) throws Exception, Throwable { 
        if(req.isKeywordsUpdated()) {
        //remove old keyword List
            dmDocumentDAO.deleteDmDocumentToKeywordRelations(req.getDmsn(), req.getBusinessUnit());
            //Add new records
            if(req.getDmDocumentToKeywordList() != null) {
        for(DmDocumentToKeyword dmDocToKeyword : req.getDmDocumentToKeywordList()){
                    DmDocumentToKeyword recordToSave = new DmDocumentToKeyword();
                    recordToSave.setKeyword(dmDocToKeyword.getKeyword());
                    recordToSave.setDmsn(req.getDmsn());
                    recordToSave.setBusinessUnit(req.getBusinessUnit());
                    dmDocumentDAO.saveOrUpdateDmDocumentToKeyword(recordToSave); 
        }
    }
        }
    }
     
    public DmDcoumentManagementResponseDTO saveOrUpdateDmDocument(
            DmDocumentManagementRequestDTO req) throws Exception, Throwable {
        DmDcoumentManagementResponseDTO response = new DmDcoumentManagementResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        DmType dmType = dmDocumentDAO.getDmType(req.getDmTypeCode(), businessUnits);
        
        DmDocument dmDocument = new DmDocument();

        dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());

        if (isProgramCodeDenied(req)) {
            response.setMessage("PLEASE_ENTER_VALID_PROGRAM_CODE_BEFORE_CONTINUING");
            return response;
        }
        String saveValidation = getValidationMsg(req, dmType, req.isUserAcceptedWarnings()  || isNull(req.isFromDmEvaluation()));
        if(!isNullorEmpty(saveValidation)){
            response.setMessage(saveValidation);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setValidationFailed(true);
            return response;
        }
        
        if (dmDocument != null && req.getDmDocumentPk() == 0) {
            response.setMessage("DUPLICATE_DM_DOCUMENT");
            return response;
        }
          
        DmDocument saveDocument = new DmDocument();
        if (req.getDmDocumentPk() == 0) {
            PropertyHelper.copyProperties(req, saveDocument);
            if(req.isEvalMtsnEdited()){
                saveDocument.setEvalMtsn(
                        memoService.saveMemo("DM", req.getBusinessUnit(), req.getEvalStringMtsn(), Long.valueOf(0)));
            }
            if(req.isRelMtsnEdited()){
                saveDocument.setRelMtsn(
                        memoService.saveMemo("DM", req.getBusinessUnit(), req.getRelStringMtsn(), Long.valueOf(0)));
            }
            
            //set remaining defaults for WE
            saveDocument.setDateModified(dateUtils.getCurrentUTCDate());
            saveDocument.setDateCreate(dateUtils.getCurrentUTCDate());
            saveDocument.setNextEscDate(setDmEscDate("WE",dmType.getDmTypeCode(),saveDocument.getBusinessUnit()));
            saveDocument.setDmrsn(req.getUploadedAttachment().getDmrsn());

            if(dmType.getAlwReleaseSecdOnly().equals("T")) {
                saveDocument.setAlwReleaseSecdOnly("T");
            }
            
            saveDocument = dmDocumentDAO.saveOrUpdateDmDocument(saveDocument);
                req.setDmsn(saveDocument.getDmsn());
                saveOrUpdateDmDocumentToKeyword(req);
             
            agingService.saveAgingInfo("DM", saveDocument.getDmsn(), saveDocument.getDmStatus(), req.getDmStatus(),
                    saveDocument.getWhoResp(), saveDocument.getDeptNumber(), saveDocument.getDocRev(), null, userInfo.getLoginId(),
                    saveDocument.getBusinessUnit());
            
            //auto process from create(WE) to WA
            if(dmType.getAutoProcessFromWe().equals("T")){
//                DmDocumentRequestDTO processReq = new DmDocumentRequestDTO(saveDocument.getBusinessUnit(),
//                saveDocument.getDmsn(), saveDocument.getDmStatus());
//                DmDocumentNextStatusResponseDTO processResponse = documentProcessToNextStatus(processReq);
//                if(!isNullorEmpty(processResponse.getMessage())){
//                    saveDocument = processResponse.getDmDocument();
//                    response.setDmApprGroup(processResponse.getDmApprGroup());
//                }
                //moved to client side due to scope issue
                response.setMessage("AUTO_PROCESS");
            }

            getNcRecordForDm(saveDocument);
            getCmRecordForDm(saveDocument);
            getProjectDescForDm(saveDocument);

            response.setDmDocument(saveDocument);
            
            //lock new record
//            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(saveDocument.getDmsn(), "DM",
//            userInfo.getLoginId(), saveDocument.getBusinessUnit(), false);
//            if (!lockResponse.isSuccess()) {
//                response.setMessage(lockResponse.getMessage());
//                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            }
        } else {
            PropertyHelper.copyProperties(req, saveDocument);
            saveDocument.setRevision(dmDocument !=null ? (dmDocument.getRevision()+1) : req.getRevision());
            if(req.isEvalMtsnEdited()){
                saveDocument.setEvalMtsn(memoService.saveMemo("DM", req.getBusinessUnit(), req.getEvalStringMtsn(),
                        dmDocument.getEvalMtsn()));
            }
            if(req.isRelMtsnEdited()){
                saveDocument.setRelMtsn(memoService.saveMemo("DM", req.getBusinessUnit(), req.getRelStringMtsn(),
                        dmDocument.getRelMtsn()));
            }
            if(req.isApprovalMtsnEdited()){
                saveDocument.setApprovalMtsn(
                        memoService.saveMemo("DM", req.getBusinessUnit(), req.getApprovalStringMtsn(),
                                dmDocument.getApprovalMtsn()));
            }
            if(req.isIsDeleted()){
                saveDocument.setFilenameSecondary(null);
                saveDocument.setDateCreateSecondary(null);
                saveDocument.setDateFileModifiedSecondary(null);
                saveDocument.setDmrsnSecondary(0);
            }
//            if (req.getDmStatus().equals("REL")) { // TODO  here documentStoredAs and docRevIndex are unable to
//             find ,currently we are seting null
//                DmReleased dmReleased = new DmReleased(0, req.getDmsn(), req.getDocRev(), req.getDmrsn(), req
//                .getFilename(), req.getDateReleased(), req.getDocSuperseded(), req.getRevSupersedesPreRev(), req
//                .getBusinessUnit(), req.getFactoryCode(), req.getLocation(), req.getDmReferenceDoc(), req
//                .getDocumentRevision(), null, req.getDocumentIdentifier(), req.getNcsn(), null);
//                dmReleasedDAO.saveDmReleased(dmReleased);
//            }
            saveDocument.setDateModified(dateUtils.getCurrentUTCDate());
            saveDocument.setWhoModified(userInfo.getLoginId());
            saveDocument = dmDocumentDAO.saveOrUpdateDmDocument(saveDocument);
            saveOrUpdateDmDocumentToKeyword(req);
                
            getNcRecordForDm(saveDocument);
            getCmRecordForDm(saveDocument);
            getProjectDescForDm(saveDocument);
            
            response.setDmDocument(saveDocument);
            if("OBS".equals(req.getDmStatus())) {
                agingService.saveAgingInfo("DM", saveDocument.getDmsn(), dmDocument.getDmStatus(), saveDocument.getDmStatus(),
                               saveDocument.getWhoResp(), saveDocument.getDeptNumber(), saveDocument.getDocRev(),
                               req.getComments(), userInfo.getLoginId(), saveDocument.getBusinessUnit());
            }
            
            //drop autolink
            if(req.isDropAutoLink()){
                if("AM".equals(saveDocument.getDocLinkFrom())){
                    attachmentsDAO.deleteDmAttachment("AM_GRP_TO_ATTACH", dmDocument.getDocLinkSn(), null, null, null,
                            businessUnits, dmDocument.getDmsn());
                } else {
                    attachmentsDAO.deleteDmAttachment("RI_GRP_TO_ATTACH", dmDocument.getDocLinkSn(),
                            dmDocument.getPoNumber(), dmDocument.getPoLine(), dmDocument.getReleaseNum(), businessUnits,
                            dmDocument.getDmsn());
                }
                
            }
        }      
        List<DmDocumentToKeyword> keyword = dmDocumentDAO.getDmDocumentToKeywordList(saveDocument.getBusinessUnit(),
                saveDocument.getDmsn());
        response.setDmDocumentToKeywordList(keyword);               
        return response;
    }

    public DmDcoumentManagementResponseDTO checkInCheckOutDmDocument(
            DmDocumentCheckInOutRequestDTO req) throws Exception, Throwable {
        DmDcoumentManagementResponseDTO response = new DmDcoumentManagementResponseDTO();
        boolean updateAging = false;
        DmDocument dmDocument = dmDocumentDAO.getDmDocumentRecord(req.getDmsn(), req.getBusinessUnit());
        if(dmDocument != null) {
            Date now = dateUtils.getCurrentUTCDate();
            if(req.isCheckOut()) {
                DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnitDAO.getBusinessUnitList(dmDocument.getBusinessUnit()));
                if(dmDocument.getDateCheckedout() != null) {
                    response.setMessage("DM_DOCUMENT_IS_ALREADY_CHECKED_OUT");
                    return response;
                }
                dmDocument.setDateCheckedout(now);
                dmDocument.setCheckedoutBy(req.getLoginId());
                dmDocument.setDocPath("Web Download");
                dmDocument.setDateCheckedin(null);
                dmDocument.setCheckedinBy(null);
                dmDocument.setCheckedoutDocPath(dmType.getDefaultDocPath());
                updateAging = true;
            } else if(req.isCheckIn()) {
                if(dmDocument.getDateCheckedin()!= null) {
                    response.setMessage("DM_DOCUMENT_IS_ALREADY_CHECKED_IN");
                    return response;
                }
                DmCreateAttachmentDTO saveDocumentDto = new DmCreateAttachmentDTO(req.getFilename(),
                        req.getBusinessUnit(), "P", req.getAttachment());
                dmDocument.setDmrsn(saveDmDocumentAttach(saveDocumentDto));
                dmDocument.setFilename(req.getFilename());
                dmDocument.setDateCheckedout(null);
                dmDocument.setCheckedoutBy(null);
                dmDocument.setDocPath(null);
                dmDocument.setDateFileModifiedPrimary(now);
                dmDocument.setDateCheckedin(now);
                dmDocument.setCheckedinBy(req.getLoginId());
                dmDocument.setCheckedoutDocPath(null);
                updateAging = true;
            } else if(req.isUnCheckOut()) {
                dmDocument.setDateCheckedout(null);
                dmDocument.setCheckedoutBy(null);
                dmDocument.setDocPath(null);
                dmDocument.setDateCheckedin(null);
                dmDocument.setCheckedinBy(null);
                dmDocument.setCheckedoutDocPath(null);
                updateAging = true;
            } else {
                response.setMessage("INVALID_REQUEST");
            }
            if(updateAging) {
                dmDocument.setRevision(dmDocument.getRevision() + 1);
                dmDocument.setDateModified(now);
                dmDocument.setWhoModified(req.getLoginId());
                dmDocumentDAO.saveDmDocument(dmDocument);
//                agingService.saveAgingInfo("DM", dmDocument.getDmsn(), dmDocument.getDmStatus(), dmDocument
//                .getDmStatus(),
//                    dmDocument.getWhoResp(), " ", dmDocument.getDocRev(),
//                    req.getAgingComments(), userInfo.getLoginId(), dmDocument.getBusinessUnit());
            }
            getNcRecordForDm(dmDocument);
            getCmRecordForDm(dmDocument);
            getProjectDescForDm(dmDocument);
            response.setDmDocument(dmDocument);
        } else {
            response.setMessage("DM_DOCUMENT_NOT_FOUND");
        }
        return response;
    }
     
     //still have to figure out what to return when creating multiple
     public DmCreateMultipleResponseDTO createMultipleDmDocuments(DmCreateRequestDTO req) throws Exception, Throwable {
        DmCreateMultipleResponseDTO response = new DmCreateMultipleResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        DmType dmType = dmDocumentDAO.getDmType(req.getDmType(), businessUnits);
        for(DmCreateAttachmentWithoutContentDTO temp : req.getUploadedAttachmentList()){
            DmDocument saveDocument = new DmDocument("F", "F", "F", 0L, 0L, 0L, temp.getBusinessUnit(), "F", 0L, 0L, 0L,
                    0L, "F", req.getDocRev(), "F", "F", "F", "F", "F", "T", 1L, "F", "F", "F", "WE", req.getDmType(),
                    req.getDocumentRevision(), userInfo.getLoginId(), temp.getOwner(), temp.getDocAuthor(),
                    userInfo.getLoginId());
            if("T".equals(dmType.getAutoFillTitle()) || "T".equals(temp.getAutoFillTitle())){
                saveDocument.setDocTitle(temp.getFilename());
            }
            PropertyHelper.copyProperties(req.getDmDocument(), saveDocument, PropertyHelper.getNullPropertyNames(req.getDmDocument()));
            
            // This ensures mass uploaded documents inherit template capability from their DM Type
            if("T".equals(dmType.getUseAsFillInTemplate())){
                saveDocument.setIsFillInTemplate("T");
            }
            
            saveDocument.setFilename(temp.getFilename());
            saveDocument.setDateModified(dateUtils.getCurrentUTCDate());
            saveDocument.setDateCreate(dateUtils.getCurrentUTCDate());
            saveDocument.setNextEscDate(setDmEscDate("WE",dmType.getDmTypeCode(),temp.getBusinessUnit()));
            saveDocument.setDmrsn(temp.getDmrsn());
            
            saveDocument = dmDocumentDAO.saveOrUpdateDmDocument(saveDocument);
            agingService.saveAgingInfo("DM", saveDocument.getDmsn(), saveDocument.getDmStatus(),
                    saveDocument.getDmStatus(), saveDocument.getWhoResp(), saveDocument.getDeptNumber(), saveDocument.getDocRev(), null,
                    userInfo.getLoginId(), saveDocument.getBusinessUnit());
            
            //auto process from create(WE) to WA
            if(dmType.getAutoProcessFromWe().equals("T")){
                DmDocumentRequestDTO processReq = new DmDocumentRequestDTO(saveDocument.getBusinessUnit(),
                        saveDocument.getDmsn(), saveDocument.getDmStatus());
                DmDocumentNextStatusResponseDTO processResponse = documentProcessToNextStatus(processReq);
                if(!isNullorEmpty(processResponse.getMessage())){
                    saveDocument = processResponse.getDmDocument();
                    //response.setDmApprGroup(processResponse.getDmApprGroup());
                }
            }
            response.addDocumentList(saveDocument);
        }
        return response;
     }

    public Date setDmEscDate(String status, String dmTypeCode, String businessUnit) throws SQLException{
        return setDmEscDate(status, dmTypeCode, businessUnit, null);
    }

     public Date setDmEscDate(String status, String dmTypeCode, String businessUnit, Date docReviewDate) throws SQLException{
        Integer escDelay = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        DmType dmType = dmDocumentDAO.getDmType(dmTypeCode, businessUnits);
        Date escDate = dateUtils.getCurrentUTCDate();
        switch (status) {
            case "WE":
                if (dmType.getEscNotifyWe()!= null && dmType.getEscNotifyWe() > 0) {
                    escDelay = dmType.getEscNotifyWe();
                }
                break;
            case "WA":
                if (dmType.getEscNotifyWa()!= null && dmType.getEscNotifyWa()> 0) {
                    escDelay = dmType.getEscNotifyWa();
                }
                break;
            case "WR":
                if (dmType.getEscNotifyWr() != null && dmType.getEscNotifyWr()> 0) {
                    escDelay = dmType.getEscNotifyWr();
                }
                break;
            case "REL":
                if (dmType.getEscNotifyRel() != null) {
                    escDelay = dmType.getEscNotifyRel();
                }
                escDate = !isNull(docReviewDate) ? docReviewDate : null;
                break;
            default:
                escDelay = 0;
                break;
        }


        if(escDelay != null &&  ("REL".equals(status) || escDelay > 0)){
            if(escDate != null) {
                escDate = nextDateInRange.calculateNextDate(escDate, escDelay, businessUnit);
            } else {
                // If no review date for REL status, keep escDate as null
                escDate = null;
            }
        } else {
            escDate = null;
        }
        return escDate; 
     }

    public DmCreateAttachmentWithoutContentDTO uploadDmCreateAttachment(MultipartFile file,
                                                                        String documentStoredAs,
                                                                        String businessUnit) throws Exception {
        if(isNullorEmpty(documentStoredAs)) {
            documentStoredAs = "P";
        }

        if (featureFlagService.isEnabled(FeatureFlagKeys.DM_STREAM_LARGE_UPLOADS)) {
            // TFS 2513281 enabled: stream the file straight to the DB and enforce MAX_ATTACHMENT_SIZE.
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            if (gSetup.getMaxAttachmentSize() != null && gSetup.getMaxAttachmentSize() > 0) {
                long maxSizeBytes = gSetup.getMaxAttachmentSize() * 1048576L;
                if (file.getSize() > maxSizeBytes) {
                    long fileSizeMB = (long) Math.ceil((double) file.getSize() / 1048576L);
                    throw new IllegalStateException(
                        PropertyUtil.getString("FILE_SIZE_OF_THE_FILE_BEING_SAVED_IS_GREATER_THAN_THE_MAXIMUM_ATTACHMENT_FILE_SIZE")
                            .replace("%1%", String.valueOf(fileSizeMB))
                            .replace("%2%", String.valueOf(gSetup.getMaxAttachmentSize())));
                }
            }

            String resolvedBusinessUnit = !isNullorEmpty(businessUnit) ? businessUnit : userInfo.getBusinessUnit();

            DmCreateAttachmentWithoutContentDTO response = new DmCreateAttachmentWithoutContentDTO();
            response.setFilename(file.getOriginalFilename());
            response.setDmrsn(dmRepositoryDAO.saveDmRepositoryRecFromStream(
                    file.getOriginalFilename(), resolvedBusinessUnit, documentStoredAs,
                    file.getInputStream(), file.getSize()));
            response.setBusinessUnit(resolvedBusinessUnit);
            response.setDocumentStoredAs(documentStoredAs);
            return response;
        } else {
            // Prior behavior (TFS 2513281 disabled): buffer the whole file into a byte[] in JVM heap.
            DmCreateAttachmentDTO request = new DmCreateAttachmentDTO();
            request.setFilename(file.getOriginalFilename());
            request.setBusinessUnit(!isNullorEmpty(businessUnit) ? businessUnit : userInfo.getBusinessUnit());
            request.setDocumentStoredAs(documentStoredAs);
            request.setDocument(file.getBytes());

            DmCreateAttachmentWithoutContentDTO response = new DmCreateAttachmentWithoutContentDTO();
            response.setFilename(file.getOriginalFilename());
            response.setDmrsn(saveDmDocumentAttach(request));
            response.setBusinessUnit(!isNullorEmpty(businessUnit) ? businessUnit : userInfo.getBusinessUnit());
            response.setDocumentStoredAs(documentStoredAs);
            return response;
        }
    }

     public Long saveDmDocumentAttach(DmCreateAttachmentDTO attach) throws SQLException, Exception{
        byte[] bytes = attach.getDocument();
        Blob blob = null;
        if (bytes != null) {
            blob = new javax.sql.rowset.serial.SerialBlob( bytes );
        }
        DmRepository repository = new DmRepository(0, attach.getFilename(), dateUtils.getCurrentUTCDate(), blob,
                attach.getBusinessUnit(), attach.getDocumentStoredAs());
        Long dmrsn = dmRepositoryDAO.saveDmRepositoryRec( repository );
        return dmrsn;
     }

    @Transactional
    public DmChildListResponseDTO saveOrUpdateDmChildDocument(DmChildDocsRequestDTO req) throws Exception {
        DmChildListResponseDTO response = new DmChildListResponseDTO();

        Transaction tx = null;
        if (req.getDmChildDocsList() != null && !req.getDmChildDocsList().isEmpty()) {
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
                DmDocument parentDmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
                DmType parentDmType = dmDocumentDAO.getDmType(parentDmDocument.getDmTypeCode(), businessUnits);

                String[] exclude = {"dmChildDocsPk", "childDocRev"};
                for (DmChildDocs dmChildDoc : req.getDmChildDocsList()) {
                    DmChildDocs dbChild = null;

                    if (dmChildDoc.getDmChildDocsPk() > 0) {
                        // UPDATE: Fetch existing record by PRIMARY KEY
                        dbChild = session.get(DmChildDocs.class, dmChildDoc.getDmChildDocsPk());

                        // Validate new childDmsn doesn't conflict with OTHER records
                        if (dbChild != null && dbChild.getChildDmsn() != dmChildDoc.getChildDmsn()) {
                            DmChildDocs conflictCheck = dmDocumentDAO.getDmChildDocument(session, req.getDmsn(), dmChildDoc.getChildDmsn(), req.getBusinessUnit());
                            if (conflictCheck != null) {
                                response.setMessage("DUPLICATE_CHILD_DMSN");
                                return response;
                            }
                        }
                    } else {
                        // INSERT: Check for duplicate childDmsn
                        dbChild = dmDocumentDAO.getDmChildDocument(session, req.getDmsn(), dmChildDoc.getChildDmsn(), req.getBusinessUnit());
                        if (dbChild != null) {
                            response.setMessage("DUPLICATE_CHILD_DMSN");
                            return response;
                        }
                    }

                    if (dbChild == null) {
                        // new
                        dbChild = new DmChildDocs();
                        DmDocument doc = dmDocumentDAO.getDmDocument(session, dmChildDoc.getBusinessUnit(), dmChildDoc.getChildDmsn());
                        if (doc == null) {
                            throw new IllegalArgumentException("DOCUMENT_NOT_FOUND");
                        }
                        dbChild.setDmsn(req.getDmsn());
                        dbChild.setChildDocRev(doc.getDocRev());
                        PropertyHelper.copyProperties(dmChildDoc, dbChild, exclude);
                        dbChild.setReasonModified("I");
                    } else {
                        PropertyHelper.copyProperties(dmChildDoc, dbChild);
                        dbChild.setReasonModified("U");
                    }

                    if(parentDmType.getEnableLinkedPc().equals("T")) {
                        DmDocument childDmDocument = dmDocumentDAO.getDmDocument(dmChildDoc.getBusinessUnit(), dmChildDoc.getChildDmsn());
                        childDmDocument.setWhoResp(parentDmDocument.getWhoResp());
                        childDmDocument.setRevision(childDmDocument.getRevision() + 1);
                        dmDocumentDAO.saveDmDocument(childDmDocument);
                    }

                    Date curDate = utilDAO.getCurrentUTCDate();

                    dbChild.setWhoModified(userInfo.getLoginId());
                    dbChild.setDateModified(curDate);

                    List<DmChildDocs> childDocsToSave = new ArrayList<>();
                    childDocsToSave.add(dbChild);

                    if ("T".equals(dbChild.getOwnedByParent())) {
                        List <DmChildDocs> ownedByParentDocs = dmDocumentDAO.getDmOwningParentDocumentList(session, dbChild.getChildDmsn(), req.getBusinessUnit());
                        if (!isNull(ownedByParentDocs) && !ownedByParentDocs.isEmpty()) {
                            ownedByParentDocs.forEach(doc -> {
                                doc.setOwnedByParent("F");
                                doc.setWhoModified(userInfo.getLoginId());
                                doc.setDateModified(curDate);
                            });
                            childDocsToSave.addAll(ownedByParentDocs);
                        }
                    }

                    dmDocumentDAO.saveOrUpdateDmChildDocumentList(session, childDocsToSave);
                }

                tx.commit();
            } catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                logger.error(e.getMessage());
                throw (e);
            } finally {
                if (session != null) {
                    session.close();
                }
            }
        }

        List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(req.getDmsn(), req.getBusinessUnit());
        response.setChildDocs(childDocs);

        return response;
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation,
                                   boolean userAcceptedWarnings) {
        boolean fail =
         (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }
      
    public String getValidationMsg(DmDocumentManagementRequestDTO req, DmType dmType,
                                   boolean userAcceptedWarnings) throws Exception {
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
         ResultAndMessage resultPair;
         List<ValidationResponse> fails = new ArrayList<>();
         ValidationType validation = ValidationType.Off;

         String validMessage = new String();

         String layoutString = uiLayoutService.getUILayoutString(userInfo.getLoginId(), "dmParentDocument", req.getDmTypeCode(), 1, userInfo.getBusinessUnit());

         if(!validationService.validateFieldBasedOnValueAndAdminDrawer("owner", req.getOwner(), layoutString)) {
             fails.add(new ValidationResponse("owner", ValidationType.Validation.getText(), null));
         }

         if(!validationService.validateFieldBasedOnValueAndAdminDrawer("docAuthor", req.getDocAuthor(), layoutString)) {
             fails.add(new ValidationResponse("docAuthor", ValidationType.Validation.getText(), null));
         }

         validation = ValidationType.fromString(dmType.getProjectValidate());
         resultPair = validationService.validateProject(req.getProject(), req.getBusinessUnit(), validation, "F", null);
         if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
             fails.add(new ValidationResponse("project", validation.getText(), null));
         }

        validation = ValidationType.fromString(dmType.getDmTypeExt().getProgramValidate());
        resultPair = validationService.validateProgram(req.getProgramCode(), req.getBusinessUnit(), validation, "F", null,null,null);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("programCode", validation.getText(), null));
        }

         validation = ValidationType.fromString(dmType.getContractValidate());
        resultPair = validationService.validateContract(req.getContract(), req.getBusinessUnit(), businessUnits,
                validation);
         if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
             fails.add(new ValidationResponse("contract", validation.getText(), null));
         }

         validation = ValidationType.fromString(dmType.getPriorityValidate());
         resultPair = validationService.validatePriorityRating(req.getPriorityRating(), businessUnits, validation);
         if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
             fails.add(new ValidationResponse("priorityRating", validation.getText(), null));
         }

         String type = "T".equals(dmType.getUseDmTypeToCatRel()) ? dmType.getDmTypeCode() : null;
         validation = ValidationType.fromString(dmType.getCategoryValidate());
         resultPair = validationService.validateDmCategoryCode(req.getDmCategory(), businessUnits, validation, type);
         if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
             fails.add(new ValidationResponse("dmCategory", validation.getText(), null));
         }

         validation = ValidationType.fromString(dmType.getFactoryValidate());
        resultPair = validationService.validateFactory(req.getFactoryCode(), req.getBusinessUnit(), validation,
                EnumTypes.MODULE_NAME.DM);
         if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
             fails.add(new ValidationResponse("factoryCode", validation.getText(), null));
         }

         if(!fails.isEmpty()) {
             validMessage = new ObjectMapper().writeValueAsString(fails);
             return validMessage;
         }
        if(req.getDmDocumentToKeywordList() != null){
            for(DmDocumentToKeyword key : req.getDmDocumentToKeywordList()){
                GKeyword wordTable = keywordDAO.getGKeyword(businessUnits, key.getKeyword());
                if(wordTable == null){
                    validMessage = "ENTER_VALID_KEYWORD";
                }
                int count = 0;
                for(DmDocumentToKeyword key2 : req.getDmDocumentToKeywordList()){
                    if(key2.getKeyword().equals(key.getKeyword())){
                        count++;
                    }
                }
                if(count>1){
                    validMessage = "DUPLICATE_KEYWORD";
                }
            }
        }

        return validMessage;
    }
	
    public DmNotificationsResponseDTO saveOrUpdateDmNotifications(
            DmNotificationsRequestDTO req) throws Exception, Throwable {
        DmNotificationsResponseDTO response = new DmNotificationsResponseDTO();
//        String success = "";
        DmNotifications dmNotifications =null;
       
        for(DmNotifications dmNotification:req.getDmNotificationsList()){
            dmNotifications = dmNotificationsDAO.getExistingDmNotifications(req.getDmsn(), dmNotification.getApprovalGroup(),
                    businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit()), dmNotification.getSupplier(), dmNotification.getSiteCode(), dmNotification.getCustomer(), dmNotification.getDocRev()) ;
            if (dmNotifications != null && dmNotification.getDmNotificationsPk() == 0) {
                response.setMessage("DUPLICATE_APPROVAL_GROUP");
                return response;
            } else {
                if(req.isIsDelete() && dmNotifications != null){
                    dmNotificationsDAO.deleteDmNotificationsWithSupplierCustomer(dmNotifications.getDmsn(),
                            dmNotifications.getApprovalGroup(), dmNotifications.getBusinessUnit(), dmNotifications.getSupplier(), dmNotifications.getCustomer(), dmNotifications.getDocRev());
                        return response;
//                    dmNotificationsDAO.deleteDmNotifications(dmNotifications.getDmsn(),
//                            dmNotifications.getApprovalGroup(), dmNotifications.getBusinessUnit());
                } else 
                    //validate approval group
                    if(!isNull(dmNotification.getApprovalGroup())){
                        String bu = userInfo.getBusinessUnit();
                        if ((dmNotification.getApprovalGroup().equals(
                                dmNotification.getApprovalGroup().toLowerCase()))) {
                            AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(dmNotification.getApprovalGroup(), bu);
                            AcIds acIds = businessUnitDAO.getAcIds(dmNotification.getApprovalGroup());
                            if( isNull(acIdsBum) || !acIds.getRStatus().equals("A") ) {
                                response.setMessage("INVALID_LOGINID");
                                return response;
                            }
                        } else if ((dmNotification.getApprovalGroup().equals(
                                dmNotification.getApprovalGroup().toUpperCase()))) {
                            List<String> buList = businessUnitService.getBusinessUnitList(bu);
                            GApprGroups gApprGroupsRecord = gApprovalGroupsDAO.getGApprovalGroups(buList,
                                    dmNotification.getApprovalGroup());
                            if( isNull(gApprGroupsRecord) || !gApprGroupsRecord.getRStatus().equals("A") ){
                                response.setMessage("INVALID_APPR_GROUP");
                                return response;
                            }
                        } else {
                            response.setMessage("INVALID_MIXED");
                            return response;
                        }
                    }
                
                    // check matching pk to element
                    if(dmNotification.getDmNotificationsPk() != 0) {
                        DmNotifications dmNotificationVal = dmNotificationsDAO.getDmNotifications(dmNotification.getBusinessUnit(), dmNotification.getDmNotificationsPk());
                        if(dmNotificationVal != null) {
                            if (dmNotification.getApprovalGroup().equals(dmNotificationVal.getApprovalGroup()) || dmNotifications != null) {
                                response.setMessage("DUPLICATE_APPROVAL_GROUP");
                                return response;
                            }
                        }
                    }

                    //check if history
                    List<DmNotificationsHist> histList = dmNotificationsDAO.getDmNotificationHistList(businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit()),
                        dmNotification.getApprovalGroup(), req.getDmsn(), dmNotification.getDocRev());
                    if(histList.size() > 0) {
                        dmNotification.setRevision(histList.get(0).getRevision() + 1);
                    }
                    dmNotification.setDmsn(req.getDmsn());
                    dmNotificationsDAO.saveOrUpdateDmNotifications(dmNotification);
                    response.setDmNotifications(dmNotificationsDAO.getDmNotifications(req.getDmsn(), dmNotification.getApprovalGroup(),
                                    businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit()), dmNotification.getDocRev()));
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }
        
        return response;
    }
         
    public DmDocumentHistoryResponseDTO getDmDocumentReleasedList(DmDocumentManagementRequestDTO req) {
        
        DmDocumentHistoryResponseDTO response = new DmDocumentHistoryResponseDTO();
        List<DmDocumentHist> dmDocuHistList = new ArrayList<>();      
        dmDocuHistList = dmDocumentDAO.getDmDocumentReleasedList(req.getBusinessUnit(), req.getDmsn(),false);
       
        response.setDmDocumentHist(dmDocuHistList);
        return response;
    }
      
    public DmNotificationsListResponseDTO getDmNotifications(DmNotificationsRequestDTO req) {
        
          DmNotificationsListResponseDTO response = new DmNotificationsListResponseDTO();        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<DmNotifications> notificationsList = dmNotificationsDAO.getDmNotifications(businessUnitList,
                req.getDmsn());
       
        response.setDmNotificationsList(notificationsList);
        return response;
    }
	
	 // Approvals      
      
       
       public DmApprResponseListDTO getDmAppr(DmApprRequestDTO req) {
          DmApprResponseListDTO response = new DmApprResponseListDTO();        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<DmAppr> apprList = dmApprDAO.getDmAppr(businessUnitList, req.getDmsn());
       
        response.setDmApprList(apprList);
        return response;
        
       }
    
      
    public DmDocumentNextStatusResponseDTO saveOrUpdateDmAppr(DmApprRequestDTO req) throws Exception, Throwable {
        DmDocumentNextStatusResponseDTO response = new DmDocumentNextStatusResponseDTO();
        Date currentDateTime = dateUtils.getCurrentUTCDate();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<DmAppr> dmApprList = dmApprDAO.getDmAppr(Arrays.asList(req.getBusinessUnit()), req.getDmsn());
        boolean isUpdate = false;
        String validation = updateApprovalValidate(req);
        if(!isNullorEmpty(validation)){
            response.setMessage(validation);
            return response;
        }

        DmDocument dmRecord = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        DmType dmType = dmDocumentDAO.getDmType(dmRecord.getDmTypeCode(), businessUnits);
        DmAppr dmAppr = new DmAppr(req.getDmApprPk(), req.getDmsn(), req.getPresp(), req.getDocRev(),
                req.getAsmntOrder(), req.getApprovedBy(), null, req.getApprovalStatus(), req.getBusinessUnit());

        if (req.getApprovalStatus()!= null){
            dmAppr.setDatetimeAppr(currentDateTime);
            isUpdate = true;
        }

        // Save approval rejection reason and comment if provided
        if(!isNullorEmpty(req.getApprRejectReason())){
            dmAppr.setApprRejectReason(req.getApprRejectReason());
        }
        if(!isNullorEmpty(req.getApprRejectComment())){
            Long commentMtsn = memoService.saveMemo("DM", req.getBusinessUnit(), req.getApprRejectComment(), 0L);
            dmAppr.setApprRejectCommentMtsn(commentMtsn);
        }

        if (isUpdate) {
            DmDocumentNextStatusResponseDTO reassignmentResponse = assignToNextApproval(dmApprList, req, dmRecord, dmAppr, dmType);
            if(!isNullorEmpty(reassignmentResponse.getMessage())){
                response.setLoginIdList(reassignmentResponse.getLoginIdList());
                response.setMessage(reassignmentResponse.getMessage());
                return response;
            }
        }

        switch (req.getApprovalStatus()){
            case "N/A":
            case "ACC":

                //updateRelation approval
                dmApprDAO.saveOrUpdate(dmAppr);
                DmDocument dmDocument = new DmDocument();
                dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
                //check and update child documents
                if(dmDocument.getParentDocument().equals("T")){
                    List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                            dmDocument.getBusinessUnit());
                    for(DmChildDocsResponseDTO child : childDocs) {
                        if(child.getOwnedByParent().equals("T")){
                            List<DmAppr> childApprList = dmApprDAO.getDmAppr(child.getChildDmsn(), req.getPresp(),
                                    child.getChildDocRev(), businessUnits);
                            if(childApprList != null && !childApprList.isEmpty()) {
                                // Find records with empty/null approval status and update them
                                for(DmAppr childAppr : childApprList) {
                                    if(isNullorEmpty(childAppr.getApprovalStatus())) {
                                        childAppr.setApprovedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                                        childAppr.setApprovalStatus(req.getApprovalStatus());
                                        if(req.getApprovalStatus()!= null){
                                            childAppr.setDatetimeAppr(currentDateTime);
                                        }
                                        dmApprDAO.saveOrUpdate(childAppr);
                                    }
                                }
                            }
                        }
                    }
                }

                break;
            case "REJ":

                //updateRelation approval
                dmApprDAO.saveOrUpdate(dmAppr);

                DmAppr dmApprRejNew = new DmAppr(req.getDmsn(), req.getPresp(), req.getDocRev(), req.getAsmntOrder(),
                        req.getBusinessUnit());
                dmApprDAO.saveOrUpdate(dmApprRejNew);
                break;
            default:
                //new record
                DmAppr dmApprNew = new DmAppr(req.getDmsn(), req.getPresp(), req.getDocRev(), req.getAsmntOrder(),
                        req.getBusinessUnit());
                dmApprDAO.saveOrUpdate(dmApprNew);
                break;
        }

        //check process to next state
        int count = dmDocumentDAO.processToWR(req.getDmsn(), req.getBusinessUnit(), true, req.getDocRev());
        int count1 = dmDocumentDAO.processToWR(req.getDmsn(), req.getBusinessUnit(), false, req.getDocRev());
        if(count==count1){
            //use process method
//            DmDocumentRequestDTO processRequest = new DmDocumentRequestDTO(dmDocument.getBusinessUnit(), dmDocument
//            .getDmsn(), dmDocument.getDmStatus());
//            DmDocumentNextStatusResponseDTO processResponse = documentProcessToNextStatus(processRequest);
//            if(!isNullorEmpty(processResponse.getMessage())){
//                dmDocument = processResponse.getDmDocument();
//            } else {
//                response.setMessage(processResponse.getMessage());
//            }

            //moved to client side check because of scope issues
            response.setMessage("PROCESS_TO_NEXT_STATE");
        }

        dmApprList = dmApprDAO.getDmAppr(Arrays.asList(req.getBusinessUnit()), req.getDmsn());
        dmDocumentDAO.saveDmDocument(dmRecord);
        response.setDmApprGroup(dmApprList);
        response.setDmDocument(dmRecord);

        return response;
    }

    private DmDocumentNextStatusResponseDTO assignToNextApproval(List<DmAppr> dmApprList, DmApprRequestDTO request,
                                                                 DmDocument dmRecord, DmAppr appr, DmType dmType) throws Throwable {
        DmDocumentNextStatusResponseDTO response = new DmDocumentNextStatusResponseDTO();
        for(DmAppr approvalRow : dmApprList){
            if(approvalRow.getDatetimeAppr() == null && approvalRow.getDocRev().equals(dmRecord.getDocRev()) && (appr.getDmApprPk() != approvalRow.getDmApprPk() || "REJ".equals(request.getApprovalStatus()))){
                ApprovalGroupResponseDTO apprGrpResponse = approvalGroupService.checkApprForceLoginId(new ApprovalGroupRequestDTO(approvalRow.getPresp(),"DM", dmRecord.getBusinessUnit()), true);
                //added in for incorrect setup
                if(!isNullorEmpty(apprGrpResponse.getMessage())){
                    response.setMessage(apprGrpResponse.getMessage());
                    return response;
                }
                if(apprGrpResponse.getLoginIdList() == null && isNullorEmpty(request.getReassignTo())){
                    reassignDm(dmRecord, dmType, approvalRow.getPresp());
                    break;
                } else if (apprGrpResponse.getLoginIdList() != null && !isNullorEmpty(request.getReassignTo())){
                    reassignDm(dmRecord, dmType, request.getReassignTo());
                    break;
                } else {
                    response.setMessage("ASSIGN_LOGIN");
                    response.setLoginIdList(apprGrpResponse.getLoginIdList());
                    return response;
                }
            }
        }
        return response;
    }

    public void reassignDm(DmDocument dmRecord, DmType dmType, String assignedTo) throws SQLException, Exception {
        dmRecord.setWhoResp(assignedTo);
        if (dmType.getDmTypeExt() != null && "T".equals(dmType.getDmTypeExt().getUseEmailForDm())) {
            notificationTemplateService.writeEmailRecordForDm(dmRecord, dmType.getDmTypeExt().getNotiTempltReassigned(),
                "", false, assignedTo, "", true, null);
        }
    }

    private String updateApprovalValidate(DmApprRequestDTO req){
        String response = "";
        DmDocument dmRecord = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<DmAppr> dmApprList = dmApprDAO.getDmAppr( businessUnits,req.getDmsn());
        
        if(isNullorEmpty(req.getPresp())){
            response = "SELECT_LOGINID_OR_APPROVAL_GRP";
            return response;
        }
        for(DmAppr dmApproval : dmApprList){
            String approvedBy = dmApproval.getPresp();
            if(req.getDmApprPk() == 0 && approvedBy.equals(req.getPresp()) && dmApproval.getDocRev().equals(dmRecord.getDocRev())){
                response = "DUPLICATE_LOGINID_APPROVAL_GRP" ;
                return response;
            }
        }
        
        if(!req.isByPassPntControl()){
            List<DmChildDocs> childList = dmDocumentDAO.checkIfChildDoc(req.getDmsn(), businessUnits);
            if(childList != null && childList.size() > 0){
                response = "APPROVALS_CONTROLLED_AT_PARENT_LEVEL_WARN" ;
                return response;
            }
            
        }     
        
        return response;
    }

    public boolean isParallelEmailAllowed(DmType dmTypeObj) {
        return "T".equals(dmTypeObj.getActivateParallelEmails()) && dmTypeObj.getDmTypeExt() != null && "T".equals(dmTypeObj.getDmTypeExt().getUseEmailForDm());
    }

    public DmLoadProcessedChildDocumentsResponseDTO documentLoadProcessedChildDocuments(DmLoadProcessedChildDocumentsRequestDTO req) {
        DmLoadProcessedChildDocumentsResponseDTO response = new DmLoadProcessedChildDocumentsResponseDTO();
        List<DmDocument> childDocs = dmDocumentDAO.documentLoadProcessedChildDocuments(req.getChildDocSns(), req.getBusinessUnit());
        response.setChildDocs(childDocs);
        return response;
    }
     public DmDocumentNextStatusResponseDTO documentProcessToNextStatus(DmDocumentRequestDTO req) throws Throwable {
        DmDocumentNextStatusResponseDTO response = new DmDocumentNextStatusResponseDTO();
        Set<String> notifiedLogins = new HashSet<>();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
         
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnits);
        if (dmType.getDmTypeExt() == null) {
            DmTypeExt dmTypeExt = new DmTypeExt();
            dmType.setDmTypeExt(dmTypeExt);
        }
            
        String generalValidate = genValidation(req, dmDocument);
        if(!isNullorEmpty(generalValidate)){
            response.setMessage(generalValidate);
            response.setDmSnListToAcknowledge(getDmSnListToAcknowledge(req));
            return response;
        }  
        
        switch (req.getDmStatus()){
            case "WE":  
                //validate WE process
                String validateWe = dmWeValidation(req, dmDocument, dmType);
                if(!isNullorEmpty(validateWe) &&
                        !("NO_SECONDARY_DOCUMENT_ASSOICATED_WARN".equals(validateWe) && req.getReqLevel() > 0)) {
                    response.setMessage(validateWe);
                    return response;
                }
                
                dmDocument.setDmStatus("WA");
                dmDocument.setRevision(dmDocument.getRevision() + 1);  
                dmDocument.setNextEscDate(setDmEscDate("WA",dmDocument.getDmTypeCode(),req.getBusinessUnit()));
                
                if ( "T".equals(dmType.getAutoReleaseDoc()) ) {
                    dmDocument.setDmStatus("REL");
                    dmDocument.setDateReleased(dateUtils.getCurrentUTCDate());
                    DmAppr tempAppr = new DmAppr(0, dmDocument.getDmsn(), userInfo.getLoginId(), dmDocument.getDocRev(),
                            1L, userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), "ACC",
                            dmDocument.getBusinessUnit());
                    dmApprDAO.saveOrUpdate(tempAppr); 
                    dmDocument.setWhoResp(userInfo.getLoginId());
                    if(shouldUpdateDocumentReviewDate(dmType, dmDocument)) {
                        Date revDate = calculateDocumentReviewDate(dmType, dateUtils.getCurrentUTCDate());
                        dmDocument.setDocReviewDate(revDate);
                    }
                    dmDocument.setNextEscDate(setDmEscDate("REL",dmDocument.getDmTypeCode(),req.getBusinessUnit(), dmDocument.getDocReviewDate()));
                    //updates current and saves current into hist
                    dmDocumentDAO.saveDmDocument(dmDocument);
                    logger.info("Release Save DM Document Start");
                    dmDocumentDAO.saveDmReleasedRecord(dmDocument);
                    logger.info("Release Save DM Document Completed");

                    //AutoLink
                    linkDmDocument(dmDocument);
                } else {
                    //updateRelation approvals
                    List<DmAppr> approvalList = getDmWaApprovalList(dmDocument.getDmTypeCode(), dmDocument.getDmsn(),
                            dmDocument.getDocRev(), req.getBusinessUnit(), dmDocument.getDeptNumber());

                    if(approvalList.get(0).getPresp().equals(approvalList.get(0).getPresp().toUpperCase())) {
                        ApprGroupsRequestDTO apprReq = new ApprGroupsRequestDTO();
                        apprReq.setBusinessUnit(req.getBusinessUnit());
                        apprReq.setApprovalGroup(approvalList.get(0).getPresp());
                        apprReq.setForceLoginidUse("T");
                        ApprGroupsListResponseDTO apprGroups = approvalGroupService.getApprovalGroupsList(apprReq);
                        if (apprGroups.getGroupList().size() > 0) {
                            ApprovalGroupResponseDTO apprGrpResponse = approvalGroupService.checkApprForceLoginId(new ApprovalGroupRequestDTO(apprGroups.getGroupList().get(0).getApprovalGroup(),"DM", req.getBusinessUnit()), true);
                            if (isNull(apprGrpResponse.getLoginIdList()) && isNullorEmpty(req.getAssignTo())) {
                                dmDocument.setWhoResp(approvalList.get(0).getPresp());
                            } else if (!isNull(apprGrpResponse.getLoginIdList()) && !isNullorEmpty(req.getAssignTo())) {
                                dmDocument.setWhoResp(req.getAssignTo());
                            } else {
                                response.setMessage("ASSIGN_LOGIN");
                                response.setLoginIdList(apprGrpResponse.getLoginIdList());
                                return response;
                            }
                        } else {
                            dmDocument.setWhoResp(approvalList.get(0).getPresp());
                        }
                    }
                    boolean sendEmailAllowed = false;
                    Long numberOfAvailableRows = -1L * (long) approvalList.size();
                    for(DmAppr tempGrp : approvalList){
                        List<DmAppr> existApprList = dmApprDAO.getDmAppr(tempGrp.getDmsn(), tempGrp.getPresp(),
                                tempGrp.getDocRev(), Arrays.asList(tempGrp.getBusinessUnit()));
                        if(existApprList == null || existApprList.isEmpty()){
                            if(!numberOfAvailableRows.equals(0L)) {
                                tempGrp.setAsmntOrder(numberOfAvailableRows);
                                numberOfAvailableRows = numberOfAvailableRows + 1L;
                            }
                           dmApprDAO.saveOrUpdate(tempGrp);
                           if(isParallelEmailAllowed(dmType) && sendEmailAllowed) { // skipping sending email for first record since code already existed to send email to the first record
                               notificationTemplateService.writeEmailRecordForDm(dmDocument,
                                       dmType.getDmTypeExt().getNotiTempltReassigned(),
                                       "", false, tempGrp.getPresp(), "", true, notifiedLogins);
                           }
                           sendEmailAllowed = true;
                        }

                    }
                    List<DmAppr> approvalResponse = dmApprDAO.getDmAppr(dmDocument.getDmsn(), Arrays.asList(dmDocument.getBusinessUnit()));
                    if(!approvalList.get(0).getPresp().equals(approvalList.get(0).getPresp().toUpperCase())) {//Not approval group
                        dmDocument.setWhoResp(approvalResponse.get(0).getPresp());
                    }
                    //updates current and saves current into hist
                    dmDocumentDAO.saveDmDocument(dmDocument);

                    //Email
                    notificationTemplateService.writeEmailRecordForDm(dmDocument,
                            ((dmType != null && dmType.getDmTypeExt() != null)  ? dmType.getDmTypeExt().getNotiTempltReassigned():null),
                            "", false, approvalResponse.get(0).getPresp(), "", false, notifiedLogins);
                    response.setDmApprGroup(approvalResponse);
                }
                
                getNcRecordForDm(dmDocument);
                getCmRecordForDm(dmDocument);
                getProjectDescForDm(dmDocument);
                response.setDmDocument(dmDocument);
                break;
            case "WA":
                //validate WA process
                String validateWa = dmWaValidation(req, dmDocument);
                if(!isNullorEmpty(validateWa)){
                    response.setMessage(validateWa);
                    return response;
                }
                
                dmDocument.setDmStatus("WR");
                dmDocument.setRevision(dmDocument.getRevision() + 1);  
                dmDocument.setNextEscDate(setDmEscDate("WR",dmDocument.getDmTypeCode(),req.getBusinessUnit()));
                dmDocument.setRevSupersedesPreRev(dmType.getForcePriorRevSuperseded());
                //check department approval relation
                
                List<DmNotifications> notificationList = getDmWrNotificationList(dmDocument.getDmTypeCode(),
                        dmDocument.getDmsn(), dmDocument.getDocRev(), req.getBusinessUnit(),
                        dmDocument.getDeptNumber(), req.getSuppliers(), req.getCustomers());
                for(DmNotifications note : notificationList) {
                    DmNotifications exst = dmNotificationsDAO.getExistingDmNotifications(note.getDmsn(),
                            note.getApprovalGroup(), businessUnits, note.getSupplier(), note.getSiteCode(), note.getCustomer(), note.getDocRev());
                    if(isNull(exst)) {
                        dmNotificationsDAO.saveOrUpdateDmNotifications(note);
                     }
                }
                
              //  response.setDmNotifications(dmNotificationsDAO.getDmNotifications(businessUnits, req.getDmsn()));

                response.setDmNotifications(dmDocumentDAO.getDmNotificationsList(null, req.getBusinessUnit(), req.getDmsn()));

                //updates current and saves current into hist
                dmDocumentDAO.saveDmDocument(dmDocument);
                getNcRecordForDm(dmDocument);
                getCmRecordForDm(dmDocument);
                getProjectDescForDm(dmDocument);
                response.setDmDocument(dmDocument);
                break;
            case "WR":
                //validate WR process
                List<DmChildDocsResponseDTO> validateWr = dmWrValidation(req, dmDocument);
                if(validateWr != null && validateWr.size() > 0){
                    response.setMessage("CHILD_DOCS_NOT_READY_FOR_RELEASE");
                    response.setChildDocsFailures(validateWr);
                    return response;
                }

                //Validate Document Review Date
                if ("T".equals(dmType.getReqReviewScheduled()) && !isNullorEmpty(
                        dmType.getFrequencyType()) && dmType.getFrequencyNumber() != null && dmDocument.getDocReviewDate() != null && (dmType.getAlwEditPeriodicReview() != null && "P".equals(
                        dmType.getAlwEditPeriodicReview()))) {
                    response.setMessage("DATE_PERIODIC_DOCUMENT_REVIEW_ERROR");
                    return response;
                } else if (isNullorEmpty(req.getUseSystemCalculatedDate()) && "T".equals(
                        dmType.getReqReviewScheduled()) && !isNullorEmpty(
                        dmType.getFrequencyType()) && dmType.getFrequencyNumber() != null && dmDocument.getDocReviewDate() != null && (dmType.getAlwEditPeriodicReview() != null && "M".equals(
                        dmType.getAlwEditPeriodicReview()))) {
                    response.setMessage("DATE_PERIODIC_DOCUMENT_REVIEW_WARN");
                    return response;
                } else if("T".equals(dmType.getDmTypeExt().getRequireCompleteCm()) && !isAssociatedCmCompletedWhileProcessingToREL(dmDocument)) {
                    response.setMessage("THE_DM_DOCUMENT_CANNOT_BE_RELEASED_AT_THIS_TIME_AS_ASSOCIATED_CONFIGURATION_MANAGEMENT_IS_NOT_COMPLETE");
                    return response;
                } else if(!isLinkedNcClosedWhileProcessingToREL(dmDocument)){
                    response.setMessage("CANNOT_RELEASE_THE_DOCUMENT_UNTILL_THE_LINKED_NC_IS_CLOSED");
                    return response;
                } else if ("F".equals(req.getUseSystemCalculatedDate()) && "T".equals(
                        dmType.getReqReviewScheduled()) && !isNullorEmpty(
                        dmType.getFrequencyType()) && dmType.getFrequencyNumber() != null && dmDocument.getDocReviewDate() != null && (dmType.getAlwEditPeriodicReview() != null && "M".equals(
                        dmType.getAlwEditPeriodicReview()))) {
                    //Use the user entered date (leave the date as is)
                } else if (shouldUpdateDocumentReviewDate(dmType, dmDocument)) {
                    //Use the system calculated date
                    Date revDate = calculateDocumentReviewDate(dmType, dateUtils.getCurrentUTCDate());
                    dmDocument.setDocReviewDate(revDate);
                }
                String taskPlanValidation = validateTaskPlanCompleted(dmDocument, "WR");
                if(!isNullorEmpty(taskPlanValidation)){
                    response.setMessage(taskPlanValidation);
                    return response;
                }
                
                dmDocument.setDmStatus("REL");
                dmDocument.setRevision(dmDocument.getRevision() + 1);  
                dmDocument.setNextEscDate(setDmEscDate("REL",dmDocument.getDmTypeCode(),req.getBusinessUnit(), dmDocument.getDocReviewDate()));
                if(dmType.getAssignAuthOwner().equals("O")){
                    dmDocument.setWhoResp(dmDocument.getOwner());
                } else {
                    dmDocument.setWhoResp(dmDocument.getDocAuthor());
                }
                
                dmDocument.setDateReleased(dateUtils.getCurrentUTCDate());
                
                //updates current and saves current into hist
                dmDocumentDAO.saveDmDocument(dmDocument);
                logger.info("Release Save DM Document Start");
                dmDocumentDAO.saveDmReleasedRecord(dmDocument);
                logger.info("Release Save DM Document Completed");
                
                //AutoLink
                linkDmDocument(dmDocument);
                
                getNcRecordForDm(dmDocument);
                getCmRecordForDm(dmDocument);
                getProjectDescForDm(dmDocument);
                response.setDmDocument(dmDocument);

                List<DmNotifications> dmNotoficationsList = dmDocumentDAO.getDmNotificationsList(dmDocument.getDocRev(),
                        dmDocument.getBusinessUnit(), dmDocument.getDmsn());
                List<DmNotifications> updatedDmNotificationList = getDmRelNotificationList(dmNotoficationsList);
                for(DmNotifications note : updatedDmNotificationList) {
                    DmNotifications exst = dmNotificationsDAO.getExistingDmNotifications(note.getDmsn(),
                            note.getApprovalGroup(), businessUnits, note.getSupplier(), note.getSiteCode(), note.getCustomer(), note.getDocRev());
                    if(isNull(exst)) {
                        dmNotificationsDAO.saveOrUpdateDmNotifications(note);
                    }
                }
                dmNotoficationsList = dmDocumentDAO.getDmNotificationsList(dmDocument.getDocRev(),
                        dmDocument.getBusinessUnit(), dmDocument.getDmsn());
                for(DmNotifications dmNotification: dmNotoficationsList){
                    notificationTemplateService.writeEmailRecordForDm(dmDocument,
                            dmType.getDmTypeExt().getNotiTempltReassigned(), "", false,
                            dmNotification.getApprovalGroup(), "", false, notifiedLogins);
                }
                //Notify the owner if not notified already
                if(!isNullorEmpty(dmDocument.getOwner()) && !notifiedLogins.contains(dmDocument.getOwner())) {
                    notificationTemplateService.writeEmailRecordForDm(dmDocument,
                            dmType.getDmTypeExt().getNotiTempltReassigned(), "", false,
                            dmDocument.getOwner(), "", false, notifiedLogins);
                }
                response.setDmNotifications(dmDocumentDAO.getDmNotificationsList(null, dmDocument.getBusinessUnit(), dmDocument.getDmsn()));
                break;
            case "REL":
                //updateRelation function
                
                //validate Update
                String validateRel = dmValidateRel(req, dmDocument);
                if(!isNullorEmpty(validateRel)){
                    response.setMessage(validateRel);
                    return response;
                }

                //clear out release information
                dmDocument.setRevSupersedesPreRev("F");
                dmDocument.setDocReviewDate(null);
                dmDocument.setVerifiedBy(null);
                dmDocument.setDateVerified(null);
                dmDocument.setDateReleased(null);
                dmDocument.setIsVerified("F");

                //set state back to We
                dmDocument.setDmStatus("WE");
                dmDocument.setRevision(dmDocument.getRevision() + 1);  
                dmDocument.setWhoModified(userInfo.getLoginId());
                dmDocument.setDateModified(dateUtils.getCurrentUTCDate());
                dmDocument.setNextEscDate(setDmEscDate("WE",dmDocument.getDmTypeCode(),req.getBusinessUnit()));
                
                List<DmDocumentHist> histList = dmDocumentDAO.getDmDocumentHistList(dmDocument.getBusinessUnit(),
                        dmDocument.getDmsn());
                String orgRev = histList.size() > 0 ? histList.get(0).getDocRev() : null;
                
                dmDocument.setDocRev(incrementDocRevUpdate(dmDocument.getDocRev(), orgRev));

                //each doc_revision will have different change management record
                dmDocument.setCmRecordPk(null);

                //save and add to hist
                dmDocumentDAO.saveDmDocument(dmDocument);
                
                getNcRecordForDm(dmDocument);
                getCmRecordForDm(dmDocument);
                getProjectDescForDm(dmDocument);
                response.setDmDocument(dmDocument);
                break;
            default:
                break;
        }
        
        //modify aging service
        agingService.saveAgingInfo("DM", dmDocument.getDmsn(), req.getDmStatus(), dmDocument.getDmStatus(),
                dmDocument.getWhoResp(), dmDocument.getDeptNumber(), dmDocument.getDocRev(), null, userInfo.getLoginId(),
                dmDocument.getBusinessUnit());

        notificationTemplateService.sendDmSubscriptionEmailsWhileProcessing(dmDocument, "", notifiedLogins);
        
        //by Pass process children
        boolean byPassProcessChild = false;
        if(!isNullorEmpty(req.getByPassUpdateChild()) && req.getByPassUpdateChild().equals("T")){
            byPassProcessChild = true;
        }
        
        //process all child documents with same status if type parameter is set 
        if (dmDocument.getParentDocument().equals("T") && dmType.getEnableLinkedPc().equals(
                "T") && !byPassProcessChild) {
            List<DmChildDocsResponseDTO> failedProcessList = new ArrayList<>();
            List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                    dmDocument.getBusinessUnit());
            for(DmChildDocsResponseDTO child : childDocs) {
                if(child.getOwnedByParent().equals("T") && child.getChildDmStatus().equals(req.getDmStatus())) {
                        DmDocumentRequestDTO tempRequest = new DmDocumentRequestDTO(child.getBusinessUnit(),
                                child.getChildDmsn(), child.getChildDmStatus());
                        tempRequest.setChildCheckConfirmed(true);
                        if (req.isChildWarningAcknowledged()) {
                            tempRequest.setChildWarningAcknowledged(true);
                            tempRequest.setByPassSecondary(true);
                            tempRequest.setUseSystemCalculatedDate("T");
                        } else {
                            tempRequest.setUseSystemCalculatedDate("F");
                        }
                        tempRequest.setReqLevel(req.getReqLevel() + 1);
                        DmDocumentNextStatusResponseDTO tempResponse = documentProcessToNextStatus(tempRequest);
                        if(!isNullorEmpty(tempResponse.getMessage())){
                            child.setChildErrMsg(tempResponse.getMessage());
                            failedProcessList.add(child);
                        } else if(tempResponse.getChildDocsFailures() != null && !tempResponse.getChildDocsFailures().isEmpty()) {
                            failedProcessList.addAll(tempResponse.getChildDocsFailures());
                        }

                }
            }
            response.setChildDocsFailures(failedProcessList);
        }
        if (req.getReqLevel() == 0) {
            List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                    dmDocument.getBusinessUnit());
            response.setChildDocs(childDocs);
        }

        return response;

    }

    private boolean shouldUpdateDocumentReviewDate(DmType dmType, DmDocument dmDocument) {
        boolean reviewScheduleConfigured = "T".equals(dmType.getReqReviewScheduled())
                && !isNullorEmpty(dmType.getFrequencyType())
                && !isNull(dmType.getFrequencyNumber());

        if (!reviewScheduleConfigured) {
            return false;
        }

        return !"N".equals(dmType.getAlwEditPeriodicReview())
                || ("N".equals(dmType.getAlwEditPeriodicReview()) && isNull(dmDocument.getDocReviewDate()));
    }

    private Date calculateDocumentReviewDate(DmType dmType, Date baseDate) {
        Date revDate = null;
        Short sres = dmType.getFrequencyNumber();
        int cnt = sres != null ? sres : 0;
        Date tnow = DateUtils.truncate(baseDate);
        
        switch (dmType.getFrequencyType()) {
            case "D":
                revDate = dateUtils.addDay(tnow, cnt);
                break;
            case "W":
                revDate = dateUtils.addDay(tnow, cnt * 7);
                break;
            case "M":
                revDate = DateUtils.addOrSubtractMonths(tnow, cnt);
                break;
            case "Y":
                revDate = DateUtils.addOrSubtractMonths(tnow, cnt * 12);
                break;
            default:
                revDate = tnow;
                break;
        }

        if (revDate.before(baseDate)) {
            revDate = baseDate;
        }
        
        return revDate;
    }

    private boolean isLinkedNcClosedWhileProcessingToREL(DmDocument document){
        if(document.getNcsn() != null){
            Nonconform ncRecord = nonconformanceDAO.getNonconformance(document.getNcsn(), document.getBusinessUnit());
            if(!isNull(ncRecord)){
                return "CLS".equals(ncRecord.getNcStatus());
            }
        }
        return true; // if there is no linked NC
    }

    private boolean isAssociatedCmCompletedWhileProcessingToREL(DmDocument dmDocument) {
        List<DmDocumentHist> histList = dmDocumentDAO.getDmDocumentHistList(dmDocument.getBusinessUnit(),
                dmDocument.getDmsn());
        String orgRev = histList.size() > 0 ? histList.get(0).getDocRev() : null;
        //skipping the validation for original revision
        if(dmDocument.getDocRev() != null && (orgRev == null || !orgRev.equals(dmDocument.getDocRev()))) {
            if(dmDocument.getCmRecordPk() != null) {
                CmRecord cmRecord = changeManagementDAO.getCmRecordByCmRecordPk(dmDocument.getCmRecordPk());
                if("CLS".equals(cmRecord.getCmStatus())) {
                    return true;
                }
            }
            return false;
        }
        return true;
    }
     
    private String dmWeValidation(DmDocumentRequestDTO req, DmDocument dmDocument, DmType dmType) {
        String response = null;
        
        //check if secondary document is required
        if ( "T".equals(dmType.getActivateSecdDocManagement()) && dmDocument.getDmrsnSecondary() == 0 && !req.isByPassSecondary()) {
            switch (dmType.getAlwProcessPrimaryOnly()) {
                case "P" :
                    response = "NO_SECONDARY_DOCUMENT_ASSOICATED_PRVT";
                    break;
                case "M" :
                    response = "NO_SECONDARY_DOCUMENT_ASSOICATED_WARN";
                    break;
                default:
                    break;
            }
            //failed to have secondary document send warn or prevent message back
            if(!isNullorEmpty(response)){
                return response;
            }
        }

        response = validateTaskPlanCompleted(dmDocument, "WE");
        
        return response;
    }

        //check for one or more child documents that require processing
    public String genValidation(DmDocumentRequestDTO req, DmDocument dmDocument){
        String response = null;
        
        //check for one or more child documents that require processing
        if (dmDocument.getParentDocument().equals("T") && !req.isChildCheckConfirmed() && (req.getByPassUpdateChild() == null || !"T".equals(
                req.getByPassUpdateChild()))) {
            List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                    dmDocument.getBusinessUnit());
            //only warn when child docs exist
            int cnt = 0;
            for (DmChildDocsResponseDTO child : childDocs) {
                if ("T".equals(child.getOwnedByParent()) && Objects.equals(child.getChildDmStatus(), dmDocument.getDmStatus())) {
                    cnt++;
                }
            }
            if (cnt > 0) {
                response = "ONE_OR_MORE_CHILD_DOC_REQ_PROCESS_WARN";
            }
        }
        
        return response;
     }
     
     public String dmWaValidation(DmDocumentRequestDTO req, DmDocument dmDocument){
        String response = null;
        List<DmAppr> apprList = dmDocumentDAO.getDmApprovalsList(dmDocument.getBusinessUnit(), dmDocument.getDmsn());
        for(DmAppr tempAppr : apprList){
            if(isNullorEmpty(tempAppr.getApprovalStatus()) && dmDocument.getDocRev().equals(tempAppr.getDocRev())){
                response = "ALL_RECORDS_MUST_BE_APPROVED";
                return response;
            }
        }
        
        
        return response; 
     }
     
     public String dmValidateRel(DmDocumentRequestDTO req, DmDocument dmDocument){
        String response = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnits);
        if(dmDocument.getParentDocument().equals("T") && dmType.getEnableLinkedPc().equals("T") && isNullorEmpty(req.getByPassUpdateChild())){
            List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                    dmDocument.getBusinessUnit());
            for(DmChildDocsResponseDTO child : childDocs){
                if(child.getOwnedByParent().equals("T")){
                    response = "UPDATE_OWNED_CHILD_DOCUMENTS_WARN";
                    return response;
                }
            }
        }
        return response;
     }
     
//     private String incrementDocRev(String docRev){
//        String parts[] = docRev.split("");
//        String leading = "";
//        String trailing = "";
//        boolean trailingTrigger = false;
//        for(String aPart : parts){
//            boolean numeric = aPart.matches("-?\\d+(\\.\\d+)?");
//            if(numeric && !trailingTrigger){
//                leading = leading + aPart;
//            } else {
//                trailingTrigger = true;
//                trailing = trailing + aPart;
//            }
//        }
//        int lead = Integer.parseInt(leading);	
//        lead++;
//        String result = Integer.toString(lead) + trailing;
//        return result;
//     }
     
    private String incrementDocRevUpdate(String docRev, String orgRev){
        String parts[] = docRev.split("");
        String leading = "";
        String trailing = "";
        boolean trailingTrigger = false;
        for(String aPart : parts){
            boolean numeric = aPart.matches("-?\\d+(\\.\\d+)?");
            if(numeric && !trailingTrigger){
                leading = leading + aPart;
            } else {
                trailingTrigger = true;
                trailing = trailing + aPart;
            }
        }
        int lead = Integer.parseInt(leading);	
        lead++;
        String result = null;
        if(isNullorEmpty(orgRev)){
            result = Integer.toString(lead) + "A";
        } else {
            String partsOrig[] = orgRev.split("");
            String leadingOrig = "";
            String trailingOrig = "";
            boolean trailingTriggerOrig = false;
            for(String aPartOrig : partsOrig){
                boolean numeric = aPartOrig.matches("-?\\d+(\\.\\d+)?");
                if(numeric && !trailingTriggerOrig){
                    leadingOrig = leadingOrig + aPartOrig;
                } else {
                    trailingTriggerOrig = true;
                    trailingOrig = trailingOrig + aPartOrig;
                }
            }
            result = Integer.toString(lead) + trailingOrig;
        }
        
        return result;
     }
     
     public List<DmChildDocsResponseDTO> dmWrValidation(DmDocumentRequestDTO req, DmDocument dmDocument) {
         List<DmChildDocsResponseDTO> response = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnits);
        
        if(dmType.getEnableLinkedPc().equals("T")){
            response = dmDocumentDAO.getDmChildDocsForRelList(req.getDmsn(), dmDocument.getBusinessUnit(),
                    Boolean.TRUE);
        } else {
            response = dmDocumentDAO.getDmChildDocsForRelList(req.getDmsn(), dmDocument.getBusinessUnit(),
                    Boolean.FALSE);
        }
         
        return response;
    }
     
    private int nullComparison(Comparable o1, Comparable o2) {
        if (isNull(o1)) {
            if (isNull(o2)) {
                return 0;
            } else {
                return 1;
            }
        } else {
            if (isNull(o2)) {
                return -1;
            } else {
                return o1.compareTo(o2);
            }
        }
    }
     
    public List<DmAppr> getDmWaApprovalList(String typeCode, long dmsn, String docRev, String businessUnit,
                                            String deptNumber) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(businessUnit, dmsn);
        
        Comparator<Pair<DmAppr, Integer>> comparator = new Comparator<Pair<DmAppr, Integer>>() {
            @Override
            public int compare(Pair<DmAppr, Integer> appr1, Pair<DmAppr, Integer> appr2) {
                int comparison = nullComparison(appr1.getLeft().getAsmntOrder(), appr2.getLeft().getAsmntOrder());
                if (comparison == 0) {
                    comparison = nullComparison(appr1.getRight(), appr2.getRight());
                    if (comparison == 0) {
                        comparison = nullComparison(appr1.getLeft().getPresp(), appr2.getLeft().getPresp());
                    }
                }
//                System.out.format("appr1 asmntOrder: %d type: %d presp: %s appr2 asmntOrder: %d type: %d presp: %s
//                comparison: %d\n",
//                        appr1.getLeft().getAsmntOrder(), appr1.getRight(), appr1.getLeft().getPresp(),
//                        appr2.getLeft().getAsmntOrder(), appr2.getRight(), appr2.getLeft().getPresp(), comparison);
                return comparison;
            }
        };
        
        SortedSet<Pair<DmAppr, Integer>> apprs = new TreeSet<>(comparator); 
        
        //get list from type
        List<DmTypeToAprovals> appToType = dmApprDAO.getDmApprToType(businessUnits, typeCode);
        for(DmTypeToAprovals typeTemp : appToType){
            if(typeTemp.getApprovals().equals("T")){
                DmAppr tempAppr = new DmAppr(dmsn, typeTemp.getApprovalGroup(), docRev, typeTemp.getAsmntOrder(),
                        businessUnit);
                apprs.add(new ImmutablePair<DmAppr, Integer>(tempAppr, 1));
            }
        }
        
        //get list from category 
        //List<DmTypeToCatRel> typeToCat = dmDocumentDAO.getDmDocumentCatList(typeCode, businessUnits);
        List<String> catTypes = new ArrayList<>();
        /*for(DmTypeToCatRel typeTemp : typeToCat){
            catTypes.add(typeTemp.getDmCategory());
        }*/
        if (!isNullorEmpty(dmDocument.getDmCategory())) {
            catTypes.add(dmDocument.getDmCategory());
        }
        if(catTypes.size() > 0){
            List<DmCatToAprovals> catToApprovals = dmApprDAO.getDmApprToCat(businessUnits, catTypes);
            for(DmCatToAprovals typeTemp : catToApprovals){
                if(typeTemp.getApprovals().equals("T")){
                    DmAppr tempAppr = new DmAppr(dmsn, typeTemp.getApprovalGroup(), docRev, typeTemp.getAsmntOrder(),
                            businessUnit);
                    apprs.add(new ImmutablePair<DmAppr, Integer>(tempAppr, 2));
                }
            }
        }


        //get list from departmentNumber
        if(!isNullorEmpty(deptNumber)){
            List<GDepartmentToAprovals> typeToDep = dmDocumentDAO.getDmDocumentDepartToAppList(deptNumber,
                    businessUnits);
            for(GDepartmentToAprovals typeTemp : typeToDep){
                if(typeTemp.getApprovals().equals("T")){
                    DmAppr tempAppr = new DmAppr(dmsn, typeTemp.getApprovalGroup(), docRev, typeTemp.getAsmntOrder(),
                            businessUnit);
                    apprs.add(new ImmutablePair<DmAppr, Integer>(tempAppr, 3));
                }
            }
        }
        
        //default to current user if no dmTypeToApprovals
        if(apprs.size() < 1){
            DmAppr tempAppr = new DmAppr( dmsn, userInfo.getLoginId(), docRev, null, businessUnit);
            apprs.add(new ImmutablePair<DmAppr, Integer>(tempAppr, 1));
        }
        List<DmAppr> response = new ArrayList<>();
        for (Pair<DmAppr, Integer> appr : apprs) {
//            System.out.format("asmntOrder: %d type: %d presp: %s\n", appr.getLeft().getAsmntOrder(), appr.getRight
        //            (), appr.getLeft().getPresp());
            response.add(appr.getLeft());
        }
        return response;
    }
    
    public List<DmNotifications> getDmWrNotificationList(String typeCode, long dmsn, String docRev, String businessUnit,
                                                         String deptNumber, DmSupplierDTO[] suppliers, DmCustomersDTO[] customers) {
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        Set<DmNotifications> dmNotificationList = new LinkedHashSet<>(); 
        
        //get list from type
        List<DmTypeToAprovals> appToType = dmApprDAO.getDmApprToType(businessUnits, typeCode);
        for(DmTypeToAprovals typeTemp : appToType){
            if(typeTemp.getNotification().equals("T")){
                DmNotifications dmNotification = new DmNotifications(0, dmsn, typeTemp.getApprovalGroup(), businessUnit,
                        1L, null, null, null, docRev, null, "F");
                dmNotificationList.add(dmNotification);
            }
        }
        
        //get list from category 
        List<DmTypeToCatRel> typeToCat = dmDocumentDAO.getDmDocumentCatList(typeCode, businessUnits);
        List<String> catTypes = new ArrayList<>();
        for(DmTypeToCatRel typeTemp : typeToCat){
            catTypes.add(typeTemp.getDmCategory());
        }
        if(catTypes.size() > 0){
            List<DmCatToAprovals> catToApprovals = dmApprDAO.getDmApprToCat(businessUnits, catTypes);
            for(DmCatToAprovals typeTemp : catToApprovals){
                if(typeTemp.getNotification().equals("T")){
                    DmNotifications dmNotification = new DmNotifications(0, dmsn, typeTemp.getApprovalGroup(),
                            businessUnit, 1L, null, null, null, docRev, null, "F");
                    dmNotificationList.add(dmNotification);
                }
            }
        }
        
        //get list from departmentNumber
        if(!isNullorEmpty(deptNumber)){
            List<GDepartmentToAprovals> typeToDep = dmDocumentDAO.getDmDocumentDepartToAppList(deptNumber,
                    businessUnits);
            for(GDepartmentToAprovals typeTemp : typeToDep){
                if(typeTemp.getNotification().equals("T")){
                    DmNotifications dmNotification = new DmNotifications(0, dmsn, typeTemp.getApprovalGroup(),
                            businessUnit, 1L, null, null, null, docRev, null, "F");
                    dmNotificationList.add(dmNotification);
                }
            }
        }

        //get list from suppliers
        if(suppliers != null && suppliers.length > 0){
            for(int i=0;i<suppliers.length; i++){
                if("T".equals(suppliers[i].getNotification())){
                    DmNotifications dmNotification = new DmNotifications(0, dmsn, null,
                            businessUnit, 1L, null, null, null, docRev, null, "F", suppliers[i].getSupplier(), suppliers[i].getSiteCode(), null);
                    dmNotificationList.add(dmNotification);
                }
            }
        }

        //get list from customers
        if(customers!= null && customers.length > 0){
            for(int i=0;i<customers.length;i++){
                if("T".equals(customers[i].getNotification())){
                    DmNotifications dmNotification = new DmNotifications(0, dmsn, null,
                            businessUnit, 1L, null, null, null, docRev, null, "F", null, null, customers[i].getCustomerNumber());
                    dmNotificationList.add(dmNotification);
                }
            }
        }
        
        List<DmNotifications> response = new ArrayList<>();
        response.addAll(dmNotificationList);
        return response;
    }
    
    public void linkDmDocument(DmDocument dmDocument) throws SQLException, Exception{
        if(!isNullorEmpty(dmDocument.getDocLinkFrom())){

            DmRepository dmRepository = dmDocumentDAO.getDmRepository(dmDocument.getBusinessUnit(),
                    dmDocument.getDmrsn());
            byte [] bytes = dmRepository.getDocument().getBytes(1l, (int)dmRepository.getDocument().length());

            AttachmentUpdateRequestDTO updateAttachReqDTO = new AttachmentUpdateRequestDTO();
            updateAttachReqDTO.setUpdateKind(UpdateKind.Insert);
            updateAttachReqDTO.setFilename(dmRepository.getFilename());
            String storeFileTFflag = "F";
            if(bytes != null && bytes.length > 0) {
                storeFileTFflag = "T";
            }
            updateAttachReqDTO.setStoreFile(storeFileTFflag);
            updateAttachReqDTO.setAttachment(bytes);
            updateAttachReqDTO.setStoreDoc("T");
            updateAttachReqDTO.setProprietary("F");
            updateAttachReqDTO.setDocViewed("F");
            updateAttachReqDTO.setReuseAttachGrp(true);
            updateAttachReqDTO.setrStatus("A");
            updateAttachReqDTO.setBusinessUnit(dmRepository.getBusinessUnit());
            updateAttachReqDTO.setDmsn(dmDocument.getDmsn());
            updateAttachReqDTO.setDmsnBusinessUnit(dmDocument.getBusinessUnit());
            updateAttachReqDTO.setDocRev(dmDocument.getDocRev());
            //updateAttachReqDTO.setAtRev(0);
            //updateAttachReqDTO.setAtSn(0);

            if(("AM").equals(dmDocument.getDocLinkFrom())){
                updateAttachReqDTO.setModuleType("AM"); 
                AmRecord amRecord = auditDAO.getAmRecord(dmDocument.getDocLinkSn(), dmDocument.getBusinessUnit());
                updateAttachReqDTO.setAttachmentGrp(amRecord.getAttachmentGrp());
                AttachmentResponseDTO attachResponse = attachmentsDAO.updateAttachment(updateAttachReqDTO,
                        updateAttachReqDTO.getAttachmentGrp());
                if(amRecord.getAttachmentGrp() == 0){
                    amRecord.setAttachmentGrp(attachResponse.getAttachmentGrp());
                    amRecord.setRevision(amRecord.getRevision() + 1);        
                    amRecord.setWhoModified(userInfo.getLoginId());
                    Date currentDBDate = dateUtils.getCurrentUTCDate();
                    amRecord.setDateModified(currentDBDate);
                    auditDAO.updateAmRecord(amRecord, false);
                }
            }
            if(("RI").equals(dmDocument.getDocLinkFrom())){
                updateAttachReqDTO.setModuleType("RI");
                RiRecord riRecord = receivingDAO.getRiRecord(dmDocument.getBusinessUnit(), dmDocument.getDocLinkSn(),
                        null);
                if(!isDmRecordAlreadyAttached(updateAttachReqDTO, "RI", riRecord.getAttachmentGrp())) {
                    updateAttachReqDTO.setAttachmentGrp(riRecord.getAttachmentGrp());
                    AttachmentResponseDTO attachResponse = attachmentsDAO.updateAttachment(updateAttachReqDTO,
                            updateAttachReqDTO.getAttachmentGrp());
                    if (riRecord.getAttachmentGrp() == 0) {
                        riRecord.setAttachmentGrp(attachResponse.getAttachmentGrp());
                        riRecord.setRevision(riRecord.getRevision() + 1);
                        riRecord.setWhoModified(userInfo.getLoginId());
                        Date currentDBDate = dateUtils.getCurrentUTCDate();
                        riRecord.setDateModified(currentDBDate);
                        receivingDAO.saveRiRecord(riRecord);
                    }
                }
            }        
            if(("PO").equals(dmDocument.getDocLinkFrom())){
                updateAttachReqDTO.setModuleType("RI");
                RiPoLineItem riPoLineItem = purchasingDetailDao.getRiPoLineItemRecord(dmDocument.getBusinessUnit(),
                        dmDocument.getPoLine(), dmDocument.getPoNumber(), dmDocument.getReleaseNum(), 0);
                updateAttachReqDTO.setAttachmentGrp(riPoLineItem.getAttachmentGrp());
                AttachmentResponseDTO attachResponse = attachmentsDAO.updateAttachment(updateAttachReqDTO,
                        updateAttachReqDTO.getAttachmentGrp());
                if(riPoLineItem.getAttachmentGrp() == 0){
                    riPoLineItem.setAttachmentGrp(attachResponse.getAttachmentGrp());
                    purchasingDetailDao.updatePoRecord(riPoLineItem);
                }
            }   
        }
    }

    private boolean isDmRecordAlreadyAttached(AttachmentUpdateRequestDTO dmAttachUpdateReqDTO, String moduleType, long attachmentGrp) throws SQLException {
        if(attachmentGrp != 0) {
            AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO();
            attachmentRequestDTO.setAttachmentGrp(attachmentGrp);
            attachmentRequestDTO.setBusinessUnit(dmAttachUpdateReqDTO.getBusinessUnit());
            attachmentRequestDTO.setModuleType(moduleType);
            attachmentRequestDTO.setrStatus("A");
            attachmentRequestDTO.setDefinitionOnly(true);
            List<AttachmentResponseDTO> responseDTOList = attachmentsDAO.getAttachmentList(attachmentRequestDTO);
            for(AttachmentResponseDTO responseDTO: responseDTOList) {
                if (StringHelper.areEqual(dmAttachUpdateReqDTO.getBusinessUnit(), responseDTO.getBusinessUnit())
                        && responseDTO.getDmsn() != null
                        && responseDTO.getDmsn().equals(dmAttachUpdateReqDTO.getDmsn())
                        && StringHelper.areEqual(dmAttachUpdateReqDTO.getDocRev(), responseDTO.getDocRev())) {
                    return true;
                }
            }
        }
        return false;
    }
     
    public ReassignDmResponseDTO reassignDmDocument(ReassignDmRequestDTO req) throws Exception, Throwable{
        ReassignDmResponseDTO response = new ReassignDmResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        dmDocument.setWhoResp(req.getNewDmWhoResp());
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(req.getNewDmWhoResp(), dmDocument.getBusinessUnit());

        dmDocument.setRevision(dmDocument.getRevision() + 1);
        DmType dmType = dmTypeDAO.getDmType(businessUnits, dmDocument.getDmTypeCode());
        if("T".equals(dmType.getReassignResetEscalation())){
            dmDocument.setNextEscDate(
                    setDmEscDate(dmDocument.getDmStatus(), dmDocument.getDmTypeCode(), dmDocument.getBusinessUnit()));
        }
        
        DmDocument returnDmObject = dmDocumentDAO.saveOrUpdateDmDocument(dmDocument);
        List<String> ccUser = new ArrayList<>();
        if(!isNullorEmpty(req.getEmailResp())) {
            ccUser.add(req.getEmailResp());
        }
//        String dmsn = Long.toString(dmDocument.getDmsn()); // TODO
//        emailService.createEmailRecord(null,dmsn, "DM", req.getNewDmWhoResp(), returnDmObject.getDmStatus(),
//                                  userInfo.getLoginId(), dmDocument.getBusinessUnit(), req.getComments(), ccUser,
//                                  null, returnDmObject.getDmsn(), 0, null,  null,
//                                  null, null,  false,
//                                  false,"", "", "", null, null, null);

        //modify aging service
        agingService.saveAgingInfo("DM", dmDocument.getDmsn(), dmDocument.getDmStatus(), dmDocument.getDmStatus(),
                dmDocument.getWhoResp(), dmDocument.getDeptNumber(), dmDocument.getDocRev(), req.getComments(), userInfo.getLoginId(),
                dmDocument.getBusinessUnit());
              
        getNcRecordForDm(returnDmObject);
        getCmRecordForDm(returnDmObject);
        getProjectDescForDm(returnDmObject);
        response.setDmDocument(returnDmObject);
        
        DmDocument dmDocumentRecord = dmDocumentDAO.getDmDocumentRecord(req.getDmsn(), req.getBusinessUnit());
        response.setDmDocument(dmDocumentRecord);

        DmTypeExt dmTypeExt = dmType.getDmTypeExt();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(dmDocumentRecord.getBusinessUnit());

        if(dmTypeExt == null) {           
            dmTypeExt = new DmTypeExt();
        }       
        if(dmTypeExt.getUseEmailForDm() == null || dmTypeExt.getUseEmailForDm().isEmpty()) {           
            dmTypeExt.setUseEmailForDm(gBusinessUnit.getUseEmailForDm());
        }
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        if("T".equals(dmTypeExt.getUseEmailForDm()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
            notificationTemplateService.writeEmailRecordForDm(dmDocumentRecord, dmTypeExt.getNotiTempltReassigned(),
                    req.getComments(), false, req.getNewDmWhoResp(), req.getEmailResp(), false, null);
        }
        
        return response;
    }
    
    public void getNcRecordForDm(DmDocument dmDocument){
        if(dmDocument.getNcsn() != null && dmDocument.getNcsn() != 0){
            Nonconform ncRecord = nonconformanceDAO.getNonconformance(dmDocument.getNcsn(),
                    dmDocument.getBusinessUnit());
            dmDocument.setNcnumber(ncRecord.getNcnumber());
            dmDocument.setNcStatus(ncRecord.getNcStatus());
            dmDocument.setNcDateCreat(ncRecord.getNcDateCreat());
            dmDocument.setNcDateCls(ncRecord.getNcDateCls());
        }
    }

    public void getCmRecordForDm(DmDocument dmDocument) {
        if(dmDocument.getCmRecordPk() != null && dmDocument.getCmRecordPk() != 0) {
            CmRecord cmRecord = changeManagementDAO.getCmRecordByCmRecordPk(dmDocument.getCmRecordPk());
            dmDocument.setCmNumber(cmRecord.getCmnumber());
            dmDocument.setCmStatus(cmRecord.getCmStatus());
            dmDocument.setCmDateCreated(cmRecord.getCmDateCreat());
            dmDocument.setCmDateClosed(cmRecord.getProcessDateCls());
        }
    }
    
    public void getProjectDescForDm(DmDocument dmDocument) {
        if (!isNullorEmpty(dmDocument.getProject())) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(dmDocument.getBusinessUnit());
            GProject project = projectDAO.getProject(dmDocument.getProject(), businessUnitList);
            if(project != null && !isNullorEmpty(project.getProjectDesc())) {
                dmDocument.setProjectDesc(project.getProjectDesc());
            }
        }
    }
       
    public ReassignDmResponseDTO saveUpdatedDmApprovalComments(
            DmApprovalCommentsRequestDTO req) throws Exception {
        ReassignDmResponseDTO response = new ReassignDmResponseDTO();
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn(), 0, null, null, 
                req.getDmDocument() != null ? req.getDmDocument().getDocTitle(): null);
        BeanUtils.copyProperties(req.getDmDocument(), dmDocument);
        if (req.getApprovalMtsn() == null) {
            Integer zero = 0;
            long mtsn = zero.longValue();
            req.setApprovalMtsn(mtsn);
        }
        dmDocument.setApprovalMtsn(
                memoService.saveMemo("DM", req.getBusinessUnit(), req.getApprovalDescription(), req.getApprovalMtsn()));
        dmDocumentDAO.saveOrUpdateDmDocument(dmDocument);
        getNcRecordForDm(dmDocument);
        getCmRecordForDm(dmDocument);
        getProjectDescForDm(dmDocument);
        response.setDmDocument(dmDocument);
        return response;
    }
    
    public DmDocumentListResultDTO queryDmDocListPagination(QueryRequestDTO req) throws Exception {
        DmDocumentListResultDTO response = new DmDocumentListResultDTO();
        
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> dmTypesToView = allowDenyMap.get("DMTypesView");
        List<String> dmTypesToEdit = allowDenyMap.get("DMTypesEdit");
        if ( dmTypesToView == null || dmTypesToView.isEmpty() ) {
            response.setMessage("No document types are viewable");
            return response;
        }
        
        DmPwadmin dmPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(),
                DmPwadmin.class);

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
        // no special handling needed on options
        // if(!qOptions.getSpecialRequests().isEmpty()) {
        //     specialHandling(qOptions);
        // }
        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        String cond = projectAccess.createProjectSQL("DM_DOCUMENT.PROJECT", userInfo.getLoginId(),
                userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        String programCodeAllowDenySql = programAccess.createProgramAllowDenySQL("DM_DOCUMENT.PROGRAM_CODE", userInfo.getLoginId(), buList);
        if (!isNullorEmpty(programCodeAllowDenySql)) {
            qOptions.getCriteria().add(programCodeAllowDenySql);
        }
        if("F".equals(dmPwAdmin.getAlwObsoleteDocPrint())) {
            qOptions.getCriteria().add("AND DM_DOCUMENT.DM_STATUS NOT IN ( 'OBS', 'VD' )");
        }

        Map<Long, List<DmDocumentResultDTO>> tlistMap = dmDocumentDAO.getDmDocumentListForPagination(buList, dmTypesToView, qOptions,
                req.getSupplierSiteCodeMap(), userInfo.getLoginId(), utilService.isSupplierRestricted(), userInfo.isActivateSupplierBySiteCode(), userInfo.getBusinessUnit(), req.getIsFromDashboard(),
                req.getLoadOptions(), req.getExportingData());

        // Get set of those which are ONLY view

        List<DmDocumentResultDTO> tlist = new ArrayList<>();
        Long totalCount = 0L;
        if (!tlistMap.isEmpty()) {
            Map.Entry<Long, List<DmDocumentResultDTO>> entry = tlistMap.entrySet().iterator().next();

            totalCount = entry.getKey();
            tlist = entry.getValue();
        }
        response.setTotalCount(totalCount);

        Set<String> dmTypesAvailableToViewOnly = new HashSet<>();
        dmTypesAvailableToViewOnly.addAll(dmTypesToView);
        dmTypesAvailableToViewOnly.removeAll(dmTypesToEdit);

        List<DmDocumentResultDTO> resultList = new ArrayList<>();
        
        for(DmDocumentResultDTO doc: tlist){
            boolean isAllowedToView = true;
            
            List<String> partNumbers = dmDocumentDAO.getPartsByDoc(doc.getDmsn(), doc.getBusinessUnit());
            if(partNumbers.size()>0){
                for(String partNumber: partNumbers){
                    if(isAllowedToView && exportLicenseSvc.exportRestricted(partNumber, "", Boolean.TRUE)){
                        isAllowedToView = false;
                    }
                }
            }
            
            if ( isAllowedToView ) {
                if(dmTypesAvailableToViewOnly.contains(doc.getDmTypeCode())){
                    doc.setViewOnly(true);
                } else {
                    doc.setViewOnly(false);
                }
                resultList.add(doc);
            }
        }

        response.setResultList(resultList);
        
        return response;
    }
    
    public BaseDTO sortDmApprovals (DmSortApprovalRequestDTO req) throws Exception, Throwable {
        BaseDTO response = new BaseDTO();
        for(DmAppr dmApprRecord : req.getDmApprList()){
            dmApprDAO.saveOrUpdate(dmApprRecord);
        }
        return response;
    }

    public DmApprovalsListResponseDTO getDmApprovalsList(DmApprovalsListRequestDTO request) throws Exception{
        DmApprovalsListResponseDTO response = new DmApprovalsListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<DmAppr> approvalGroups = dmDocumentDAO.getDmApprovals(request.getdmsn(), businessUnitList);
        response.setApprovalsResponseDTO(approvalGroups);
        try {
            DmDocument dmDocument = dmDocumentDAO.getDmDocument(request.getBusinessUnit(), request.getdmsn());
            if (dmDocument != null) {
                response.setDmDocument(dmDocument);
            }
        } catch (Exception e) {
            logger.error("Error fetching dmDocument for dmsn: " + request.getdmsn() + ", businessUnit: " + request.getBusinessUnit(), e);
        }
        return response;
    }

    public GetDmEscalationListResponseDTO getDmEscalationList(
            GetDmEscalationListRequestDTO req) throws Exception, Throwable {
        GetDmEscalationListResponseDTO response = new GetDmEscalationListResponseDTO();
        List<String> businessUnitsWithMBU = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("DMTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setDmDocumentList(new ArrayList<>());
                return response;
            }
        }
        List<DmDocument> tlist = dmDocumentDAO.getDmEscalationList(req.getSupplierSiteCodeMap(),  req.getDmTypeCode(), req.getDmsn(),
                req.getNextEscDateFrom(), req.getNextEscDateTo(), req.getDmStatusList(), businessUnitsWithMBU,
                userInfo.getLoginId(), req.getBusinessUnit(), editAllowedTypeList, userInfo.isActivateSupplierBySiteCode());
        
        List<DmDocument> resultList = new ArrayList<>();
        
        for(DmDocument doc: tlist){
            boolean isAllowedToView = true;
            
            List<String> partNumbers = dmDocumentDAO.getPartsByDoc(doc.getDmsn(), doc.getBusinessUnit());
            if(partNumbers.size()>0){
                for(String partNumber: partNumbers){
                    if(isAllowedToView && exportLicenseSvc.exportRestricted(partNumber, "", Boolean.TRUE)){
                        isAllowedToView = false;
                    }
                }
            }
            
            if ( isAllowedToView ) {
                resultList.add(doc);
            }
        }
        
        response.setDmDocumentList(resultList);
        return response;
    }
    
    public UpdateDmEscalationResponseDTO dmEscalationUpdate(
            UpdateDmEscalationRequestDTO request) throws IllegalAccessException, InvocationTargetException,
 SQLException, Throwable {
        UpdateDmEscalationResponseDTO response = new UpdateDmEscalationResponseDTO();
        //List<String> businessUnitsWithMBU = businessUnitService.getChildrenOrParentBusinessUnits(request
        // .getBusinessUnit());
        request.getDmDocument().setDateModified(dateUtils.getCurrentUTCDate());
        request.getDmDocument().setWhoModified(userInfo.getLoginId());
        request.getDmDocument().setRevision(request.getDmDocument().getRevision() + 1);
        dmDocumentDAO.saveOrUpdateDmDocument(request.getDmDocument());
        DmDocument dmDocument = dmDocumentDAO.getDmDocumentRecord(request.getDmDocument().getDmsn(),
                request.getDmDocument().getBusinessUnit());
        getNcRecordForDm(dmDocument);
        getCmRecordForDm(dmDocument);
        getProjectDescForDm(dmDocument);
        response.setDmDocument(dmDocument);
        return response;
    }
    
    public DmRecordGetResponseDTO getDmRecord(DmRecordGetRequestDTO req) throws Exception {
        DmRecordGetResponseDTO response = new DmRecordGetResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        
        // Retrieve document from its business unit
        DmDocument dmRecord = dmDocumentDAO.getDmDocumentRecord(req.getDmsn(), Arrays.asList(req.getRowBu()));
        
        if(isNull(dmRecord)) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("DOCUMENT_NOT_FOUND");
            return response;
        }
        
        // Validate access permissions
        if(!validateDocumentAccess(req, dmRecord, businessUnits)) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("ACCESS_DENIED");
            return response;
        }
        getNcRecordForDm(dmRecord);
        getCmRecordForDm(dmRecord);
        getProjectDescForDm(dmRecord);
        response.setDmRecord(dmRecord);
        List<DmAppr> approvals = dmApprDAO.getDmAppr(businessUnits, dmRecord.getDmsn());
        List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmRecord.getDmsn(),
                dmRecord.getBusinessUnit());
        List<DmCustomersDTO> customers = dmDocumentDAO.getDmCustomerList(dmRecord.getDmDocumentPk(),
                userInfo.getRestrictCustomer(), dmRecord.getBusinessUnit());
        List<DmSupplierDTO> suppliers = dmDocumentDAO.getDmSupplierList(dmRecord.getDmsn(), dmRecord.getBusinessUnit(),
                businessUnits);
        List<DmItemDTO> items = dmDocumentDAO.getDmItemList(dmRecord.getDmsn(), businessUnits);
        DmReleased released = dmDocumentDAO.getDmReleased(dmRecord.getBusinessUnit(), dmRecord.getDmsn(),
                dmRecord.getDocRev());
        List<DmReleased> releasedList = dmDocumentDAO.getDmReleasedList(dmRecord.getBusinessUnit(), dmRecord.getDmsn());
        List<DmNotifications> dmNotoficationsList = dmDocumentDAO.getDmNotificationsList(null,
                dmRecord.getBusinessUnit(), dmRecord.getDmsn());
        List<DmAging> history = dmDocumentDAO.getDmDocumentActionList(dmRecord.getBusinessUnit(), dmRecord.getDmsn());
        List<DmDocumentToKeyword> keyword = dmDocumentDAO.getDmDocumentToKeywordList(dmRecord.getBusinessUnit(),
                dmRecord.getDmsn());
        
        if(dmRecord != null) {
            DmType dmType = dmTypeDAO.getDmType(businessUnits, dmRecord.getDmTypeCode());
            response.setDmType(dmType);
        }
        
        response.setApprovals(approvals);
        response.setChildDocs(childDocs);
        response.setCustomers(customers);
        response.setSuppliers(suppliers);
        response.setItems(items);
        response.setReleased(released);
        response.setReleasedList(releasedList);
        response.setDmNotoficationsList(dmNotoficationsList);
        response.setHistory(history);
        response.setKeyword(keyword);
        
        //Do not lock if Dm is readonly
//        if(req.isLockRecord()){
//            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(req.getDmsn(), "DM", req
//            .getLoginId(), req.getBusinessUnit(), false);
//            if (!lockResponse.isSuccess()) {
//                response.setMessage(lockResponse.getMessage());
//                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            }
//        }
        
        if(!isNull(items)){
            for(DmItemDTO item : items){
                if(exportLicenseSvc.exportRestricted(item.getPartNumber(), "", Boolean.TRUE)){
                    response.setMessage("NO_ACCESS_TO_DM_DUE_TO_EXPORT_CONTROL");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                    return response;
                }
            }
        }
        
        if (!isNull(dmRecord) && isNullorEmpty(response.getMessage()) && ("VD".equals(
                dmRecord.getDmStatus()) || "OBS".equals(dmRecord.getDmStatus()))) {
            response.setMessage("VOIDED_OBSOLETE_DOCUMENT");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
        }
        

        return response;
    }
    
    /**
     * Validates document access for cross-BU scenarios with program code access
     * Business Rules:
     * - MBU users: Full access if they have DM type access
     * - CBU users: Only program code access allowed for cross-BU documents
     */
    private boolean validateDocumentAccess(DmRecordGetRequestDTO req, DmDocument dmRecord, List<String> businessUnits) {
        boolean isCrossBU = !req.getBusinessUnit().equals(req.getRowBu());
        
        // For same-BU access (user in MBU where document was created)
        if(!isCrossBU) {
            Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(req.getBusinessUnit(), businessUnits, userInfo.getSecurityGroups());
            List<String> dmTypesView = allowDenyMap.get("DMTypesView");
            return dmTypesView != null && dmTypesView.contains(dmRecord.getDmTypeCode());
        }
        
        // For cross-BU access (CBU user accessing MBU document)
        // Check program code access in the document's business unit (where access is configured)
        try {
            GBusinessUnit docBusUnit = businessUnitDAO.getGBusinessUnit(req.getRowBu());
            String programCodeAccess = programAccess.getProgramCodeAccess(docBusUnit, req.getLoginId());

            if(dmRecord.getProgramCode() == null || dmRecord.getProgramCode().trim().isEmpty()) {
                if("D".equals(programCodeAccess)) {
                    return true;
                } else if("A".equals(programCodeAccess)) {
                    return false;
                }
                return true;
            }
            if("A".equals(programCodeAccess)) {
                return hasSpecificProgramCodeAccess(req.getLoginId(), businessUnits, dmRecord.getProgramCode());
            } else if("D".equals(programCodeAccess)) {
                return !isProgramCodeDenied(req.getLoginId(), businessUnits, dmRecord.getProgramCode());
            }
            return true;
        } catch (SQLException e) {
            logger.error("Error getting program code access for cross-BU validation", e);
            return false;
        }
    }
    
    /**
     * Checks if user has specific program code access for the document's program code
     */
    private boolean hasSpecificProgramCodeAccess(String loginId, List<String> businessUnits, String documentProgramCode) {
        try {
            return programDAO.hasUserProgramCodeAccess(loginId, businessUnits, documentProgramCode);
        } catch (Exception e) {
            logger.error("Error checking specific program code access", e);
            return false;
        }
    }
    
  /**
   * Used for 'D' (Deny) mode validation where user can see all documents EXCEPT denied program codes
   */
  private boolean isProgramCodeDenied(String loginId, List<String> businessUnits, String documentProgramCode) throws SQLException {
      if (businessUnits == null || businessUnits.isEmpty()) {
          return false;
      }

      // Check the first BU for program code access configuration, typically configured at parent BU level
      GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(businessUnits.get(0));
      String programCodeAccess = programAccess.getProgramCodeAccess(busUnit, loginId);

      if (!isNullorEmpty(loginId) && !isNullorEmpty(programCodeAccess) && !isNull(busUnit)
              && busUnit.getgBusinessUnitExt() != null
              && "T".equals(busUnit.getgBusinessUnitExt().getActivateAcByProgCode())) {

          // DAO method already handles businessUnits list with IN clause
          GProgramCode programCodeDenied = programDAO.getProgramCodeDenied(
              programCodeAccess, loginId, businessUnits.get(0), documentProgramCode, businessUnits);

          if (!isNull(programCodeDenied)) {
              return true;
          }
      }
      return false;
  }

    public BaseDTO voidDocument(DMVoidDocumentRequestDTO req) throws SQLException, Throwable {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = new ArrayList<>(1);
        businessUnitList.add(req.getBusinessUnit());
        DmDocument dmRecord = dmDocumentDAO.getDmDocumentRecord(req.getDmDocument().getDmsn(), businessUnitList);
        DmType dmType = dmTypeDAO.getDmType(businessUnitList, dmRecord.getDmTypeCode());
        boolean isValid = true;
        String previousStatus = dmRecord.getDmStatus();
        if (dmType != null) {
            if ("WE".equals(dmRecord.getDmStatus()) && "F".equals(dmType.getAlwVdFromWe())) {
                isValid = false;
            } else if ("WA".equals(dmRecord.getDmStatus()) && "F".equals(dmType.getAlwVdFromApp())) {
                isValid = false;
            } else if ("WR".equals(dmRecord.getDmStatus()) && "F".equals(dmType.getAlwVdFromWrel())) {
                isValid = false;
            } else if ("REL".equals(dmRecord.getDmStatus()) && "F".equals(dmType.getAlwVdFromRel())) {
                isValid = false;
}
        }

        if (isValid == false) {
            response.setMessage("THIS_DM_TYPE_DOES_NOT_ALLOW_YOU_TO_VOID_A_DM_WHEN_THE_STATUS");
        } else {
            List<DmChildDocs> dmChildDocumentList = dmDocumentDAO.getDmChildDocumentList(dmRecord.getDmsn(),
                    businessUnitList);
            if (dmChildDocumentList != null && dmChildDocumentList.size() > 0) {
                response.setMessage("DM_WARNING_PARENT_VOID_DOCUMENT");
            } else {
                dmRecord.setRevision(dmRecord.getRevision() + 1);
                dmRecord.setWhoModified(userInfo.getLoginId());
                dmRecord.setDateModified(dateUtils.getCurrentUTCDate());
                dmRecord.setDmStatus("VD");
                dmDocumentDAO.saveOrUpdateDmDocument(dmRecord);
                agingService.saveAgingInfo("DM", dmRecord.getDmsn(), previousStatus, dmRecord.getDmStatus(),
                        dmRecord.getWhoResp(), dmRecord.getDeptNumber(), dmRecord.getDocRev(), req.getCommentText(), userInfo.getLoginId(),
                        dmRecord.getBusinessUnit(), req.getAttachmentGrp());
            }

        }
        return response;
    }
    
    public BaseDTO validateFiles(DmValidateFilesRequestDTO req){
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<DmDocument> docList = dmDocumentDAO.getDmDocumentList(req.getAttachedDocuments(), req.getTypeCode(),
                businessUnits);
        if(docList.size() > 0){
            response.setMessage("ALREADY_EXISTING_DOCUMENT_TYPE");
        }
        return response;
    }
    
    public DmDocumentNextStatusResponseDTO documentReverse(DmDocumentReverseRequestDTO req) throws Exception {
        DmDocumentNextStatusResponseDTO response = new DmDocumentNextStatusResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
         
        DmDocument dmDocument = new DmDocument();
        dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());

        DmReleased dmReleasedToDelete = null;

        String validate = validateReverse(dmDocument, req, businessUnits);
        if(!isNullorEmpty(validate)){
            response.setMessage(validate);
            return response;
        }
        
        String curDocLevel = dmDocument.getDmStatus();

        dmDocument.setRevision(dmDocument.getRevision() + 1);
        
        switch(req.getToState()){
            case "WE": {
                DmReleased released = dmDocumentDAO.getDmReleased(dmDocument.getBusinessUnit(), dmDocument.getDmsn(),
                        dmDocument.getDocRev());
                if(!isNull(released)) {
                    dmDocument.setDocRev(incrementDocRevNumber(dmDocument.getDocRev()));
                } else {
                    dmDocument.setDocRev(incrementDocRevLetter(dmDocument.getDocRev()));
                }
                dmDocument.setDmStatus("WE");
                dmDocument.setNextEscDate(setDmEscDate("WE", dmDocument.getDmTypeCode(), req.getBusinessUnit()));
                break;
            }
            case "WA":
                //updateRelation approvals should not happen on reverse 40225
                dmDocument.setDmStatus("WA");
                dmDocument.setNextEscDate(setDmEscDate("WA",dmDocument.getDmTypeCode(),req.getBusinessUnit()));
                break;
            case "WR":
                DmReleased released = dmDocumentDAO.getDmReleased(dmDocument.getBusinessUnit(), dmDocument.getDmsn(),
                        dmDocument.getDocRev());
                if(!isNull(released)) {
                    dmDocument.setDocRev(incrementDocRevLetter(dmDocument.getDocRev()));
                }
                dmDocument.setDmStatus("WR");
                dmDocument.setNextEscDate(setDmEscDate("WR",dmDocument.getDmTypeCode(),req.getBusinessUnit()));
                dmReleasedToDelete = dmDocumentDAO.getDmReleased(dmDocument.getBusinessUnit(), dmDocument.getDmsn(),
                        dmDocument.getDocRev());
                break;
            case "REL":
                dmDocument.setDmStatus("REL");
                dmDocument.setNextEscDate(setDmEscDate("REL",dmDocument.getDmTypeCode(),req.getBusinessUnit(), dmDocument.getDocReviewDate()));
                break;
            case "OBS":
                dmDocument.setDmStatus("WE");
                dmDocument.setNextEscDate(setDmEscDate("WE",dmDocument.getDmTypeCode(),req.getBusinessUnit()));
                break;
            default:
                break;
        }
        
        dmDocument.setWhoModified(userInfo.getLoginId());
        dmDocument.setDateModified(dateUtils.getCurrentUTCDate());
        //save and save to hist
        dmDocumentDAO.saveDmDocument(dmDocument);
        
        //modify aging service
        agingService.saveAgingInfo("DM", dmDocument.getDmsn(), dmDocument.getDmStatus(), dmDocument.getDmStatus(),
                dmDocument.getWhoResp(), dmDocument.getDeptNumber(), dmDocument.getDocRev(), req.getComments(), userInfo.getLoginId(),
                dmDocument.getBusinessUnit());

        notificationTemplateService.sendDmSubscriptionEmailsWhileProcessing(dmDocument, req.getComments(), null);

        // Update Children Dm records
        if (req.isUpdateChildren()) {
            List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                    dmDocument.getBusinessUnit());
            for (DmChildDocsResponseDTO child : childDocs) {
                if ("T".equals(child.getOwnedByParent()) && Objects.equals(curDocLevel, child.getChildDmStatus())) {
                    DmDocumentReverseRequestDTO childRequest = new DmDocumentReverseRequestDTO(
                            child.getBusinessUnit(), child.getChildDmsn(), req.getToState(), req.getComments());
                    childRequest.setUpdateChildren(true);
                    childRequest.setDependancyVal(false);
                    childRequest.setParentVal(false);
                    childRequest.setReqLevel(req.getReqLevel() + 1);
                    documentReverse(childRequest);
                }
            }
        }

        // Update child Dm Relation table
        List<DmChildDocs> dmChildDocsList = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(), businessUnits);
        for(DmChildDocs childDocs : dmChildDocsList) {
            childDocs.setDocRev(dmDocument.getDocRev());
            childDocs.setWhoModified(userInfo.getLoginId());
            childDocs.setDateModified(dateUtils.getCurrentUTCDate());
        }

        dmDocumentDAO.saveOrUpdateDmChildDMList(dmChildDocsList);
        
        // Update Parent Dm records
        DmChildDocs parentDoc = dmDocumentDAO.getDmOwningParentDocument(dmDocument.getDmsn(), businessUnits);
        if (parentDoc != null) {
            DmDocument doc = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), parentDoc.getDmsn());
            if (Objects.equals(curDocLevel, doc.getDmStatus())) {
                DmDocumentReverseRequestDTO parentRequest = new DmDocumentReverseRequestDTO(parentDoc.getBusinessUnit(),
                        parentDoc.getDmsn(), req.getToState(), req.getComments());
                parentRequest.setUpdateChildren(true);
                parentRequest.setDependancyVal(false);
                parentRequest.setParentVal(false);
                parentRequest.setReqLevel(req.getReqLevel() + 1);
                documentReverse(parentRequest);
            }
        }

        //check if needs to re-enter 
//        if(isNullorEmpty(response.getMessage()) && !dmDocument.getDmStatus().equals(req.getToState())){
//            response = documentReverse(req);
//        }  
        
        getNcRecordForDm(dmDocument);
        getCmRecordForDm(dmDocument);
        getProjectDescForDm(dmDocument);
        response.setDmDocument(dmDocument);
        if (req.getReqLevel() == 0) {
            List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                    dmDocument.getBusinessUnit());
            response.setChildDocs(childDocs);
        }

        if (!isNull(dmReleasedToDelete)) {
            dmDocumentDAO.deleteObject(dmReleasedToDelete);
        }
        
        return response;
    }
    
    private String validateReverse(DmDocument dmDocument, DmDocumentReverseRequestDTO req, List<String> businessUnits) {
        String valid = "";

        if (dmDocument.getDateReleased() != null && !"OBS".equals(dmDocument.getDmStatus()) && ("WE".equals(
                req.getToState()) || "WA".equals(req.getToState()))) {
            valid = "MUST_UPDATE_DM_TO_FOLLOWING_STATE";
        } else if (!req.isDependancyVal()) {
            if(("T").equals(dmDocument.getParentDocument())){
                List<DmChildDocsResponseDTO> childList = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                        dmDocument.getBusinessUnit());
                for (DmChildDocsResponseDTO child : childList) {
                    if ("T".equals(child.getOwnedByParent()) && Objects.equals(dmDocument.getDmStatus(), child.getChildDmStatus())) {
                        valid = "DM_REVERSE_CHILD_DOCUMENTS";
                        break;
                    }
                }
            }
        } else if (!req.isParentVal()) {
                DmChildDocs parentDoc = dmDocumentDAO.getDmOwningParentDocument(dmDocument.getDmsn(), businessUnits);
                if(parentDoc != null){
                    DmDocument doc = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), parentDoc.getDmsn());
                    if (Objects.equals(dmDocument.getDmStatus(), doc.getDmStatus())) {
                    valid = "DM_REVERSE_PARENT_DOCUMENTS";
                }
            }           

        }


            return valid;
        }

    private String majorRev(String docRev) {
        return dmDocumentDAO.majorRev(docRev);
    }
    
    //ugly but works
    private String incrementDocRevNumber(String docRev) {
        String parts[] = docRev.split("");
        String leading = "";
        String trailing = "";
        boolean trailingTrigger = false;
        for (String aPart : parts) {
            boolean numeric = aPart.matches("-?\\d+(\\.\\d+)?");
            if (numeric && !trailingTrigger) {
                leading = leading + aPart;
            } else {
                trailingTrigger = true;
                trailing = trailing + aPart;
            }
        }
        try {
            Long value = Long.valueOf(leading, 10);
            return (value + 1) + "A";
        } catch (NumberFormatException e) {
            return "1A";
        }
    }

    private String incrementDocRevLetter(String docRev) {
        String parts[] = docRev.split("");
        String leading = "";
        String trailing = "";
        boolean trailingTrigger = false;
        for (String aPart : parts) {
            boolean numeric = aPart.matches("-?\\d+(\\.\\d+)?");
            if (numeric && !trailingTrigger) {
                leading = leading + aPart;
            } else {
                trailingTrigger = true;
                trailing = trailing + aPart;
            }
        }
        StringBuilder end = new StringBuilder(trailing);
        char last = trailing.charAt(trailing.length()-1);
        if(last == 'Z'){
          if(trailing.length() > 1){
            char sndLast = trailing.charAt(trailing.length()-2);
            last ='A';
            end.setCharAt(trailing.length()-1, last);
            if(sndLast == 'Z'){
              if(trailing.length() > 2){
                char trdLast = trailing.charAt(trailing.length()-3);
                sndLast ='A';
                end.setCharAt(trailing.length()-2, sndLast);
                trdLast+=1;
                end.setCharAt(trailing.length()-3, trdLast);
              } else {
                end = new StringBuilder("AAA");
              }
            } else {
              sndLast+=1;
              end.setCharAt(trailing.length()-2, sndLast);
            }
          } else {
            end = new StringBuilder("AA");
          }
        } else {
          last+=1;
          end.setCharAt(trailing.length()-1, last);
        }
        String response = leading + end;
        return response;
     }
    
    public DmGetDocumentSubscriptionRelResponseDTO getDocumentSubscriptionRel(
            DmGetDocumentSubscriptionRelRequestDTO req) {
        DmGetDocumentSubscriptionRelResponseDTO response = new DmGetDocumentSubscriptionRelResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setDmSubscriptionRel(dmDocumentDAO.getDmSubscriptionList(req.getDmsn(), req.getBusinessUnit()));
        response.setSubscriptionIdent(subscriptionDAO.getSubscriptionIdents(null, null, "A", businessUnits));
        return response;
    }
    
    public DmGetDocumentSubscriptionRelResponseDTO updateDmSubscription(
            DmUpdateSubscriptionRelRequestDTO req) throws SQLException, Exception {
        DmGetDocumentSubscriptionRelResponseDTO response = new DmGetDocumentSubscriptionRelResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        DmSubscriptionDTO dmSubscriptionRel = req.getDmSubscriptionRel();
        DmPwadmin dmPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(),
                DmPwadmin.class);
        if ("T".equals(dmPwAdmin.getAllowSubscribeOwnLogin()) && !dmSubscriptionRel.getLoginId().equals(
                userInfo.getLoginId())) {
            response.setMessage("CAN_ONLY_SUB_OWN_LOGIN");
            return response;
        }
        if(!req.isIsDeleting()){
            List<DmSubscriptionRelation> subList = dmDocumentDAO.getDmSubscriptionRel(req.getDmsn(),
                    req.getDmSubscriptionRel().getLoginId(), businessUnits);
            if(subList != null && subList.size() > 0 && dmSubscriptionRel.getDmSubscriptionRelationPk() == 0){
                response.setMessage("DUPLICATE_LOGIN_ID");
            } else {
                AcIds acId = userDAO.getAcIds(req.getDmSubscriptionRel().getLoginId());
                if(acId == null){
                    response.setMessage("ENTER_VALID_LOGINID");
                    return response;
                }
                DmSubscriptionRelation saveRel = new DmSubscriptionRelation(
                        dmSubscriptionRel.getDmSubscriptionRelationPk(), req.getDmsn(), dmSubscriptionRel.getLoginId(),
                        req.getBusinessUnit(), dateUtils.getCurrentUTCDate(), userInfo.getLoginId(),
                        dmSubscriptionRel.getSubscriptionIdent());
                dmDocumentDAO.saveOrUpdate(saveRel);
            }
        } else {
            DmSubscriptionRelation delSub = dmDocumentDAO.getDmSubscriptionRel(
                    req.getDmSubscriptionRel().getDmSubscriptionRelationPk(), businessUnits);
            if(delSub != null){
                dmDocumentDAO.deleteObject(delSub);
            }
        }
        response.setDmSubscriptionRel(dmDocumentDAO.getDmSubscriptionList(req.getDmsn(), req.getBusinessUnit()));
        return response;
    }
    
    public DmDcoumentManagementResponseDTO updateSecondaryDmDocument(
            DmDocumentSecondaryDocRequestDTO req) throws Exception {
        DmDcoumentManagementResponseDTO response = new DmDcoumentManagementResponseDTO();
        DmDocument dmDocument = dmDocumentDAO.getDmDocumentRecord(req.getDmsn(), req.getBusinessUnit());
        if(dmDocument == null){
            response.setMessage("DM_DOCUMENT_NOT_FOUND");
            return response;
        }
        if(req.isIsDeleting()){
            dmDocument.setDateModifiedSecondary(null);
            dmDocument.setWhoModifiedSecondary(null);
            dmDocument.setDmrsnSecondary(0);
            dmDocument.setFilenameSecondary(""); 
            dmDocument.setDateCreateSecondary(null);
            
        } else {
            //only set date create on first insert 
            if(isNullorEmpty(dmDocument.getFilenameSecondary())){
                dmDocument.setDateCreateSecondary(dateUtils.getCurrentUTCDate());
            }
                //only set who modifed on update
            dmDocument.setDateModifiedSecondary(dateUtils.getCurrentUTCDate());
            dmDocument.setWhoModifiedSecondary(userInfo.getLoginId());
            dmDocument.setDmrsnSecondary(req.getDmrsn());
            dmDocument.setFilenameSecondary(req.getFilename());
        }
        
        //update aging
        dmDocument.setRevision(dmDocument.getRevision() + 1);
        dmDocument.setDateModified(dateUtils.getCurrentUTCDate());
        dmDocument.setWhoModified(req.getLoginId());
        dmDocumentDAO.saveDmDocument(dmDocument);
        agingService.saveAgingInfo("DM", dmDocument.getDmsn(), dmDocument.getDmStatus(), dmDocument.getDmStatus(),
                dmDocument.getWhoResp(), dmDocument.getDeptNumber(), dmDocument.getDocRev(), null, userInfo.getLoginId(),
                dmDocument.getBusinessUnit());

        response.setDmDocument(dmDocument);
        
        return response;
    }
    
    @Transactional
    public ResultDTO deleteDmType(DmTypeDeleteRequestDTO req) {
        ResultDTO response = new ResultDTO();
        
        Session session = sessionFactory.getCurrentSession();
        
        DmType dmType = dmTypeDAO.getDmType(session, req.getDmTypePk());
        
        if(dmType != null) {
            if(!userInfo.getBusinessUnit().equals(dmType.getBusinessUnit())) {
                response.setMessage("CHANGE_BU_TO_DELETE");
                return response;
            }
            
            // Create hist record
            DmTypeHist dmHist = new DmTypeHist();
            PropertyHelper.copyProperties(dmType, dmHist);
            dmHist.setRevision(dmHist.getRevision()+1);
            dmHist.setRevisedBy(userInfo.getLoginId());
            dmHist.setRevisionDate(utilDAO.getCurrentUTCDate());
            
            session.delete(dmType);
            
            session.save(dmHist);
            
            deleteDmTypeRelations(dmType.getDmTypeCode(), dmType.getBusinessUnit());
            response.setSuccess(true);    
        } else {
            response.setMessage("RECORD_NOT_FOUND");
        }
        
        return response;
    }
    
    public ReportResponseDTO generateDmHeaderReport(
            DmReportHeaderPrintRequestDTO request) throws JRException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
 webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "dmReportHeader" + File.separator + "DmReportHeader.jasper";
        response = this.fillDmHeaderReport(compiledReportFilePath, request);
        return response;
}
    
    public ReportResponseDTO fillDmHeaderReport(String compiledReportFilePath,
                                                DmReportHeaderPrintRequestDTO request) throws Exception {
        DmDocumentResultDTO dmDocument = dmDocumentDAO.getDmDocument(request.getDmsn(), request.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        DmProcessReport dmProcessReport = dmProcessReportDAO.getDmProcessReport(businessUnits,
                request.getPageHeader());
        
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(request.getBusinessUnit());
        Map parameters = new HashMap();
        ArrayList<DmPageHeaderDTO> dmPageHeaderDataList = new ArrayList<>();
        ArrayList<DmApprovalForReportHeaderDTO> approvalListForReportHeader = new ArrayList<>();
        DmPageHeaderDTO dmPageHeaderData = new DmPageHeaderDTO();
        if (!isNull(dmDocument) && !isNull(dmProcessReport)) {
            if ("T".equals(dmProcessReport.getShowApprovals())) {
                List<DmAppr> approvalList = dmDocumentDAO.getDmApprovalsList(request.getBusinessUnit(),
                        request.getDmsn());
                for (DmAppr approval : approvalList) {
                    if(!isNull(approval.getPresp())) {
                        DmApprovalForReportHeaderDTO approvalForReportHeader = new DmApprovalForReportHeaderDTO();
                        List<String> businessUnitList = new ArrayList<>();
                        businessUnitList.add(request.getBusinessUnit());
                        if (!isNull(approval.getApprovedBy())) {
                            approvalForReportHeader.setTransactedBy(approval.getApprovedBy());
                            boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
                            FindFormLoginIdDTO userInfo = userDAO.getLoginIdDetails(approval.getApprovedBy(),
                                    businessUnitList, activeBySiteCode);
                            if (userInfo != null) {
                                approvalForReportHeader.setApprovalFirstName(userInfo.getFirstName());
                                approvalForReportHeader.setApprovalLastName(userInfo.getLastName());
                                approvalForReportHeader.setTitle(userInfo.getPersonnelTitle());
                            }
                        } else {
                            approvalForReportHeader.setTransactedBy(approval.getPresp());
                        }
                        approvalForReportHeader.setApprovalStatus(approval.getApprovalStatus());
                        approvalForReportHeader.setRevision(approval.getDocRev());
                        approvalForReportHeader.setTransactionCompleted(dateUtils.convertToBuTimeZone(approval.getDatetimeAppr(), buTimeZoneId));
                        approvalForReportHeader.setWhoResp(approval.getPresp());
                        approvalListForReportHeader.add(approvalForReportHeader);
                    }
                }
            }
            if ("T".equals(dmProcessReport.getAddPageHeader())) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("DM");
                memoRequestDTO.setBusinessUnit(request.getBusinessUnit());
                memoRequestDTO.setrStatus("A");
                memoRequestDTO.setMtsn(dmProcessReport.getPageHeaderMtsn());
                String headerText = memoService.getMemoText(memoRequestDTO, request.getBusinessUnit(),
                        false).getMemoHtml();
                dmPageHeaderData.setHeaderText(StringHelper.filterMemoTextForPdf(headerText));
            } else {
                dmPageHeaderData.setHeaderText(null);
            }
//            String titleText = null;
            if ("T".equals(dmProcessReport.getShowTitle())) {
                dmPageHeaderData.setTitleText(dmProcessReport.getReportTitle());
            } else {
                dmPageHeaderData.setTitleText(null);
            }
            dmPageHeaderData.setDmsn(dmDocument.getDmsn());
            dmPageHeaderData.setBusinessUnit(dmDocument.getBusinessUnit());
            if ("T".equals(dmProcessReport.getShowTitle())) {
                dmPageHeaderData.setTitle(dmDocument.getDocTitle());
            } else {
                dmPageHeaderData.setTitle(null);
            }
            if ("T".equals(dmProcessReport.getShowAuthor())) {
                dmPageHeaderData.setAuthor(dmDocument.getDocAuthor());
            } else {
                dmPageHeaderData.setAuthor(null);
            }
            if ("T".equals(dmProcessReport.getShowOwner())) {
                dmPageHeaderData.setOwner(dmDocument.getOwner());
            } else {
                dmPageHeaderData.setOwner(null);
            }
            if ("T".equals(dmProcessReport.getShowType())) {
                dmPageHeaderData.setTypeCode(dmDocument.getDmTypeCode());
            } else {
                dmPageHeaderData.setTypeCode(null);
            }
            if ("T".equals(dmProcessReport.getShowCategory())) {
                dmPageHeaderData.setDmCategoryCode(dmDocument.getDmCategory());
            } else {
                dmPageHeaderData.setDmCategoryCode(null);
            }
            if ("T".equals(dmProcessReport.getShowDepartment())) {
                dmPageHeaderData.setDepartmentNumber(dmDocument.getDeptNumber());
            } else {
                dmPageHeaderData.setDepartmentNumber(null);
            }
            if ("T".equals(dmProcessReport.getShowRevision())) {
                dmPageHeaderData.setDocumentRevision(dmDocument.getDocumentRevision());
            } else {
                dmPageHeaderData.setDocumentRevision(null);
            }
            if ("T".equals(dmProcessReport.getShowDateReleased())) {
                dmPageHeaderData.setDateLastReleased(dateUtils.convertToBuTimeZone(dmDocument.getDateReleased(), buTimeZoneId));
            } else {
                dmPageHeaderData.setDateLastReleased(null);
            }
            if ("T".equals(dmProcessReport.getShowProject())) {
                dmPageHeaderData.setProject(dmDocument.getProject());
            } else {
                dmPageHeaderData.setProject(null);
            }
            if ("T".equals(dmProcessReport.getShowDmRevision())) {
                dmPageHeaderData.setDmRevision(dmDocument.getDocRev());
            } else {
                dmPageHeaderData.setDmRevision(null);
            }
            if ("T".equals(dmProcessReport.getShowChkoutinDetails())) {
                dmPageHeaderData.setDateCheckedIn(dateUtils.convertToBuTimeZone(dmDocument.getDateCheckedin(), buTimeZoneId));
                dmPageHeaderData.setDateCheckedOut(dateUtils.convertToBuTimeZone(dmDocument.getDateCheckedout(), buTimeZoneId));
                dmPageHeaderData.setCheckedInBy(dmDocument.getCheckedinBy());
                dmPageHeaderData.setCheckedOutBy(dmDocument.getCheckedoutBy());
            } else {
                dmPageHeaderData.setDateCheckedIn(null);
                dmPageHeaderData.setDateCheckedOut(null);
                dmPageHeaderData.setCheckedInBy(null);
                dmPageHeaderData.setCheckedOutBy(null);
            }
            if ("T".equals(dmProcessReport.getAddPageFooter())) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("DM");
                memoRequestDTO.setBusinessUnit(request.getBusinessUnit());
                memoRequestDTO.setrStatus("A");
                memoRequestDTO.setMtsn(dmProcessReport.getPageFooterMtsn());
                String footerText = memoService.getMemoText(memoRequestDTO, request.getBusinessUnit(),
                        false).getMemoHtml();
                dmPageHeaderData.setFooterText(StringHelper.filterMemoTextForPdf(footerText));
            } else {
                dmPageHeaderData.setFooterText(null);
            }
            String blankLines = "";
            if (!isNull(dmProcessReport.getDfltLinesHeader())) {
                for (int i = 0; i < dmProcessReport.getDfltLinesHeader(); i++) {
                    blankLines += "\n";
                }
            }
            dmPageHeaderData.setBlankLinesHeader(blankLines);
            blankLines = "";
            if (!isNull(dmProcessReport.getDfltLinesBody())) {
                for (int i = 0; i < dmProcessReport.getDfltLinesBody(); i++) {
                    blankLines += "\n";
                }
            }
            dmPageHeaderData.setBlankLinesBody(blankLines);
            blankLines = "";
            if (!isNull(dmProcessReport.getDfltLinesFooter())) {
                for (int i = 0; i < dmProcessReport.getDfltLinesFooter(); i++) {
                    blankLines += "\n";
                }
            }
            dmPageHeaderData.setBlankLinesFooter(blankLines);
        }
        
        dmPageHeaderData.setApprovalList(approvalListForReportHeader);
        dmPageHeaderDataList.add(dmPageHeaderData);
        JRBeanCollectionDataSource dmReportHeaderDataSource = new JRBeanCollectionDataSource(dmPageHeaderDataList);
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                dmReportHeaderDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Header_Page.pdf");
        response.setFilename("Header_Page.pdf");
        return response;
   
    }

    public DMTypeRespListResponseDTO getDMTypesToCreate(DmTypeListRequestDTO req) {
        DMTypeRespListResponseDTO response = new DMTypeRespListResponseDTO();

        List<String> buList;

        if("F".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint()) || "F".equals(req.getAllowQueryLbu())) {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        }

        //Update the allow deny map in userInfo
        Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(req.getBusinessUnit(), buList,
                userInfo.getSecurityGroups());
        userInfo.setAllowDenyMap(allowDenyMap);

        List<String> dmTypesToCreate = allowDenyMap.get("DMTypesCreate");
        
        List<DmType> dmTypeList = !dmTypesToCreate.isEmpty() ? dmTypeDAO.getDMTypesToCreate(buList,
                dmTypesToCreate) : new ArrayList<>();
        response.setDmTypeList(dmTypeList);
        return response;
    }


    public BaseDTO linkDmAttachmentToRi(DmAttachmentToRiLinkRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        RiRecord riRecord = receivingDAO.getRiRecord(request.getBusinessUnit(), request.getRisn(), null);

        DmRepository dmRepository = dmDocumentDAO.getDmRepository(request.getDmDocument().getBusinessUnit(),
                request.getDmDocument().getDmrsn());
        byte [] bytes = dmRepository.getDocument().getBytes(1l, (int)dmRepository.getDocument().length());

        AttachmentUpdateRequestDTO updateAttachReqDTO = getDefaultAttachmentRequestDTOForRi(request.getBusinessUnit());
        updateAttachReqDTO.setAttachmentGrp(riRecord.getAttachmentGrp());
        updateAttachReqDTO.setFilename(dmRepository.getFilename());
        String storeFileTFflag = "F";
        if(bytes != null && bytes.length > 0) {
            storeFileTFflag = "T";
        }
        updateAttachReqDTO.setStoreFile(storeFileTFflag);
        updateAttachReqDTO.setAttachment(bytes);
        updateAttachReqDTO.setBusinessUnit(dmRepository.getBusinessUnit());
        updateAttachReqDTO.setDmsn(request.getDmDocument().getDmsn());
        updateAttachReqDTO.setDmsnBusinessUnit(request.getDmDocument().getBusinessUnit());
        updateAttachReqDTO.setDocRev(request.getDmDocument().getDocRev());
        AttachmentResponseDTO attachmentResponse = attachmentsDAO.updateAttachment(updateAttachReqDTO);
        riRecord.setRevision(riRecord.getRevision() + 1);
        riRecord.setWhoModified(userInfo.getLoginId());
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        riRecord.setDateModified(currentDBDate);
        riRecord.setAttachmentGrp(attachmentResponse.getAttachmentGrp());
        receivingDAO.saveRiRecord(riRecord);
        return response;
    }

    public AttachmentUpdateRequestDTO getDefaultAttachmentRequestDTOForRi(String businessUnit) {
        AttachmentUpdateRequestDTO request = new AttachmentUpdateRequestDTO();
        request.setModuleType("RI");
        request.setUpdateKind(UpdateKind.Insert);
        request.setAtRev(0);
        request.setAtSn(0);
        request.setBusinessUnit(businessUnit);
        request.setStoreDoc("T");
        request.setProprietary("F");
        request.setDocViewed("F");
        request.setrStatus("A");
        request.setReuseAttachGrp(false);
        request.setLoginId(userInfo.getLoginId());
        return request;
    }

    public DmTypeExt getDefaultDmTypeExt(DmType dmType) {
        DmTypeExt ext = new DmTypeExt();
        ext.setDmType(dmType);
        ext.setBusinessUnit(dmType.getBusinessUnit());
        ext.setDmTypePk(dmType.getDmTypePk());
        ext.setDmTypeCode(dmType.getDmTypeCode());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(dmType.getBusinessUnit());
        ext.setUseEmailForDm(gBusinessUnit.getUseEmailForDm());
        return ext;
    }
    public boolean isProgramCodeDenied(DmDocumentManagementRequestDTO req) throws SQLException {
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        String loginId = userInfo.getLoginId();
        String programCodeAccess = programAccess.getProgramCodeAccess(busUnit, loginId);
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        if (!isNullorEmpty(loginId) && !isNullorEmpty(programCodeAccess) && !isNull(busUnit)
                && busUnit.getgBusinessUnitExt() != null && "T".equals(busUnit.getgBusinessUnitExt().getActivateAcByProgCode())) {
            GProgramCode programCodeDenied = programDAO.getProgramCodeDenied(programCodeAccess,loginId,req.getBusinessUnit(),req.getProgramCode(),businessUnitList);
            if (!isNull(programCodeDenied)) {
                return true;
            }
        }
        return false;
    }

    public String validateTaskPlanCompleted(DmDocument dmDocument, String state) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(dmDocument.getBusinessUnit());
        List<GTaskPlan> taskPlanList = dmTaskCodeDAO.dmTaskPlanList(dmDocument.getDmsn(), businessUnitList);
        if("T".equals(dmDocument.getDetailTaskPlanReq())) {
            for (GTaskPlan task : taskPlanList) {
                if (task.getDateVerified() == null && "P".equals(task.getTaskCompletion()) && "WE".equals(state)) {
                    return "THE_DOCUMENT_HAS_PRE_APPROVAL_TASKS_INCOMPLETE";
                } else if (task.getDateVerified() == null && "WR".equals(state)) {
                    //All Tasks need to be complete
                    return "THE_DOCUMENT_HAS_TASKS_INCOMPLETE";
                }
            }
        }
        return null;
    }

    public void deleteDmTypeRelations(String dmTypeCode, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        dmTypeDAO.deleteDmTypeRelations(businessUnitList, dmTypeCode, "dmTypeCode", DmTypeToAprovals.class);
        dmTypeDAO.deleteDmTypeRelations(businessUnitList, dmTypeCode, "dmTypeCode", DmTypeToCatRel.class);
        dmTypeDAO.deleteDmTypeRelations(businessUnitList, dmTypeCode, "dmTypeCode", GSecToDmType.class);
    }

    public List<DmNotifications> getDmRelNotificationList(List<DmNotifications> dmnotifications) {

        Set<DmNotifications> dmNotificationList = new LinkedHashSet<>();

        if(dmnotifications != null && dmnotifications.size() > 0){
            for(DmNotifications dm: dmnotifications){
                if(dm.getSupplier() != null && dm.getSiteCode() != null){
                    List<AcIdSupplierRel> acIdSupplierRelList = accessControlDAO.getLoginIdsForSupplier(dm.getSupplier(), dm.getSiteCode(), dm.getBusinessUnit());
                   if(acIdSupplierRelList != null && acIdSupplierRelList.size() > 0){
                       for(AcIdSupplierRel acIdSupplierRel: acIdSupplierRelList){
                           DmNotifications dmNotification = new DmNotifications(0, dm.getDmsn(), acIdSupplierRel.getLoginid() ,
                                   dm.getBusinessUnit(), 1L, null, null, null, dm.getDocRev(), null, "F", dm.getSupplier(), dm.getSiteCode(), null);
                           dmNotificationList.add(dmNotification);
                       }

                   }

                }else if(dm.getCustomer() != null){

                    List<AcIdsBum> acIdsBumList = accessControlDAO.getLoginIdsForRestrictedCustomer(dm.getCustomer(), dm.getBusinessUnit());
                    if(acIdsBumList != null && acIdsBumList.size() > 0){
                        for(AcIdsBum acIdBum: acIdsBumList){
                            DmNotifications dmNotification = new DmNotifications(0, dm.getDmsn(), acIdBum.getLoginid() ,
                                    dm.getBusinessUnit(), 1L, null, null, null, dm.getDocRev(), null, "F", null, null, acIdBum.getRestrictCustomer());
                            dmNotificationList.add(dmNotification);
                        }
                    }
                }
            }
        }

        List<DmNotifications> response = new ArrayList<>();
        response.addAll(dmNotificationList);
        return response;
    }

    public DmNotificationsListDTO getDmNotificationList(DmNotificationListRequestDTO req){

        DmNotificationsListDTO response = new DmNotificationsListDTO();
        response.setDmNotifications(dmDocumentDAO.getDmNotificationsList(req.getDocRev(), req.getBusinessUnit(), req.getDmsn()));

        return response;
    }

    public List<Long> getDmSnListToAcknowledge(DmDocumentRequestDTO req) {
        List<Long> dmSnListToAcknowledge = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        DmDocument dmDocument = dmDocumentDAO.getDmDocument(req.getBusinessUnit(), req.getDmsn());
        DmType dmType = dmDocumentDAO.getDmType(dmDocument.getDmTypeCode(), businessUnits);

        switch (req.getDmStatus()) {
            case "WE" -> {
                String validateWe = dmWeValidation(req, dmDocument, dmType);
                if ("NO_SECONDARY_DOCUMENT_ASSOICATED_WARN".equals(validateWe)) {
                    dmSnListToAcknowledge.add(dmDocument.getDmsn());
                }
            }
            case "WR" -> {
                List<DmChildDocsResponseDTO> validateWr = dmWrValidation(req, dmDocument);
                boolean childDocsReadyToRelease = (isNull(validateWr) || validateWr.isEmpty());
                boolean softWarnWhenDocReviewed = (!isNullorEmpty(dmType.getFrequencyType()) && !isNull(dmType.getFrequencyNumber()) &&
                        "T".equals(dmType.getReqReviewScheduled()) && "M".equals(dmType.getAlwEditPeriodicReview()) &&
                        isNullorEmpty(req.getUseSystemCalculatedDate()) && !isNull(dmDocument.getDocReviewDate()));
                if (childDocsReadyToRelease && softWarnWhenDocReviewed) {
                    dmSnListToAcknowledge.add(dmDocument.getDmsn());
                }
            }
        }

        List<DmChildDocsResponseDTO> childDocs = dmDocumentDAO.getDmChildDocsList(dmDocument.getDmsn(),
                dmDocument.getBusinessUnit());
        for (DmChildDocsResponseDTO child : childDocs) {
            if ("T".equals(child.getOwnedByParent()) && child.getChildDmStatus().equals(req.getDmStatus())) {
                DmDocumentRequestDTO tempRequest = new DmDocumentRequestDTO(child.getBusinessUnit(),
                        child.getChildDmsn(), child.getChildDmStatus());
                List<Long> tempResponse = getDmSnListToAcknowledge(tempRequest);
                dmSnListToAcknowledge.addAll(tempResponse);
            }
        }

        return dmSnListToAcknowledge;
    }

    public DmWhereUsedResponseDTO getDmWhereUsedList(DmDocumentManagementRequestDTO req) {
        DmWhereUsedResponseDTO response = new DmWhereUsedResponseDTO();
        List<DmWhereUsed> dmWhereUsedList = dmDocumentDAO.getDmWhereUsedList(req.getBusinessUnit(), req.getDmsn());
        response.setDmWhereUsedList(dmWhereUsedList);
        return response;
    }

    @Transactional
    public BaseDTO updateDmWhereUsedList(DmWhereUsedRequestDTO req) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return updateDmWhereUsedList(req, session);
    }

    public BaseDTO updateDmWhereUsedList(DmWhereUsedRequestDTO req, Session session) throws SQLException {
        BaseDTO response = new BaseDTO();
        for (DmWhereUsedDTO dto: req.getDmWhereUsedDTOList()) {
            if (isNullorEmpty(dto.getWhereUsedModule())) {
                dto.setWhereUsedModule(dto.getModuleType());
            }
            List<AttachmentResponseDTO> currentDmAttachList;
            if (dto.getAttachmentGrp() > 0) {
                AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO(dto.getModuleType(), "A",
                        dto.getBusinessUnit(), dto.getAttachmentGrp(), true);
                currentDmAttachList = attachmentsDAO.getAttachmentList(session, attachmentRequestDTO);
            } else {
                currentDmAttachList = new ArrayList<>();
            }
            List<AttachmentResponseDTO> previousDmAttachList;
            if ( dto.getPrevAttachGrp() > 0) {
                AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO(dto.getModuleType(), "A",
                        dto.getBusinessUnit(), dto.getPrevAttachGrp(), true);
                previousDmAttachList = attachmentsDAO.getAttachmentList(session, attachmentRequestDTO);
            } else {
                previousDmAttachList = new ArrayList<>();
            }

//            If multiple DMs are removed before saving data, we cannot identify all removed attachments using the current attachmentGrp.
//            To identify all removed attachments, we need to use the previous attachmentGrp.
            List<DmWhereUsed> prevDmWhereUsedList = new ArrayList<>();
            if (dto.getPrevAttachGrp() > 0) {
                prevDmWhereUsedList = dmDocumentDAO.getDmWhereUsedList(0, dto.getPrevAttachGrp(),
                        dto.getModuleType(), dto.getBusinessUnit(), session);
                List<DmWhereUsed> removedDmAttachList = prevDmWhereUsedList.stream().filter(prevDmWhereUsed ->
                                currentDmAttachList.stream().noneMatch(att -> att.getAtSn() == prevDmWhereUsed.getAtSn())).toList();
                for (DmWhereUsed dmWhereUsed: removedDmAttachList) {
                    attachmentsDAO.deleteObject(dmWhereUsed, session);
                }
            }

            for (AttachmentResponseDTO att: currentDmAttachList) {
                AttachmentResponseDTO prevAttach;
                boolean isSaveUpdateRequired = false;
                if (dto.getPrevAttachGrp() > 0) {
                    isSaveUpdateRequired = previousDmAttachList.stream()
                            .noneMatch(prevAtt -> prevAtt.getAtSn() == att.getAtSn() && prevAtt.getAtRev() == att.getAtRev());
                    if (!isSaveUpdateRequired) {
                        continue;
                    }
                }
                List<DmWhereUsed> dmWhereUsedList = dmDocumentDAO.getDmWhereUsedList(att.getAtSn(), 0,
                        dto.getModuleType(), dto.getBusinessUnit(), session);
                DmWhereUsed dmWhereUsed = new DmWhereUsed();
                if (!isNull(dmWhereUsedList) && !dmWhereUsedList.isEmpty()) {
                    dmWhereUsed = dmWhereUsedList.get(0);
                }
                PropertyHelper.copyProperties(dto, dmWhereUsed, new String[]{"dmWhereUsedPk"});
                PropertyHelper.copyProperties(att, dmWhereUsed);

                dmWhereUsed.setDateRevised(dateUtils.getCurrentUTCDate());
                dmWhereUsed.setRevisedBy(userInfo.getLoginId());
                dmWhereUsed.setLinked(att.getStoreDoc());
                dmWhereUsed.setOriginatingBusinessUnit(att.getDmsnBusinessUnit());
                attachmentsDAO.saveOrUpdate(session, dmWhereUsed);
            }
        }
        return response;
    }

    public BaseDTO applyDmWhereUsedChanges(DmWhereUsedChangeRequestDTO req) {
        BaseDTO response = new BaseDTO();
        List<DmWhereUsed> dmWhereUsedList = dmDocumentDAO.getDmWhereUsedList(req);
        for (DmWhereUsed dmWhereUsed: dmWhereUsedList) {
            PropertyHelper.copyProperties(req, dmWhereUsed);
            dmWhereUsed.setDateRevised(dateUtils.getCurrentUTCDate());
            dmWhereUsed.setRevisedBy(userInfo.getLoginId());
            attachmentsDAO.saveOrUpdate(dmWhereUsed);
        }
        return response;
    }

    public List<DmDocumentResultDTO> filterVoidDocuments(List<DmDocumentResultDTO> dmRecordsWithPartNumbers){
        List<DmDocumentResultDTO> voidDocumentList =  new ArrayList<>();
        for (DmDocumentResultDTO dmRecordsWithPartNumber : dmRecordsWithPartNumbers) {
            // A document can have multiple revisions in DM_DOCUMENT, so re-fetching it by
            // (dmsn, businessUnit) alone via getDmDocument() throws NonUniqueResultException
            // ("Query did not return a unique result") on a blank DM Viewer query that returns
            // multi-revision documents. The result record already carries its DM_STATUS, so use
            // it directly to detect voided documents instead of re-querying the database.
            if ("VD".equals(dmRecordsWithPartNumber.getDmStatus())) {
                voidDocumentList.add(dmRecordsWithPartNumber);
            }
        }
        return voidDocumentList;
    }
}
