// LINT_TAG 54B9916BB7D2569EF7E8C874BCB699AFC7F102BA42A59762A9B00CA13ED8365A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AmAuditToComm;
import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;
import com.tiptech.tipqadatamodel.domain.AmAuditToPgrp;
import com.tiptech.tipqadatamodel.domain.AmAuditToPn;
import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.domain.AmCommCrit;
import com.tiptech.tipqadatamodel.domain.AmCommToCrit;
import com.tiptech.tipqadatamodel.domain.AmCriteria;
import com.tiptech.tipqadatamodel.domain.AmMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.AmObjComments;
import com.tiptech.tipqadatamodel.domain.AmPfCodes;
import com.tiptech.tipqadatamodel.domain.AmPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.AmProcessToCrit;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmResultHist;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.AmTypeExt;
import com.tiptech.tipqadatamodel.domain.AmTypeToPfCodeRel;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.AmCommonCriteriaHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmEscalationDTO;
import com.tiptech.tipqadatamodel.dto.AmSpecificCriteriaHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeFindFormResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCaTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCaTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritAuditListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritAuditListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToPfCodeRelDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToPfCodeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToPfCodeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditCriteriaDropDownInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditListResultDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommCritSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeRelationDTO;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMAttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmProccessCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmProccessCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetAmSpecificCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmSpecificCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetAuditSpecificCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PassFailCodesDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SaveAmTypeToPfCodeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCaTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCommCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.ViewableAuditTypeListRequestDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.AmApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.AmApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.AmAuditToCommCodeTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToCommSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartGroupSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumberSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPgrpTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcessCodeSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmCommToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmDeleteScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmEscalationListRequestDTO;
import com.tiptech.tipqaservices.dto.AmEscalationListResponseDTO;
import com.tiptech.tipqaservices.dto.AmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.AmPartGroupToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesResponseDTO;
import com.tiptech.tipqaservices.dto.AmProcessToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPwadminDTO;
import com.tiptech.tipqaservices.dto.AmReactivateScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmRecordAndDescriptionDTO;
import com.tiptech.tipqaservices.dto.AmResultCriteriaDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AmTypeDTO;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.AuditInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.AuditListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditResultAddRequestDTO;
import com.tiptech.tipqaservices.dto.AuditSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AuditSchedulingQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateAuditRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.DeleteBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.GOperationStatusDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesResponseDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupForAMRequestDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditResponseDTO;
import com.tiptech.tipqaservices.dto.SaveAuditRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UpdateBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.ValidationResponse;
import com.tiptech.tipqaservices.error.OptimisticLockException;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.DebugUtility;
import com.tiptech.tipqaservices.util.OptimisticLockUtil;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StaleObjectStateException;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.net.UnknownHostException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */

@Service(value = "AuditService")
@Scope("singleton")
public class AuditService {

    final static Logger logger = LogManager.getLogger(AuditService.class);

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private AuditDAO auditDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private CriteriaDAO criteriaDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private EmailService emailService;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private FactoryService factoryService;

    @Autowired
    private FracasIdentifierService fracasIdentifierService;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private GProcessCodesDAO gprocessCodesDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private LocationDAO locationDAO;

    @Autowired
    private LocationService locationServiceService;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SrSetupDAO srSetupDAO;

    @Autowired
    private SupplierMasterDAO supplierMasterDAO;

    @Autowired
    private TransactionManagementService transactionManagementService;

    @Autowired
    private UserDAO userDao;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private ZGlobalIdDAO zGlobalIdDAO;

    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;

    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;

    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDao;

    @Autowired
    private UserService userService;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    private TipPopupMapUtilService tipPopupMapUtilService;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private UiLayoutService uiLayoutService;

    public AuditIdentificationResponseDTO getAuditIdentification(AuditIdentificationRequestDTO req) throws Exception{
        return getAuditIdentification(req, false);
    }

    public AuditIdentificationResponseDTO getAuditIdentification(AuditIdentificationRequestDTO req, Boolean checkForValidation) throws Exception{

        AuditIdentificationResponseDTO  response = new AuditIdentificationResponseDTO();

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(req.getBusinessUnit());
        businessUnits.add(gBusinessUnit.getParentBu());

        AmRecordAndDescriptionDTO mainRecord = null;
        Object[] temp =  null;
        if(checkForValidation) {
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            String cond = projectAccess.createProjectSQL("AM_RECORD.PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
            qOptions.getCriteria().add(cond);

            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> auditTypesToView = allowDenyMap.get("AMTypesView");
            if (auditTypesToView == null || auditTypesToView.isEmpty()) {
                response.setMessage("AM_DOC_CAN_NOT_BE_VIEWED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            temp = auditDAO.getAuditIdentification(req.getAmSn(), req.getBusinessUnit(), true,
                    userInfo.getSuppliers(), qOptions, userInfo.getRestrictCustomer(), auditTypesToView, businessUnitList);
        } else {
            temp = auditDAO.getAuditIdentification(req.getAmSn(),req.getBusinessUnit(), businessUnitList);
        }
        mainRecord = setDataIntoAuditIdentificationDTO(temp);

        if(checkForValidation) {
            boolean isAllowedToView = true;

            List<String> partNumbers = auditDAO.getPartsByAudit(mainRecord.getAmsn(), mainRecord.getBusinessUnit());
            if (partNumbers.size() > 0) {
                for (String partNumber : partNumbers) {
                    if (isAllowedToView && exportLicenseSvc.exportRestricted(partNumber, "", Boolean.TRUE)) {
                        isAllowedToView = false;
                    }
                }
            }
            boolean hasSite = utilService.hasSupplierSiteCodeAccess(mainRecord.getSupplier(), mainRecord.getSiteCode());

            if (!isAllowedToView || !hasSite || temp == null) {
                response.setMessage("AM_DOC_CAN_NOT_BE_VIEWED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        if (!isNullorEmpty(mainRecord.getCustomerNumber())) {
            GCustomer customerRecord = customerDAO.getCustomerRecord(mainRecord.getCustomerNumber(), businessUnits);
            if (customerRecord != null) {
                mainRecord.setCustomerName(customerRecord.getCustomerName());
            }
        }

        response.setAmRecord(mainRecord);
        long objCommentMtsn = (long)mainRecord.getObjCommentMtsn();
        MemoRequestDTO memoRequestDTO =  new MemoRequestDTO();
        memoRequestDTO.setBusinessUnit(req.getBusinessUnit());
        memoRequestDTO.setMtsn(objCommentMtsn);
        MemoResponseDTO memoResponse = getMemoText(memoRequestDTO, false);
        response.setObjCommentText(memoResponse.getText());
        AmType amTypeRecord = new AmType();
        if(req.getAuditTypeCode() != null){
            amTypeRecord  = auditDAO.getAmType(req.getAuditTypeCode(), req.getAuditTypeRev(), businessUnits);
        }else{
            amTypeRecord  = auditDAO.getAmType(mainRecord.getAuditType(), mainRecord.getAuditTypeRev(), businessUnits);
        }
        response.setAmType(amTypeRecord);
        if (amTypeRecord != null) {
            response.setPartGroupTabVisible("T".equals(amTypeRecord.getShowTabPartGroup()));
            response.setCommCodeTabVisible("T".equals(amTypeRecord.getShowTabCommCode()));
            response.setProcCodeTabVisible("T".equals(amTypeRecord.getShowTabProcessCode()));
            response.setPartNumTabVisible("T".equals(amTypeRecord.getShowTabPartNumber()));
        }
        if( response.getPartGroupTabVisible() != null && response.getPartGroupTabVisible() ){
            List<AmAuditToPgrpTabDTO> pgrpTabDataList = null;
            List<Object[]> tempPgrpTabDataList =  auditDAO.getAmAuditToPgrpTab(req.getAmSn(), req.getBusinessUnit());
            pgrpTabDataList = loadDataIntoPgrpTabDTO(tempPgrpTabDataList);
            response.setAmAuditToPgrpTabDTO(pgrpTabDataList);
        }

        if( response.getCommCodeTabVisible() != null && response.getCommCodeTabVisible() ){
            List<AmAuditToCommCodeTabDTO> commCodeTabDataList = null;
            List<Object[]> tempCommCodeTabDataList =  auditDAO.getAmAuditToCommCodeTab(req.getAmSn(), req.getBusinessUnit());
            commCodeTabDataList = loadDataIntoCommCodeTabDTO(tempCommCodeTabDataList);
            response.setAmAuditToCommCodeTabDTO(commCodeTabDataList);
        }

        if( response.getPartNumTabVisible() != null && response.getPartNumTabVisible() ){
            List<AmAuditToPartNumTabDTO> partNumTabDataList = null;
            List<Object[]> tempPartNumTabDataList =  auditDAO.getAmAuditToPartNumTab(req.getAmSn(), req.getBusinessUnit());
            partNumTabDataList = loadDataIntoPartNumTabDTO(tempPartNumTabDataList);
            response.setAmAuditToPartNumTabDTO(partNumTabDataList);
        }

        if( response.getProcCodeTabVisible() != null && response.getProcCodeTabVisible() ){
            List<AmAuditToProcTabDTO> procCodeTabDataList = null;
            List<Object[]> tempProcCodeTabDataList =  auditDAO.getAmAuditToProcTab(req.getAmSn(), req.getBusinessUnit());
            procCodeTabDataList = loadDataIntoProcCodeTabDTO(tempProcCodeTabDataList);
            response.setAmAuditToProcTabDTO(procCodeTabDataList);
        }

        BaseRequestDTO baseRequestDTO = new BaseRequestDTO();
        baseRequestDTO.setrStatus("A");
        baseRequestDTO.setBusinessUnit(req.getBusinessUnit());
        FracasIdentifierListResponseDTO fracasResponseDTO = fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(baseRequestDTO);
        response.setFracasIdentifierList(fracasResponseDTO.getFracasIdentifierStringList());

        //Do not lock if audit is readonly
//        if(req.isLockRecord()){
//            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(req.getAmSn(), "AM", req.getLoginId(), req.getBusinessUnit(), false);
//            if (!lockResponse.isSuccess()) {
//                response.setMessage(lockResponse.getMessage());
//                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            }
//        }

        return response;
    }

    public List<AmMarineLocationPopup> getAmMarineLocationData(AmRecord amRecord) throws IllegalAccessException, InvocationTargetException, SQLException, Exception {
        TipPopupRequestDTO tipPopupRequestDTO =  new TipPopupRequestDTO(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue()
                ,amRecord.getAmsn(), null, true, amRecord.getBusinessUnit());
       List<AmMarineLocationPopup> amMarineLocationPopupList = codeMaintenanceUtilDAO.getTipPopupData(AmMarineLocationPopup.class,
                tipPopupMapUtilService.getCommonCaPopupDataFetchMap(tipPopupRequestDTO),
                "amsn", tipPopupRequestDTO.getModuleSn());
        return amMarineLocationPopupList;
    }

    public CreateOrUpdateAuditRequestDTO createOrUpdateAudit(CreateOrUpdateAuditRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        CreateOrUpdateAuditRequestDTO request = req;
        boolean isCompleting = false;
        if(!isNullorEmpty(request.getAmRecord().getAuditType())){
            AmRecord amRecord = null;
            AmRecord oldAmRecord = null;
            long amRecordPk = 0;
            if(request.isIsAuditUpdating()){
                amRecord = auditDAO.getAmRecord(request.getAmRecord().getAmsn(), userInfo.getBusinessUnit());
                if(amRecord == null){
                    req.setMessage("AUDIT_NOT_FOUND");
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }else{
//                    String[] excludedProperties = {"amRecordPk","whoModified","dateModified","revision"};
//                    boolean canSave = (PropertyHelper.isModified(amRecord, req.getAmRecord(), false, excludedProperties));
//                    if(!canSave){
//                        return req;
//                    }
                    if("C".equals(request.getAmRecord().getAuditStatus()) && !"C".equals(amRecord.getAuditStatus())){
                        List<AmMarineLocationPopup> amMarineLocationPopupList = getAmMarineLocationData(request.getAmRecord());
                        List<String> businessUnits = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
                        AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), businessUnits);
                        if ("M".equals(amType.getTypeCostPopup()) && "T".equals(amType.getPopupComplete()) && amMarineLocationPopupList.size() == 0) {
                            req.setMessage("POPUP_MUST_COMPELETE_BEFORE_COMPLETION");
                            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            return req;
                        }
                        request.getAmRecord().setDateCompleted(dateUtils.getCurrentUTCDate());
                        isCompleting = true;
                    }
                    oldAmRecord = new AmRecord();
                    BeanUtils.copyProperties(amRecord, oldAmRecord);
                    amRecordPk = amRecord.getAmRecordPk();
                    request.getAmRecord().setRevision((amRecord.getRevision()+1));
                }
            }else if(request.isIsAuditCreating()){
                amRecord = new AmRecord();
            }
            if(isNullorEmpty(request.getMessage())){
                BeanUtils.copyProperties(request.getAmRecord(), amRecord, PropertyHelper.getNullPropertyNames(request.getAmRecord()));
                List<String> businessUnits = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
                // If audit is being created, use latest revision; otherwise keep existing revision
                Long auditTypeRev = request.isIsAuditCreating() ? 0L : amRecord.getAuditTypeRev();
                AmType amType = auditDAO.getAmType(amRecord.getAuditType(), auditTypeRev, businessUnits);
                if(amType != null && amType.getTypeRev() != amRecord.getAuditTypeRev()){
                    amRecord.setAuditTypeRev(amType.getTypeRev());
                }
                String  validationResp = "";
                if (!req.isIsCreatingScheduleAudit()) {
                    validationResp = this.isValidated(amRecord, amType, businessUnits, req.isUserAcceptedAllWarnings());
                }

                if(validationResp.isEmpty()){
                    if(amRecordPk != 0){
                        amRecord.setAmRecordPk(amRecordPk);
                    }
                    amRecord.setDateModified(dateUtils.getCurrentUTCDate());
                    if(isNull(amRecord.getWhoModified()) || !request.isIsAuditCreating() || !"system".equals(amRecord.getWhoModified())) {
                        amRecord.setWhoModified(userInfo.getLoginId());
                    }
                    if(!isNullorEmpty(amRecord.getIsTextRevised()) && amRecord.getIsTextRevised().equalsIgnoreCase("T")){
                        amRecord.setObjCommentMtsn(memoService.saveMemo("AM", amRecord.getBusinessUnit(), amRecord.getObjCommentText(), amRecord.getObjCommentMtsn()));
                    }
                    if(!isNullorEmpty(amRecord.getIsAuditRemarkTextRevised()) && amRecord.getIsAuditRemarkTextRevised().equalsIgnoreCase("T")){
                        amRecord.setInspMtsn(memoService.saveMemo("AM", amRecord.getBusinessUnit(), amRecord.getAuditRemarksText(), amRecord.getInspMtsn()));
                    }
                    amRecord.setIsTextRevised("F");
                    if(request.isIsAuditCreating()){
                        this.initializeAuditRecord(req, amRecord);
                        if ("C".equals(amRecord.getAuditStatus()) || isNullorEmpty(amRecord.getAssignedTo())) {
                            clearEscalationFields(amRecord);
                        } else if (shouldUpdateEscalationFields(amRecord, null, amType)) {
                            setAmRecordEscalationFields(amRecord, amType);
                        }
                        updateAmRecordWithOptimisticLock(amRecord, true);
                        if(!isNull(amRecord.getAmsn()) && (amRecord.getAmsn() != 0)){
                            saveAttachedCodesList(req, amRecord);
                        }
                    }
                    else if(request.isIsAuditUpdating()){
                        if ("C".equals(amRecord.getAuditStatus()) || isNullorEmpty(amRecord.getAssignedTo())) {
                            clearEscalationFields(amRecord);
                        } else if (shouldUpdateEscalationFields(amRecord, oldAmRecord, amType)) {
                            setAmRecordEscalationFields(amRecord, amType);
                        }
                        updateAmRecordWithOptimisticLock(amRecord, false);
                    }

                    if(isCompleting){
                        updateSmPerAudit(amRecord, amType, amRecord.getSupplier(), amRecord.getSiteCode(), businessUnits);
                    }

                    req.setAmRecord(amRecord);
                    AuditIdentificationRequestDTO identificationRequestDTO = new AuditIdentificationRequestDTO();
                    identificationRequestDTO.setAmSn(amRecord.getAmsn());
                    identificationRequestDTO.setAuditTypeCode(amRecord.getAuditType());
                    identificationRequestDTO.setAuditTypeRev(amRecord.getAuditTypeRev());
                    identificationRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                    identificationRequestDTO.setLockRecord(true);
                    identificationRequestDTO.setLoginId(userInfo.getLoginId());
                    AuditIdentificationResponseDTO identificationData = getAuditIdentification(identificationRequestDTO);
                    request.setAuditIdentificationData(identificationData);
                    request.getAuditIdentificationData().getAmRecord().setIsAuditViewOnly(req.getAmRecord().isIsAuditViewOnly());
                }else{
                    req.setMessage(validationResp);
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            }
        }else{
            req.setMessage(PropertyUtil.getString("AM_TYPE_CAN_NOT_BE_LEFT_BLANK"));
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return req;
    }

    private String isValidated(AmRecord amRecord, AmType amType, List<String> businessUnits, boolean userAcceptedWarnings) throws Exception {
        ResultAndMessage resultPair;
        List<ValidationResponse> fails = new ArrayList<>();
        String businessUnit = amRecord.getBusinessUnit();
        ValidationType validation = ValidationType.Off;

        List<String> screensForUILayout = new ArrayList<>();
        screensForUILayout.add("auditIdentification");
        screensForUILayout.add("auditResult");
        List<String> hiddenElementList = uiLayoutService.getAdminDrawerViewElementsId(amType.getAuditTypeCode(), amType.getTypeRev(), businessUnit, screensForUILayout, "adminDrawerView");

        validation = ValidationType.fromString(hiddenElementList.contains("programCode")? "O" : amType.getProgramValidate());
        resultPair = validationService.validateProgram(amRecord.getProgramCode(), businessUnit, validation, "F", "", "F", amRecord.getProject());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("PROGRAM_CODE", validation.getText(), amRecord.getProgramCode()));
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerNumber")? "O" : amType.getCustomerValidate());
        resultPair = validationService.validateCustomer(amRecord.getCustomerNumber(), businessUnits, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("CUSTOMER", validation.getText(), amRecord.getProgramCode()));
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        validation = ValidationType.fromString(hiddenElementList.contains("fracasIdentifier")? "O" : amType.getFracasValidate());
        resultPair = validationService.validateFracasIdentifier(amRecord.getFracasIdentifier(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("FRACAS_IDENTIFIER", validation.getText(), null));
        }

        validation = ValidationType.fromString(hiddenElementList.contains("customerName")? "O" : amType.getCustomerNameValidate());
        resultPair = validationService.validateCustomerName(amRecord.getCustomerNumber(), amRecord.getCustomerName(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("CUSTOMER_NAME", validation.getText(), null));
        }

        validation = ValidationType.fromString(hiddenElementList.contains("location")? "O" : amType.getLocationValidate());
        resultPair = validationService.validateLocation(amRecord.getLocation(), businessUnit, validation, EnumTypes.MODULE_NAME.AM, "F", null);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("LOCATION_CODE", validation.getText(), amRecord.getLocation()));
        }

        validation = ValidationType.fromString(hiddenElementList.contains("factoryCode")? "O" : amType.getFactoryValidate());
        resultPair = validationService.validateFactory(amRecord.getFactoryCode(), businessUnit, validation, EnumTypes.MODULE_NAME.AM);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("FACTORY_CODE", validation.getText(), amRecord.getFactoryCode()));
        }

        validation = ValidationType.fromString(hiddenElementList.contains("supplier")? "O" : amType.getSupplierValidate());
        resultPair = validationService.validateSupplier(amRecord.getSupplier(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("SUPPLIER", validation.getText(), null));
        }

        validation = ValidationType.fromString(hiddenElementList.contains("supplier")? "O" : amType.getSiteCodeValidate());
        resultPair = validationService.validateSupplierSite(amRecord.getSiteCode(), businessUnit, validation, amRecord.getSupplier());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("SITE_CODE", validation.getText(), null));
        }

        validation = ValidationType.fromString(hiddenElementList.contains("project")? "O" : amType.getProjectValidate());
        resultPair = validationService.validateProject(amRecord.getProject(), businessUnit, validation, "F", amRecord.getProgramCode());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("PROJECT", validation.getText(), amRecord.getProgramCode()));
        }


        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private void updateSmPerAudit(AmRecord amRecord, AmType amType, String supplier, String siteCode, List<String> buList) {
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit( amRecord.getBusinessUnit() );
        if("F".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
            siteCode = gBusinessUnit.getDefaultSiteCode();
        }
        //check for supplier
        GVendorSites smRecord = gVendorSitesDAO.getVendorDetails( amRecord.getBusinessUnit(), siteCode, supplier );
        if(isNull(smRecord)){
            return;
        }

        //update survey result tab
        if("A".equals(amType.getVUpdateResults())){
            GVendorSurvey smSurvey = gVendorSurveyDAO.getSurveyRecord( amRecord.getBusinessUnit(), smRecord.getVNumber(), smRecord.getSiteCode() );
            if(isNull(smSurvey) || isNullorEmpty(smSurvey.getSupplier())){
                smSurvey = new GVendorSurvey(smRecord.getVNumber(), smRecord.getSiteCode(), amRecord.getBusinessUnit(), "F", 0, "F");
            }
            smSurvey.setAmsn(amRecord.getAmsn());
            smSurvey.setPcntMaxWeighted(amRecord.getPcntMaxWeighted());
            smSurvey.setPcntPassed(amRecord.getPcntPassed());
            smSurvey.setSurveyLast(amRecord.getDateCompleted());
            smSurvey.setSurveyNext(amRecord.getScheduledDate());
            smSurvey.setSurveyType(amRecord.getAuditType());
            if(!isNullorEmpty(amType.getFreqType()) && amType.getFreqNumber() != null) {
                smSurvey.setSurveyReq("Y");
            } else {
                smSurvey.setSurveyReq("N");
            }

            smSurvey.setSurveyBy(amRecord.getAuditPerformedBy());
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(smSurvey.getSupplier(), smSurvey.getBusinessUnit());
            gVendorSurveyDAO.createOrUpdateVendorSurvey(smSurvey, latestSupplierRevision);
        }

        //insert status update
        if(amType.getVPercentage() != null && !isNullorEmpty(amType.getVHiRating()) && !isNullorEmpty(amType.getVLowRating()) && amType.getVPercentage() != null) {
            SrStatChange srStat = new SrStatChange(smRecord.getVNumber(), amRecord.getDateCompleted(), amRecord.getAuditPerformedBy(), amRecord.getBusinessUnit(), smRecord.getSiteCode());
            if( amRecord.getPcntPassed() != null && (amRecord.getPcntPassed().compareTo(amType.getVPercentage()) == 0 || amRecord.getPcntPassed().compareTo(amType.getVPercentage()) == 1) ){
                srStat.setSupplierStatus(amType.getVHiRating());
                srStat.setCReason("Successful Audit Completion Audit #" + amRecord.getAmsn());
            } else {
                srStat.setSupplierStatus(amType.getVLowRating());
                srStat.setCReason("Unsuccessful Audit Completion Audit #" + amRecord.getAmsn());
            }
            SrValidStatus validStatus = supplierStatusCodesDao.getSupplierStatusCode(srStat.getSupplierStatus(), srStat.getBusinessUnit());
            if(isNull(validStatus)){
                return;
            }
            srStat.setNewStatus(validStatus.getStatusCode());
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(smRecord.getVNumber(), smRecord.getBusinessUnit());
            supplierStatusCodesDao.createOrUpdateSupplierStatus(srStat, latestSupplierRevision);

            //child records
            GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(smRecord.getBusinessUnit());
            if("T".equals(bu.getIncludeChildSuppliers())){
                List<GVendor> childList = gVendorDAO.getGVendorListPerParent(supplier, buList);
                for(GVendor ven : childList) {
                    updateSmPerAudit(amRecord, amType, ven.getVNumber(), siteCode, buList);
                }
            }

        }

    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        boolean fail = (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }

    private void initializeAuditRecord(CreateOrUpdateAuditRequestDTO request, AmRecord amRecord){
        if(request.isIsAuditCreating()){
            amRecord.setRevision(1);
            amRecord.setAssigneeNotified("F");
            amRecord.setAttachmentGrp(0);
            amRecord.setAuditedNotified("F");
            amRecord.setAuditApproved("F");
            amRecord.setRStatus("A");
            String assignedTo = isNullorEmpty(request.getAmRecord().getAssignedTo()) ? userInfo.getLoginId() : request.getAmRecord().getAssignedTo() ;
            amRecord.setAssignedTo(assignedTo);
        }
    }

    private void saveAttachedCodesList(CreateOrUpdateAuditRequestDTO request, AmRecord amRecord) throws SQLException{
        if(!isNull(request.getAmAuditToCommList()) && !request.getAmAuditToCommList().isEmpty()){
            AmAuditToCommSaveOrDeleteRequestDTO commCodeDTO = new AmAuditToCommSaveOrDeleteRequestDTO();
            commCodeDTO.setAmAuditToCommList(request.getAmAuditToCommList());
            commCodeDTO.setAmsn(amRecord.getAmsn());
            saveAmAuditToComm(commCodeDTO);
        }
        if(!isNull(request.getAmAuditToPartGrp()) && !request.getAmAuditToPartGrp().isEmpty()){
            AmAuditToPartGroupSaveOrDeleteRequestDTO partGrpDTO = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
            partGrpDTO.setAmAuditToPartGrp(request.getAmAuditToPartGrp());
            partGrpDTO.setAmsn(amRecord.getAmsn());
            saveAmAuditToPartGroup(partGrpDTO);
        }
        if(!isNull(request.getAmAuditToPnList()) && !request.getAmAuditToPnList().isEmpty()){
            AmAuditToPartNumberSaveOrDeleteRequestDTO partNumberDTO = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
            partNumberDTO.setAmAuditToPnList(request.getAmAuditToPnList());
            partNumberDTO.setAmsn(amRecord.getAmsn());
            saveAmAuditToPartNumber(partNumberDTO);
        }
        if(!isNull(request.getAmAuditToProcessCode()) && !request.getAmAuditToProcessCode().isEmpty()){
            AmAuditToProcessCodeSaveOrDeleteRequestDTO procCodeDTO = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
            procCodeDTO.setAmAuditToProcessCode(request.getAmAuditToProcessCode());
            procCodeDTO.setAmsn(amRecord.getAmsn());
            saveAmAuditToProcessCode(procCodeDTO);
        }
    }

    public MemoResponseDTO getMemoText(MemoRequestDTO memoRequestDTO, boolean useHistory) {
        memoRequestDTO.setrStatus("A");
        memoRequestDTO.setModuleType("AM");
        MemoResponseDTO memoResponse = new MemoResponseDTO();
        if (!isNull(memoRequestDTO.getMtsn()) && memoRequestDTO.getMtsn() != 0) {
            if(!useHistory) {
                memoResponse = memoService.getMemoText(memoRequestDTO, memoRequestDTO.getBusinessUnit(), false);
                if(memoResponse.getMtsn() == 0 || isNullorEmpty(memoResponse.getText().trim()) || isNullorEmpty(memoResponse.getText().trim())){
                    memoResponse = memoService.getMemoText(memoRequestDTO, memoRequestDTO.getBusinessUnit(), true);
                }
            } else {
                memoResponse = memoService.getMemoText(memoRequestDTO, memoRequestDTO.getBusinessUnit(), true);
            }
            memoResponse.setText(memoResponse.getText());
        }
        return memoResponse;
    }

    public void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();

        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
                case "SHAND_COMMON_CRIT":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN AM_RESULT ")) {
                        String join = "LEFT JOIN AM_RESULT ON AM_RESULT.AMSN = AM_RECORD.AMSN AND AM_RESULT.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_SPECIFIC_CRIT":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN AM_RESULT ")) {
                        String join = "LEFT JOIN AM_RESULT ON AM_RESULT.AMSN = AM_RECORD.AMSN AND AM_RESULT.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    // specialHandling method From utilService may be used instead of this method
    public void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            critIdx++;
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if(!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            List<String> arrList = new ArrayList<>();
            String key;
            switch(crit) {
                case "SHAND_COMMON_CRIT":
                    arrList.add("I"); // Inserted
                    arrList.add("P"); // Process Code
                    arrList.add("G"); // Part Group
                    arrList.add("C"); // Commodity
                    arrList.add("A"); // Audit Type
                    key = "SPECLIST" + Integer.toString(specIdx);
                    qOptions.getLists().put(key, arrList);
                    sql.append( "(AM_RESULT.CRIT_TYPE IN ( :" + key + " ))");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_SPECIFIC_CRIT":
                    arrList.add("S"); // Specific
                    key = "SPECLIST" + Integer.toString(specIdx);
                    qOptions.getLists().put(key, arrList);
                    sql.append( "(AM_RESULT.CRIT_TYPE IN ( :" + key + " ))");
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if ( "AND".equals(curr.getRelation()) ) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if(specIdx > -1) {
            specialHandlingJoins(qOptions);
        }

    }

    public AuditListResponseDTO queryAuditList(QueryRequestDTO req) throws Throwable {
        AuditListResponseDTO response = new AuditListResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> auditTypesToView = allowDenyMap.get("AMTypesView");
        List<String> auditTypesToEdit = allowDenyMap.get("AMTypesEdit");
        if ( auditTypesToView == null || auditTypesToView.isEmpty() ) {
            throw new NullPointerException("No audit types are viewable");
        }

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());


        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }

        //Project access
        String cond = projectAccess.createProjectSQL("AM_RECORD.PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        Map<Long , List<AuditListResultDTO>> resultMap = auditDAO.getAuditListPagination(userInfo.getSuppliers(), userInfo.getBusinessUnit(),
                auditTypesToView, qOptions, req.getrStatus(), userInfo.getRestrictCustomer(),
                req.getSupplierSiteCodeMap(), businessUnitList, userInfo.getLoginId(), utilService.isSupplierRestricted(), userInfo.isActivateSupplierBySiteCode(), req.getLoadOptions(), req.getExportingData());

       List<AuditListResultDTO> resultList = new ArrayList<>();
       Long totalCount = 0L;

        if(!resultMap.isEmpty()){
            Map.Entry<Long, List<AuditListResultDTO>> entry = resultMap.entrySet().iterator().next();

            totalCount = entry.getKey();
            resultList = entry.getValue();
        }

        // Get set of those which are ONLY view
        Set<String> auditTypesAvailableToViewOnly = new HashSet<>();
        auditTypesAvailableToViewOnly.addAll(auditTypesToView);
        auditTypesAvailableToViewOnly.removeAll(auditTypesToEdit);

        //rStatus of inactive
        boolean isQueryForInactive = false;
        if(!isNullorEmpty(req.getrStatus()) && req.getrStatus().equals("I")){
            isQueryForInactive = true;
        }

        for(AuditListResultDTO audit : resultList){
            if ( auditTypesAvailableToViewOnly.contains(audit.getAuditType()) || isQueryForInactive) {
                audit.setIsAuditViewOnly(Boolean.TRUE);
            } else {
                audit.setIsAuditViewOnly(Boolean.FALSE);
            }
        }

        response.setAuditResponseDTO(resultList);
        if(req.getRequireTotalCount() != null && req.getRequireTotalCount()) {
            response.setTotalCount(totalCount);
        }

        return response;
    }

    public AmTypeListResponseDTO getAvailableAmTypeForView(ViewableAuditTypeListRequestDTO req) {

        AmTypeListResponseDTO response = new AmTypeListResponseDTO();
        try {
            List<AmType> amTypesResp = new ArrayList<>();
            List<AmType> auditTypes = new ArrayList<>();
            //List<String> buList = businessUnitService.getAmListOfCBUAndMBU();

            List<String> buList;
            if(req.getQueryLbu()){
                buList = businessUnitService.getChildParentBusinessUnitList(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
            } else {
                buList = businessUnitService.getBusinessUnitList(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
            }
            //List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            List<String> amTypesToView = securityDAO.getUserAMTypesView(userInfo.getBusinessUnit(), buList, userInfo.getSecurityGroups());
            //Update the allow deny map in userInfo
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            allowDenyMap.put("AMTypesView", amTypesToView);
            if (amTypesToView != null && !amTypesToView.isEmpty()) {
                auditTypes = auditDAO.getAmTypeForViewing(buList, amTypesToView, req.getAuditTypeCode(), req.getTypeDesc());
            }
            for (AmType amType : auditTypes) {
                AmType amTypeDto = new AmType();
                BeanUtils.copyProperties(amType, amTypeDto, PropertyHelper.getNullPropertyNames(auditTypes));
                amTypesResp.add(amTypeDto);
            }
            response.setAmTypes(amTypesResp);
        } catch (Exception ex) {
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    public AmTypeListResponseDTO getAvailableAmTypeForEdit(String businessUnit) {

        AmTypeListResponseDTO resposne = new AmTypeListResponseDTO();
        try {
            List<AmType> amTypesResp = new ArrayList<>();
            List<AmType> auditTypes = new ArrayList<>();
            //Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
            List<String> auditTypesToEdit = securityDAO.getUserAMTypesEdit(businessUnit, businessUnitList, userInfo.getSecurityGroups());
            //List<String> auditTypesToEdit = allowDenyMap.get("AMTypesEdit");
            if (auditTypesToEdit != null && !auditTypesToEdit.isEmpty()) {
                auditTypes = auditDAO.getAmTypeForEditing(businessUnitList, auditTypesToEdit);
            }
            for (AmType amType : auditTypes) {
                AmType amTypeDto = new AmType();
                BeanUtils.copyProperties(amType, amTypeDto, PropertyHelper.getNullPropertyNames(auditTypes));
                if (amTypeDto.getAmTypeExt() == null ) {
                    AmTypeExt amTypeExt = new AmTypeExt();
                    amTypeDto.setAmTypeExt(amTypeExt);
                }
                amTypeDto.getAmTypeExt().setAmType(null);
                amTypesResp.add(amTypeDto);
            }
            resposne.setAmTypes(amTypesResp);
        } catch (Exception ex) {
            resposne.setMessage(ex.getMessage());
        }
        return resposne;
    }

    public AmTypeListResponseDTO getAuditTypeHistory(AuditTypeHistoryRequestDTO req){
        AmTypeListResponseDTO response = new AmTypeListResponseDTO();
        response.setAmTypes(auditDAO.getAmTypeHist(req.getAuditTypeCode(), req.getBusinessUnit()));
        return response;
    }

    public List<AmAuditToPgrpTabDTO> loadDataIntoPgrpTabDTO(List<Object[]> req){

        List<AmAuditToPgrpTabDTO> amAuditToPgrpTabObj = new ArrayList<>();
        for(Object[] temp : req){
            AmAuditToPgrpTabDTO tempAmAuditToPgrpObj =  new AmAuditToPgrpTabDTO();
            tempAmAuditToPgrpObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToPgrpObj.setPartGroup((String)temp[1]);
            tempAmAuditToPgrpObj.setBusinessUnit((String)temp[2]);
            tempAmAuditToPgrpObj.setWhoModified((String)temp[3]);
            tempAmAuditToPgrpObj.setDateModified((Date)temp[4]);
            tempAmAuditToPgrpObj.setAmAuditToPgrpPk(((BigDecimal)temp[5]).longValue());
            tempAmAuditToPgrpObj.setOrigBusinessUnit((String)temp[6]);
            tempAmAuditToPgrpObj.setDescription((String)temp[7]);
            amAuditToPgrpTabObj.add(tempAmAuditToPgrpObj);
        }

        return amAuditToPgrpTabObj;
    }

    public List<AmAuditToCommCodeTabDTO> loadDataIntoCommCodeTabDTO(List<Object[]> req) {

        List<AmAuditToCommCodeTabDTO> amAuditToCommCodeTabObj = new ArrayList<>();
        for (Object[] temp : req) {
            AmAuditToCommCodeTabDTO tempAmAuditToCommCodeObj = new AmAuditToCommCodeTabDTO();
            tempAmAuditToCommCodeObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToCommCodeObj.setCommRefNum((String) temp[1]);
            tempAmAuditToCommCodeObj.setBusinessUnit((String) temp[2]);
            tempAmAuditToCommCodeObj.setWhoModified((String) temp[3]);
            tempAmAuditToCommCodeObj.setDateModified((Date) temp[4]);
            tempAmAuditToCommCodeObj.setAmAuditToCommPk(((BigDecimal)temp[5]).longValueExact());
            tempAmAuditToCommCodeObj.setOrigBusinessUnit((String) temp[6]);
            tempAmAuditToCommCodeObj.setDescription((String) temp[7]);
            amAuditToCommCodeTabObj.add(tempAmAuditToCommCodeObj);
        }

        return amAuditToCommCodeTabObj;
    }

    public List<AmAuditToPartNumTabDTO> loadDataIntoPartNumTabDTO(List<Object[]> req) {

        List<AmAuditToPartNumTabDTO> amAuditToPartNumTabObj = new ArrayList<>();
        for (Object[] temp : req) {
            AmAuditToPartNumTabDTO tempAmAuditToPartNumObj = new AmAuditToPartNumTabDTO();
            tempAmAuditToPartNumObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToPartNumObj.setPartNumber((String) temp[1]);
            tempAmAuditToPartNumObj.setPartRevision((String) temp[2]);
            tempAmAuditToPartNumObj.setWhoModified((String) temp[3]);
            tempAmAuditToPartNumObj.setDateModified((Date) temp[4]);
            tempAmAuditToPartNumObj.setBusinessUnit((String) temp[5]);
            tempAmAuditToPartNumObj.setAmAuditToPnPk(((BigDecimal)temp[6]).longValueExact());
            tempAmAuditToPartNumObj.setOrigBusinessUnit((String) temp[7]);
            tempAmAuditToPartNumObj.setDescription((String) temp[8]);
            amAuditToPartNumTabObj.add(tempAmAuditToPartNumObj);
        }

        return amAuditToPartNumTabObj;
    }


    public List<AmAuditToProcTabDTO> loadDataIntoProcCodeTabDTO(List<Object[]> req) {

        List<AmAuditToProcTabDTO> amAuditToProcCodeTabObj = new ArrayList<>();
        for (Object[] temp : req) {
            AmAuditToProcTabDTO tempAmAuditToProcCodeObj = new AmAuditToProcTabDTO();
            tempAmAuditToProcCodeObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToProcCodeObj.setProcessCode((String) temp[1]);
            tempAmAuditToProcCodeObj.setBusinessUnit((String) temp[2]);
            tempAmAuditToProcCodeObj.setWhoModified((String) temp[3]);
            tempAmAuditToProcCodeObj.setDateModified((Date) temp[4]);
            tempAmAuditToProcCodeObj.setAmAuditToProcPk(((BigDecimal)temp[5]).longValue());
            tempAmAuditToProcCodeObj.setOrigBusinessUnit((String) temp[6]);
            tempAmAuditToProcCodeObj.setDescription((String) temp[7]);
            amAuditToProcCodeTabObj.add(tempAmAuditToProcCodeObj);
        }

        return amAuditToProcCodeTabObj;
    }

    private AmRecordAndDescriptionDTO setDataIntoAuditIdentificationDTO(Object[] temp){

        AmRecordAndDescriptionDTO amRecordAndDesc =  new AmRecordAndDescriptionDTO();
        if (temp != null && temp.length >= 68) {
            amRecordAndDesc.setAmsn(((BigDecimal) temp[0]).longValueExact());
            amRecordAndDesc.setAuditType((String) temp[1]);
            amRecordAndDesc.setScheduledDate((Date) temp[2]);
            amRecordAndDesc.setDateStarted((Date) temp[3]);
            amRecordAndDesc.setDateCompleted((Date) temp[4]);
            amRecordAndDesc.setAuditStatus((String) temp[5]);
            amRecordAndDesc.setSupplier((String) temp[6]);
            amRecordAndDesc.setProject((String) temp[7]);
            amRecordAndDesc.setLocation((String) temp[8]);
            amRecordAndDesc.setFactoryCode((String) temp[9]);
            amRecordAndDesc.setProcess((String) temp[10]);
            amRecordAndDesc.setRStatus((String) temp[11]);
            amRecordAndDesc.setPassFail((String) temp[12]);
            amRecordAndDesc.setInspBy((String) temp[13]);
            amRecordAndDesc.setInspMtsn((temp[14] != null) ? ((BigDecimal) temp[14]).longValueExact() : 0);
            amRecordAndDesc.setAuditTypeRev((temp[15] != null) ? ((BigDecimal) temp[15]).longValueExact() : 0);
            amRecordAndDesc.setTotalPossible((BigDecimal) temp[16]);
            amRecordAndDesc.setTotalScore((BigDecimal) temp[17]);
            amRecordAndDesc.setTotalWeighted((BigDecimal) temp[18]);
            amRecordAndDesc.setTotalPosWeighted((BigDecimal) temp[19]);
            amRecordAndDesc.setPcntMaxWeighted((BigDecimal) temp[20]);
            amRecordAndDesc.setTotalPassed((temp[21] != null) ? ((BigDecimal) temp[21]).longValueExact() : 0);
            amRecordAndDesc.setTotalFailed((temp[22] != null) ? ((BigDecimal) temp[22]).longValueExact() : 0);
            amRecordAndDesc.setPcntPassed((BigDecimal) temp[23]);
            amRecordAndDesc.setAssignedTo((String) temp[24]);
            amRecordAndDesc.setAttachmentGrp((temp[25] != null) ? ((BigDecimal) temp[25]).longValueExact() : 0);
            amRecordAndDesc.setToBeAudited((String) temp[26]);
            amRecordAndDesc.setAssigneeNotified((String) temp[27]);
            amRecordAndDesc.setAuditedNotified((String) temp[28]);
            amRecordAndDesc.setNextEscDate((Date) temp[29]);
            amRecordAndDesc.setLastEscLoginid((String) temp[30]);
            amRecordAndDesc.setBusinessUnit((String) temp[31]);
            amRecordAndDesc.setStartedBy((String) temp[32]);
            amRecordAndDesc.setWhoModified((String) temp[33]);
            amRecordAndDesc.setDateModified((Date) temp[34]);
            amRecordAndDesc.setAttachmentGrp2((temp[35] != null) ? ((BigDecimal) temp[35]).longValueExact() : 0);
            amRecordAndDesc.setRevision((temp[36] != null) ? ((BigDecimal) temp[36]).longValueExact() : 0);
            amRecordAndDesc.setIsTextRevised((String) temp[37]);
            amRecordAndDesc.setAuditPerformedBy((String) temp[38]);
            amRecordAndDesc.setProgramCode((String) temp[39]);
            amRecordAndDesc.setCustomerNumber((String) temp[40]);
            amRecordAndDesc.setSiteCode((String) temp[41]);
            amRecordAndDesc.setObjCommentMtsn((temp[42] != null) ? ((BigDecimal) temp[42]).longValueExact() : 0);
            amRecordAndDesc.setFracasIdentifier((String) temp[43]);
            amRecordAndDesc.setEscsn((temp[44] != null) ? ((BigDecimal) temp[44]).longValueExact() : 0);
            amRecordAndDesc.setSummary((String) temp[45]);
            amRecordAndDesc.setScheduleComments((String) temp[46]);
            amRecordAndDesc.setAuditApproved((String) temp[47]);
            amRecordAndDesc.setWhoApproved((String) temp[48]);
            amRecordAndDesc.setDateApproved((Date) temp[49]);
            amRecordAndDesc.setAmRecordPk(((BigDecimal) temp[50]).longValueExact());
            amRecordAndDesc.setVName((String) temp[51]);
            amRecordAndDesc.setVOverall((BigDecimal) temp[52]);
            amRecordAndDesc.setVOverall3((BigDecimal) temp[53]);
            amRecordAndDesc.setVOverall6((BigDecimal) temp[54]);
            amRecordAndDesc.setVOverall12((BigDecimal) temp[55]);
            amRecordAndDesc.setVQuality((BigDecimal) temp[56]);
            amRecordAndDesc.setVQuality3((BigDecimal) temp[57]);
            amRecordAndDesc.setVQuality6((BigDecimal) temp[58]);
            amRecordAndDesc.setVQuality12((BigDecimal) temp[59]);
            amRecordAndDesc.setLocateCodeDesc((String) temp[60]);
            amRecordAndDesc.setFactoryDesc((String) temp[61]);
            amRecordAndDesc.setAdd1((String) temp[62]);
            amRecordAndDesc.setContract((String) temp[63]);
            amRecordAndDesc.setPriorityRating((String) temp[64]);
            if ( ((String) temp[65]) == null || ((String) temp[65]).equals(" ") ) {
                amRecordAndDesc.setAssignedToName(utilService.loginOrGroup((String)temp[24], (String)temp[31]));
            } else {
                amRecordAndDesc.setAssignedToName((String) temp[65]);
            }
            amRecordAndDesc.setCompletedByName((String) temp[66]);
            amRecordAndDesc.setAuditPerformedByName((String) temp[67]);
            amRecordAndDesc.setProjectDesc((String) temp[68]);
            // Issue 2407204: Set version for optimistic locking (added at index 69)
            // Use Number superclass to handle both Oracle (BigDecimal) and SQL Server (Long)
            if (temp.length > 69 && temp[69] != null) {
                amRecordAndDesc.setVersion(((Number) temp[69]).longValue());
            }
        } else {
            logger.debug("Audit identification information fetched from database is null or empty.");
        }
        return amRecordAndDesc;

    }

    private List<PassFailCodesDTO> getPassFailCodes(List<String> businessUnits){

        List<PassFailCodesDTO> response = auditDAO.getPassFailCodes(businessUnits);

        return response;
    }

    private List<AmResult> getSavedCriteria(long amsn, String businessUnit){
        List<AmResult> amResultList = auditDAO.getSavedCriteriaList(amsn, businessUnit);
        return amResultList;
    }

    private CommonCriteriaQueryResponseDTO getAmCriteriaDetail(long critSn, String businessUnit, Long critRev, String critType){
        CommonCriteriaQueryResponseDTO amResultList = auditDAO.getAmCriteriaDetails(critSn, businessUnit, critRev, critType);
        return amResultList;
    }

//    private List<CriteriaRowOrderResponseDTO> getProcessByCriteria(String critCode, long amsn, List<String> businessUnits){
//        return auditDAO.getProcessByCriteria(critCode, amsn, businessUnits);
//    }

    private AmResult getAmResultRecord(UpdateCriteriaRequestDTO request){
        AmResult amResult = auditDAO.getCriteriaByCritSn (request.getAmsn(), request.getCritSn(), request.getCritCode(), request.getCritType(), request.getBusinessUnit(), request.getBlankCritDesc(), request.getCritCodeOrder());
        return amResult;
    }

    @Transactional
    public AuditSaveResponseDTO updateBlankResult(UpdateBlankResultRequestDTO req) throws Exception {
        AuditSaveResponseDTO response = new AuditSaveResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        AmResult amres = auditDAO.getAmResult(session, req.getAmResultPk());
        if(amres == null) {
            response.setMessage("RECORD_NOT_FOUND");
            response.setIsSuccess(Boolean.FALSE);
            return response;
        }

        boolean updated = false;
        if(StringUtils.isNotEmpty(req.getBlankCritDesc())) {
            amres.setBlankCritDesc(req.getBlankCritDesc());
            updated = true;
        }

        if(StringUtils.isNotEmpty(req.getBlankInstructions())) {
            long mtsn = memosDAO.updateMemo(session, "AM", req.getBlankInstructions(), amres.getBusinessUnit(), amres.getBlankInstMtsn());
            amres.setBlankInstMtsn(mtsn);
            updated = true;
        }

        if(updated) {
            amres.setWhoModified(userInfo.getLoginId());
            amres.setRevision(amres.getRevision() + 1);
            Date now = utilDAO.getCurrentUTCDate();
            amres.setRevisionDate(now);
            auditDAO.updateAmResult(session, amres, false);
        }

        response.setAmResult(amres);
        response.setIsSuccess(Boolean.TRUE);

        return response;
    }

    @Transactional
    public SuccessDTO deleteBlankResult(DeleteBlankResultRequestDTO req) {
        SuccessDTO response = new SuccessDTO();

        Session session = sessionFactory.getCurrentSession();

        AmResult amres = auditDAO.getAmResult(session, req.getAmResultPk());
        if(amres != null) {
            AmResultHist hist = new AmResultHist();
            PropertyHelper.copyProperties(amres, hist);
            hist.setWhoModified(userInfo.getLoginId());
            hist.setRevision(amres.getRevision() + 1);
            Date now = utilDAO.getCurrentUTCDate();
            hist.setRevisionDate(now);
            session.save(hist);
            session.delete(amres);
            response.setSuccess(true);
        } else {
            response.setSuccess(false);
        }

        return response;
    }

    public AuditSaveResponseDTO updateCriteria(UpdateCriteriaRequestDTO request, String remoteHost) throws UnknownHostException, Exception  {
        AuditSaveResponseDTO response = new AuditSaveResponseDTO();
        long resultMtsn = 0;

        AmResult amResult = this.getAmResultRecord(request);
        AmResult originalAmResult = new AmResult(amResult);
        if(request.getResultMemoText() != null){
            resultMtsn =  memoService.saveMemo("AM", request.getBusinessUnit(), request.getResultMemoText(), request.getResultMtsn());
            amResult.setResultMtsn(resultMtsn);
            amResult.setIsTextRevised("T");
        }else{
            amResult.setIsTextRevised("F");
        };
        amResult.setResultAttachmentGrp(request.getResultAttachmentGrp());
        logger.debug("AMResult : " + amResult + ", and Request: " + request);
        amResult.setCaRequired(((request.getCaRequired() == null) ? "F" : request.getCaRequired()));
        amResult.setPfCode(request.getPassFailCode());
        amResult.setScore(request.getScore());
        amResult.setOperationStatus(request.getOperationStatus());
        amResult.setRevision(amResult.getRevision() + 1);
        amResult.setWhoModified(userInfo.getLoginId());
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        amResult.setRevisionDate(currentDBDate);
        if(!isNullorEmpty(request.getCaNumber())){
            amResult.setCaNumber(request.getCaNumber());
        }
        String[] excludedProperties = {"amResultPk", "whoModified", "revisionDate", "revision", "isTextRevised", "revision"};
        boolean canSave = (PropertyHelper.isModified(originalAmResult, amResult, false, excludedProperties) ||
                    ("T".equalsIgnoreCase(amResult.getIsTextRevised())));
        if(canSave){
            Boolean isSuccess = auditDAO.updateAmResult(amResult, false);
            response.setIsSuccess(isSuccess);
            if(isSuccess){
                response.setAmResult(amResult);
                transactionManagementService = transactionManagementService.getInstance();
                transactionManagementService.recordTransaction(EnumTypes.APPLICATION_ID.SQM.toString(), EnumTypes.AM_TRANSACTION_TYPE.auditCriteriaSave.toString(), remoteHost, 1);
            }
        }

        return response;
    }

    @Transactional
    public CriteriaDetailsResponseDTO addAuditResult(AuditResultAddRequestDTO req) throws Exception {
        CriteriaDetailsResponseDTO response = new CriteriaDetailsResponseDTO();

        Session session = sessionFactory.getCurrentSession();
        CommonCriteriaQueryResponseDTO commCrit = null;
        if ("Common".equals(req.getCritType())) {
            // get criteria
            commCrit = auditDAO.getAmCriteriaDetails(session, req.getCritSn(), req.getOrigBusinessUnit(), req.getCritRev(), "Common");
        }

        AmResult amres = new AmResult();
        PropertyHelper.copyProperties(req, amres);
        if (commCrit != null && commCrit.getAttachmentGrp() > 0) {
            // the casing of "Am" is required to work with CriteriaBuilder
            long newGrp = attachmentsDAO.instantiateAttachments("Am", amres.getBusinessUnit(), commCrit.getAttachmentGrp());
            amres.setInstAttachmentGrp(newGrp);
        } else {
            amres.setInstAttachmentGrp(0L);
        }
        amres.setRevision(1);
        amres.setWhoModified(userInfo.getLoginId());
        if ("Common".equals(req.getCritType())) {
            amres.setCritType("I");
        }
        Date now = utilDAO.getCurrentUTCDate();
        amres.setRevisionDate(now);

        if(StringUtils.isNotEmpty(req.getBlankInstructions())) {
            //TODO
            long mtsn = memosDAO.updateMemo(session, "AM", req.getBlankInstructions(), req.getBusinessUnit(), 0);
            amres.setBlankInstMtsn(mtsn);
        }

        if (commCrit != null) {
            amres.setResultAttachmentGrp(attachmentsService.copyDmTemplates(commCrit.getAttachmentGrpTemplate(),
                    "AM", "AM", amres.getOrigBusinessUnit(), amres.getBusinessUnit()));
        }

        auditDAO.updateAmResult(session, amres, true);
        AmRecord amRecord = auditDAO.getAmRecord(amres.getAmsn(), amres.getBusinessUnit());
        insertRecordOnDmWhere(amRecord, amres.getCritCode(), amres.getInstAttachmentGrp(), "Inserted Criteria Instructions");
        insertRecordOnDmWhere(amRecord, amres.getCritCode(), amres.getResultAttachmentGrp(), "Results");

        response.setAmResult(amres);
        if (commCrit != null) {
            PropertyHelper.copyProperties(commCrit, response);
        }
        if ("X".equals(amres.getCritType()) ) {
            response.setCritDesc(amres.getBlankCritDesc());
        }

        return response;
    }
    public SavedCriteriaListResponseDTO getCriteria(SavedCriteriaListRequestDTO request) throws Exception{
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<CriteriaDetailsResponseDTO> criteriaList = new ArrayList<>();

        List<AmResult> amResultList = this.getSavedCriteria(request.getAmSn(), request.getBusinessUnit());
        for(AmResult amResult : amResultList){
            CriteriaDetailsResponseDTO criteriaDetail = new CriteriaDetailsResponseDTO();
            criteriaDetail.setAmResult(amResult);

            CommonCriteriaQueryResponseDTO commonCrit = this.getAmCriteriaDetail(amResult.getCritSn(), amResult.getOrigBusinessUnit(), amResult.getCritRev(), amResult.getCritType());
            PropertyHelper.copyProperties(commonCrit, criteriaDetail);
            if("X".equals(amResult.getCritType())) {
                criteriaDetail.setCritDesc(amResult.getBlankCritDesc());
            }

//            if(!amResult.getCritType().equals("Specific")) {
//                List<CriteriaRowOrderResponseDTO> criteriaRowOrderByProcessCodes =  this.getProcessByCriteria(amResult.getCritCode(), amResult.getAmsn(), businessUnits);
//                CriteriaDetailsResponseDTO criteriaDetailByProcessCode = null;
//                for(int i=0; i<criteriaRowOrderByProcessCodes.size(); i++) {
//                    criteriaDetailByProcessCode = criteriaDetail;
//                    if(i>0) {
//                        criteriaDetailByProcessCode = new CriteriaDetailsResponseDTO();
//                        PropertyHelper.copyProperties(criteriaDetail, criteriaDetailByProcessCode);
//                    }
//                    CriteriaRowOrderResponseDTO criteriaRowOrder = criteriaRowOrderByProcessCodes.get(i);
//                    PropertyHelper.copyProperties(criteriaRowOrder, criteriaDetailByProcessCode);
//                    criteriaList.add(criteriaDetailByProcessCode);
//                }
//            } else {
//                criteriaList.add(criteriaDetail);
//            }
            criteriaList.add(criteriaDetail);
        }
        //Eliminate duplicates in the list.
        HashSet<CriteriaDetailsResponseDTO> criteriaSet = new HashSet<>(criteriaList);

        //ToDo: Order List<AmResult> by Crit_Group_Order, Crit_Code_Order, crit_code, crit_sn.
        criteriaList = sortCriteria(new ArrayList<>(criteriaSet));

        AmType amTypeRecord  = auditDAO.getAmType(request.getAuditTypeCode(), request.getAuditTypeRev(), businessUnits);
        List<PassFailCodesDTO> pfCodes = getPassOrFailCodesBasedOnAmType(amTypeRecord, businessUnits);

        List<GOperationStatus> gOperationStatus = auditDAO.getGOperationStatus(businessUnits);
        List<GOperationStatusDTO> operationStatus = new ArrayList<>();
        for(int i=0; i<gOperationStatus.size(); i++){
            GOperationStatusDTO statusCodeObj = new GOperationStatusDTO();
            statusCodeObj.setStatusCode(gOperationStatus.get(i).getStatusCode());
            statusCodeObj.setStatusCodeDesc(gOperationStatus.get(i).getStatusCodeDesc());
            operationStatus.add(statusCodeObj);
        }

        Object[] amRecordObj =  auditDAO.getAuditIdentification(request.getAmSn(), request.getBusinessUnit(), businessUnits);
        AmRecordAndDescriptionDTO amRecord = setDataIntoAuditIdentificationDTO(amRecordObj);
        CaPwadmin caPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), CaPwadmin.class);
        Long amsn = amRecord.getAmsn();
        List<Correct> caRecordsList = correctiveActionDAO.getListOfGeneratedLinkedCAsBasedOnModule("AM", amsn, userInfo.getBusinessUnit());

        List<String> empSkillList = userDao.getSkillsForModule(userInfo.getLoginId(), userInfo.getBusinessUnit(), "AM");
        addRowOrderToCriteriaList(criteriaList);
        SavedCriteriaListResponseDTO response = new SavedCriteriaListResponseDTO();
        response.setCriteriaDetailsResponseListDTO(criteriaList);
        response.setPassFailCodesListDTO(pfCodes);
        response.setgOperationStatusList(operationStatus);
        response.setEmployeeSkills(empSkillList);
        response.setAuditRecord(amRecord);
        response.setCaPwadmin(caPwAdmin);
        response.setAmType(amTypeRecord);
        response.setCaRecordsList(caRecordsList);

        AmTypeDTO amTypeDto = new AmTypeDTO();
        amTypeDto.setRequestPassFail(amTypeRecord.getReqPassFail());
        amTypeDto.setAuditTypeCode(amTypeRecord.getAuditTypeCode());
        amTypeDto.setTypeDesc(amTypeRecord.getTypeDesc());
        amTypeDto.setTypeRev(amTypeRecord.getTypeRev());
        response.setAuditSettings(amTypeDto);

         //Do not lock if audit is readonly
//        if(request.isLockRecord()){
//            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(request.getAmSn(), "AM", request.getLoginId(), request.getBusinessUnit(), false);
//            if (!lockResponse.isSuccess()) {
//                response.setMessage(lockResponse.getMessage());
//                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            }
//        }
        return response;
    }

    private void addRowOrderToCriteriaList(List<CriteriaDetailsResponseDTO> criteriaList){
        long i = 0;
        for(CriteriaDetailsResponseDTO criteria: criteriaList){
            i = i+1;
            criteria.setRowOrder(i);
        }
    }

    public AuditSaveResponseDTO saveAudit(SaveAuditRequestDTO request, String remoteHost) throws Exception{
        AmRecord amRecord = auditDAO.getAmRecord(request.getAmSn(), request.getBusinessUnit());
        // Issue 2407204: Optimistic Locking - validate version before saving to detect concurrent modifications
        OptimisticLockUtil.validateVersion(request.getVersion(), amRecord.getVersion(), "AM", request.getAmSn(), amRecord.getWhoModified());
        //Todo : Check for updateRelation in memotext? and other fields.
        long inspMtsn = 0;
        boolean isSuccess = false;
        if(request.isMemoChanged()) {
            inspMtsn =  memoService.saveMemo("AM", request.getBusinessUnit(), request.getAuditRemarksText(), request.getInspMtsn());
            amRecord.setInspMtsn(inspMtsn);
        };
        if(request.getAttachmentGrp() != 0){
           amRecord.setAttachmentGrp(request.getAttachmentGrp());
        }

        amRecord.setAuditPerformedBy(request.getAuditPerformedBy());
        amRecord.setPassFail(request.getPassFailCode());
        amRecord.setRevision(amRecord.getRevision() + 1);
        amRecord.setWhoModified(userInfo.getLoginId());
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        amRecord.setDateModified(currentDBDate);

        AuditSaveResponseDTO response = new AuditSaveResponseDTO();
        isSuccess = updateAmRecordWithOptimisticLock(amRecord, false);

        if(isSuccess){
            transactionManagementService = transactionManagementService.getInstance();
            transactionManagementService.recordTransaction(EnumTypes.APPLICATION_ID.SQM.toString(), EnumTypes.AM_TRANSACTION_TYPE.auditSave.toString(), remoteHost, 1);
            // Issue 2407204: Return updated version so frontend can track for next save
            response.setVersion(amRecord.getVersion());
        }
        response.setIsSuccess(isSuccess);
        return response;
    }

    public ReassignAuditResponseDTO reassignAudit(ReassignAuditRequestDTO req, String remoteHost) throws Exception{
        ReassignAuditResponseDTO response = new ReassignAuditResponseDTO();
        Boolean foundAssignTo = false;
        Boolean isSuccess = false;


        AmRecord amRecord = auditDAO.getAmRecord(req.getAmsn(), userInfo.getBusinessUnit());
        AmRecord oldAmRecord = new AmRecord();
        if (amRecord != null) {
            BeanUtils.copyProperties(amRecord, oldAmRecord);
        }
        if ( req.getAssignTo() != null && req.getAssignTo().length() > 0 ) {
            amRecord.setAssignedTo(req.getAssignTo());
            foundAssignTo = true;
        } else {
            String supplier = amRecord.getSupplier();
            String siteCode = amRecord.getSiteCode();
            if ( siteCode == null ) {
                siteCode = userInfo.getDefaultSiteCode();
            }
            SiteDetailsResultDTO temp = supplierMasterDAO.getSiteDetails(userInfo.getBusinessUnit(), supplier, siteCode, true);
            if ( temp != null && temp.getDefaultInternalContact1() != null && temp.getDefaultInternalContact1().length() > 0 ) {
                amRecord.setAssignedTo(temp.getDefaultInternalContact1());
                foundAssignTo = true;
            } else if ( temp != null && temp.getDefaultInternalContact2() != null && temp.getDefaultInternalContact2().length() > 0 ) {
                amRecord.setAssignedTo(temp.getDefaultInternalContact2());
                foundAssignTo = true;
            } else {
                GVendor gVendor = gVendorDAO.getGVendor(supplier, amRecord.getBusinessUnit());
                SrSetup srSetup = srSetupDAO.getActiveCategory(gVendor.getSrCategory(), amRecord.getBusinessUnit());
                if ( srSetup.getDefaultInternalContact1() != null ) {
                    amRecord.setAssignedTo(srSetup.getDefaultInternalContact1());
                    foundAssignTo = true;
                } else if ( srSetup.getDefaultInternalContact2() != null ) {
                    amRecord.setAssignedTo(srSetup.getDefaultInternalContact2());
                    foundAssignTo = true;
                } else {
                    response.setMessage("NO_DEFAULT_CONTACT");
                }
            }
        }

        String fullName = null;
        if ( foundAssignTo ) {
            // updateRelation audit record
            amRecord.setRevision(amRecord.getRevision() + 1);
            amRecord.setWhoModified(userInfo.getLoginId());
            Date currentDBDate = dateUtils.getCurrentUTCDate();
            amRecord.setDateModified(currentDBDate);
            // set escalation info
//            amRecord.setLastEscLoginid(""); // should clear the field without checking type parameter
            // escalation values
            List<String> buList = new ArrayList<>();
//            buList.add(amRecord.getBusinessUnit());
            buList = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
            AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), buList);
            if (shouldUpdateEscalationFields(amRecord, oldAmRecord, amType)) {
                setAmRecordEscalationFields(amRecord, amType);
            }
            // Moved to common function
//            if ( "T".equals(amType.getResetEscIfReassign()) && amType.getEscNotify() != null ) {
//                Date dateToday = dateUtils.getCurrentUTCDate();
//                int escNotify = amType.getEscNotify().intValue();
//                amRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateToday, escNotify, amRecord.getBusinessUnit())); // should not calculate with current date
//            }

            isSuccess = updateAmRecordWithOptimisticLock(amRecord, false);
        }

        if(isSuccess){
            //get assigned_to name
            fullName = utilService.loginOrGroup(amRecord.getAssignedTo(), amRecord.getBusinessUnit());
            // send Email?
            GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                emailService.createEmailRecord(null,Long.toString(amRecord.getAmsn()), "AM", amRecord.getAssignedTo(), amRecord.getAuditStatus(),
                                      userInfo.getLoginId(), userInfo.getBusinessUnit(), null, null,
                                      null, amRecord.getAmsn(), 0, null,  null,
                                      null, null,  false,
                                      false,"", "", "", null, null, null);
            }

            transactionManagementService = transactionManagementService.getInstance();
            transactionManagementService.recordTransaction(EnumTypes.APPLICATION_ID.SQM.toString(), EnumTypes.AM_TRANSACTION_TYPE.auditReassign.toString(), remoteHost, 1);

            // escalation
            response.setWhoModified(amRecord.getWhoModified());
            response.setDateModified(amRecord.getDateModified());
            response.setRevision(amRecord.getRevision());
            response.setAssignedTo(amRecord.getAssignedTo());
            response.setAssignedToName(fullName);

            List<String> buList = new ArrayList<>();
//            buList.add(amRecord.getBusinessUnit());
            buList = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
            AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), buList);

            AmTypeExt amTypeExObj = amType.getAmTypeExt();

            if(amTypeExObj == null) {
                amTypeExObj = new AmTypeExt();
            }
            if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
                boolean result = notificationTemplateService.writeEmailRecordForAm(amRecord, amTypeExObj.getNotiTempltAssigned(), "", false, "", "");
                logger.debug(result);
            }
//            if(result &&  "T".equals(amType.getResetEscIfReassign())){ // we should reset the next esc date not clear. This operation has been done in above before saving the amRecord
//                 amRecord.setNextEscDate(null);
//                 amRecord.setLastEscLoginid(null);
//                 amRecord.setRevision(amRecord.getRevision() + 1);
//                 auditDAO.updateAmRecord(amRecord, false);
//            }
        }
        response.setIsSuccess(isSuccess);

        return response;
    }

    private List<CriteriaDetailsResponseDTO> sortCriteria(List<CriteriaDetailsResponseDTO> criteriaList) {
        Collections.sort(criteriaList, new Comparator() {
                @Override
                public int compare(Object o1, Object o2) {
                    CriteriaDetailsResponseDTO c1 = (CriteriaDetailsResponseDTO)o1;
                    CriteriaDetailsResponseDTO c2 = (CriteriaDetailsResponseDTO)o2;
                    Long order1 = c1.getAmResult().getCritGroupOrder();
                    if(order1 == null) {
                        order1 = Long.MAX_VALUE;
                    }
                    Long order2 = c2.getAmResult().getCritGroupOrder();
                    if(order2 == null) {
                        order2 = Long.MAX_VALUE;
                    }
                    int value1 = order1.compareTo(order2);
                    if (value1 == 0) {
                        order1 = c1.getAmResult().getCritCodeOrder();
                        if(order1 == null) {
                            order1 = Long.MAX_VALUE;
                        }
                        order2 = c2.getAmResult().getCritCodeOrder();
                        if(order2 == null) {
                            order2 = Long.MAX_VALUE;
                        }
                        int value2 = order1.compareTo(order2);
                        if (value2 == 0) {
                            String one = c1.getAmResult().getCritCode();
                            if(one == null) {
                                one = "";
                            }
                            String two = c2.getAmResult().getCritCode();
                            if(two == null) {
                                two = "";
                            }
                            int value3 = one.compareTo(two);
                            if (value3 == 0) {
                                order1 = c1.getAmResult().getCritSn();
                                order2 = c2.getAmResult().getCritSn();
                                return order1.compareTo(order2);
                            } else {
                                return value3;
                            }
                        } else {
                            return value2;
                        }
                    }
                    return value1;
                }
            });
        return criteriaList;
    }

    public GetAuditCommonCriteriaListResponseDTO getAMCommonCriteria() {
        GetAuditCommonCriteriaListResponseDTO response = new GetAuditCommonCriteriaListResponseDTO();
        List<String> buList = new ArrayList<>();
        String bu = userInfo.getBusinessUnit();
        String mbu = userInfo.getMasterBusinessUnit();
        buList.add(bu);
        if ( ! bu.equals(mbu) ) {
            buList.add(mbu);
        }
        List<AmCommCrit> critList = auditDAO.getAMCommonCriteria(buList);
        response.setAuditCommonCriteriaList(critList);
        return response;
    }

    public GetCommodityCodesResponseDTO getCommodityCodeList(GetCommodityCodesRequestDTO request){
        GetCommodityCodesResponseDTO response = new GetCommodityCodesResponseDTO();
//        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<String> businessUnitList = null;
        if(request.getBusinessUnit() == null) {
            request.setBusinessUnit(userInfo.getBusinessUnit());
        }

        if(request.getQueryLbu() || request.isUsingChildren()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GCommCode> commCodeList = gCommCodeDAO.getCommodityCodeList(request.getCommodityCode(), request.getDescription(), businessUnitList, request.getIncludeInactive());
        response.setCommodityCodeList(commCodeList);
        return response;
    }


    public GetAmCommodityCodeToCommonCritListResponseDTO getActivatedAndOrDeactivatedCommodityToCommonCritRelList(GetAmCommodityCodeToCommonCritListRequestDTO request){
        GetAmCommodityCodeToCommonCritListResponseDTO response = new GetAmCommodityCodeToCommonCritListResponseDTO();

        List<String> businessUnitList;
        if(request.getQueryLbu()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }
        List<AmCommToCrit> commodityToCommonCritList;
        if(!request.isGetAllRecords()){
            commodityToCommonCritList = criteriaDAO.getActiveOrDeactiveAmCommToCritList(request.getCommRef(), businessUnitList, request.isActivatedCriterias());
        }
        else{
            commodityToCommonCritList = criteriaDAO.getAmCommToCritList(request.getCommRef(), businessUnitList);
        }
        response.setCommodityToCommonCritList(commodityToCommonCritList);
        return response;
    }

    public GetAuditCommonCriteriaListResponseDTO getAmCommonCriteriaList(GetAuditCommonCriteriaListRequestDTO req){
        GetAuditCommonCriteriaListResponseDTO response = new GetAuditCommonCriteriaListResponseDTO();
        GBusinessUnit gBusUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        List<String> businessUnitList = null;
        if ("T".equals(gBusUnit.getBuIsMasterBu())) {
            if(req.isUsingChildren() || "T".equals(req.getQuerActiveInactive())) {
                businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
            } else {
                businessUnitList = new ArrayList<>();
                businessUnitList.add(req.getBusinessUnit());
            }
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
//        List<AmCommCrit> amCommonCritList = criteriaDAO.getAmCommCritList(request.getCommonCritCode(), businessUnitList, request.getDescription());
        List<AmCommCrit> amCommonCritList = criteriaDAO.getAmCommonCriteriaList(businessUnitList, req.getCommonCritCode(), req.getDescription(), req.getrStatus(), "T".equals(req.getQuerActiveInactive()));
        response.setAuditCommonCriteriaList(amCommonCritList);
        return response;
    }

    public AuditCommonCriteriaUpdateResponseDTO updateAmCommonCriteria(AuditCommonCriteriaUpdateRequestDTO request) throws Exception{
        AuditCommonCriteriaUpdateResponseDTO response = new AuditCommonCriteriaUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        AmCommCrit amCrit = auditDAO.getAmCommonCriteria(request.getAuditCommonCriteria().getCritCode(), businessUnitList);
        //is new
        if(request.getAuditCommonCriteria().getAmCommCritPk() == 0){
            if(amCrit.getCritSn() == 0){
                AmCommCrit saveCrit = request.getAuditCommonCriteria();
                BeanUtils.copyProperties(request.getAuditCommonCriteria(), saveCrit);
                saveCrit.setCritRev(1);
                saveCrit.setRStatus("A");
                saveCrit.setBusinessUnit(request.getBusinessUnit());
                saveCrit.setWhoModified(userInfo.getLoginId());
                saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
                if (request.isMemoTextEdited()) {
                    saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveCrit.getInstMtsn()));
                }
                auditDAO.updateCommonCriteria(saveCrit, true, false, new AmCommCrit());
                response.setAuditCommonCriteria(auditDAO.getAmCommonCriteria(request.getAuditCommonCriteria().getCritCode(), businessUnitList));
            }
            else{
                    //use history
                    if("T".equals(request.getHistReactivate())){
                        AmCommCrit saveCrit = new AmCommCrit();
                        BeanUtils.copyProperties(amCrit, saveCrit);
                        saveCrit.setCritRev(saveCrit.getCritRev() + 1);
                        saveCrit.setRStatus("A");
                        saveCrit.setWhoModified(userInfo.getLoginId());
                        saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
                        auditDAO.updateCommonCriteria(saveCrit, false, false, amCrit);
                        response.setAuditCommonCriteria(auditDAO.getAmCommonCriteria(request.getAuditCommonCriteria().getCritCode(), businessUnitList));
                    }else{
                        AmCommCrit saveCrit = new AmCommCrit();
                        BeanUtils.copyProperties(request.getAuditCommonCriteria(), saveCrit);
                        saveCrit.setCritRev(amCrit.getCritRev() + 1);
                        saveCrit.setRStatus("A");
                        saveCrit.setCritSn(amCrit.getCritSn());
                        saveCrit.setBusinessUnit(request.getBusinessUnit());
                        saveCrit.setWhoModified(userInfo.getLoginId());
                        saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
                        if (request.isMemoTextEdited()) {
                            saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveCrit.getInstMtsn()));
                        }
                        auditDAO.updateCommonCriteria(saveCrit, false, false, amCrit);
                        response.setAuditCommonCriteria(auditDAO.getAmCommonCriteria(request.getAuditCommonCriteria().getCritCode(), businessUnitList));
                    }
            }
        }
        else if(request.isIsDeleting()){
            AmCommCrit saveCrit = new AmCommCrit();
            BeanUtils.copyProperties(amCrit, saveCrit);
            saveCrit.setRStatus("I");
            saveCrit.setWhoModified(userInfo.getLoginId());
            saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
            // Updating Memo Hist table and current AM Common Criteria
            if (saveCrit != null) {
                if (saveCrit.getInstMtsn() == null) {
                    saveCrit.setInstMtsn(0L);
                } else {
                    saveCrit.setInstMtsn(memoService.copyMemoForHistRecord("AM", saveCrit.getBusinessUnit(), saveCrit.getInstMtsn()));
                }
            }
            auditDAO.updateCommonCriteria(saveCrit, false, true, saveCrit);
        }
        else{
            AmCommCrit saveCrit = new AmCommCrit();
            BeanUtils.copyProperties(request.getAuditCommonCriteria(), saveCrit);
            saveCrit.setRStatus("A");
            saveCrit.setWhoModified(userInfo.getLoginId());
            saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
            saveCrit.setCritRev(saveCrit.getCritRev() + 1);

            if (!isNullorEmpty(request.getHistReactivate()) && "T".equals(request.getHistReactivate())) {
                //On reactivation, if criteria has instruction then move it from AM_MEMO_HIST to AM_MEMO_TEXT
                String memoTextHist = memoService.getMemoText(new MemoRequestDTO("AM", "A",saveCrit.getInstMtsn()),  saveCrit.getBusinessUnit(), true).getMemoHtml();
                saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), memoTextHist, 0L));
            } else {
                // Updating Memo Hist table and current AM Common Criteria
                if (amCrit != null) {
                    if (amCrit.getInstMtsn() == null) {
                        amCrit.setInstMtsn(0L);
                    } else {
                        amCrit.setInstMtsn(memoService.copyMemoForHistRecord("AM", amCrit.getBusinessUnit(), amCrit.getInstMtsn()));
                    }
                }

                if (request.isMemoTextEdited()) {
                    saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveCrit.getInstMtsn()));
                }
            }

            auditDAO.updateCommonCriteria(saveCrit, false, false, amCrit);
            response.setAuditCommonCriteria(auditDAO.getAmCommonCriteria(request.getAuditCommonCriteria().getCritCode(), businessUnitList));
        }
        return response;
    }

    public AuditSpecificCriteriaUpdateResponseDTO updateAmSpecificCriteria(AuditSpecificCriteriaUpdateRequestDTO request) throws Exception{
        AuditSpecificCriteriaUpdateResponseDTO response = new AuditSpecificCriteriaUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        AmCriteria amCrit = auditDAO.getAmSpecificCriteria(request.getAmCriteria().getCritCode(), request.getAmCriteria().getPartNumber(),
                request.getAmCriteria().getSupplier(), request.getAmCriteria().getSiteCode(), request.getAmCriteria().getLocation(), request.getAmCriteria().getAuditType(), businessUnitList, request.getAmCriteria().getProcessCode());
        //is new
        if(request.getAmCriteria().getAmCriteriaPk()== 0){
            String validations = specificCriteriaValidation(request.getAmCriteria().getAuditType(), request.getAmCriteria().getLocation(), request.getAmCriteria().getSupplier(), request.getAmCriteria().getSiteCode(), request.getAmCriteria().getPartNumber(), businessUnitList, request.getAmCriteria().getProcessCode());
            if(isNullorEmpty(validations)){
                if(amCrit.getCritSn() == 0){
                    AmCriteria saveCrit = request.getAmCriteria();
                    BeanUtils.copyProperties(request.getAmCriteria(), saveCrit);
                    saveCrit.setCritRev(1);
                    saveCrit.setRStatus("A");
                    saveCrit.setBusinessUnit(request.getBusinessUnit());
                    saveCrit.setWhoModified(userInfo.getLoginId());
                    saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
                    if (request.isMemoTextEdited()) {
                        saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveCrit.getInstMtsn()));
                    }
                    auditDAO.updateSpecificCriteria(saveCrit, true, false, new AmCriteria());
                    response.setAmCriteria(auditDAO.getAmSpecificCriteria(request.getAmCriteria().getCritCode(), request.getAmCriteria().getPartNumber(),
                                request.getAmCriteria().getSupplier(), request.getAmCriteria().getSiteCode(), request.getAmCriteria().getLocation(),
                                request.getAmCriteria().getAuditType(), businessUnitList, request.getAmCriteria().getProcessCode()));
                }
                //if current record is active
                else if(amCrit.getRStatus().equals("A")){
                    response.setMessage("RI_SPEC_CRIT_EXIST");
                }
                else{
                    if(!isNullorEmpty(request.getHistReactivate())){
                        //use history
                        if(request.getHistReactivate().equals("Y")){
                            AmCriteria saveCrit = new AmCriteria();
                            BeanUtils.copyProperties(amCrit, saveCrit);
                            saveCrit.setCritRev(saveCrit.getCritRev() + 1);
                            saveCrit.setRStatus("A");
                            saveCrit.setWhoModified(userInfo.getLoginId());
                            saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
                            auditDAO.updateSpecificCriteria(saveCrit, false, false, amCrit);
                            response.setAmCriteria(auditDAO.getAmSpecificCriteria(request.getAmCriteria().getCritCode(), request.getAmCriteria().getPartNumber(),
                                request.getAmCriteria().getSupplier(), request.getAmCriteria().getSiteCode(), request.getAmCriteria().getLocation(),
                                request.getAmCriteria().getAuditType(), businessUnitList, request.getAmCriteria().getProcessCode()));
                        }else{
                            AmCriteria saveCrit = new AmCriteria();
                            BeanUtils.copyProperties(request.getAmCriteria(), saveCrit);
                            saveCrit.setCritRev(amCrit.getCritRev() + 1);
                            saveCrit.setRStatus("A");
                            saveCrit.setCritSn(amCrit.getCritSn());
                            saveCrit.setBusinessUnit(request.getBusinessUnit());
                            saveCrit.setWhoModified(userInfo.getLoginId());
                            saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
                            if (request.isMemoTextEdited()) {
                                saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveCrit.getInstMtsn()));
                            }
                            auditDAO.updateSpecificCriteria(saveCrit, false, false, amCrit);
                            response.setAmCriteria(auditDAO.getAmSpecificCriteria(request.getAmCriteria().getCritCode(), request.getAmCriteria().getPartNumber(),
                                request.getAmCriteria().getSupplier(), request.getAmCriteria().getSiteCode(), request.getAmCriteria().getLocation(),
                                request.getAmCriteria().getAuditType(), businessUnitList, request.getAmCriteria().getProcessCode()));
                        }
                    }else{
                       response.setMessage("DEACTIVE_RI_SPEC_CRIT_EXIST");
                    }
                }
            }
            else{
                response.setMessage(validations);
            }
        }
        else if(request.isIsDeleting()){
            AmCriteria saveCrit = new AmCriteria();
            BeanUtils.copyProperties(amCrit, saveCrit);
            saveCrit.setRStatus("I");
            saveCrit.setWhoModified(userInfo.getLoginId());
            saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
            // Updating Memo Hist table and current AM Common Criteria
            if (saveCrit != null) {
                if (saveCrit.getInstMtsn() == null) {
                    saveCrit.setInstMtsn(0L);
                } else {
                    saveCrit.setInstMtsn(memoService.copyMemoForHistRecord("AM", saveCrit.getBusinessUnit(), saveCrit.getInstMtsn()));
                }
            }
            auditDAO.updateSpecificCriteria(saveCrit, false, true, saveCrit);
        }
        else{
            AmCriteria saveCrit = new AmCriteria();
            BeanUtils.copyProperties(request.getAmCriteria(), saveCrit);
            saveCrit.setRStatus("A");
            saveCrit.setWhoModified(userInfo.getLoginId());
            saveCrit.setCritDate(dateUtils.getCurrentUTCDate());
            saveCrit.setCritRev(saveCrit.getCritRev() + 1);

            if (!isNullorEmpty(request.getHistReactivate()) && request.getHistReactivate().equals("Y")) {
                //On reactivation, if criteria has instruction then move it from AM_MEMO_HIST to AM_MEMO_TEXT
                String memoTextHist = memoService.getMemoText(new MemoRequestDTO("AM", "A",saveCrit.getInstMtsn()),  saveCrit.getBusinessUnit(), true).getMemoHtml();
                saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), memoTextHist, 0L));
            } else {
                // Updating Memo Hist table and current AM Criteria
                if (amCrit != null) {
                    if (amCrit.getInstMtsn() == null) {
                        amCrit.setInstMtsn(0L);
                    } else {
                        amCrit.setInstMtsn(memoService.copyMemoForHistRecord("AM", amCrit.getBusinessUnit(), amCrit.getInstMtsn()));
                    }
                }

                if (request.isMemoTextEdited()) {
                    saveCrit.setInstMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveCrit.getInstMtsn()));
                }
            }

            auditDAO.updateSpecificCriteria(saveCrit, false, false, amCrit);
            response.setAmCriteria(auditDAO.getAmSpecificCriteria(request.getAmCriteria().getCritCode(), request.getAmCriteria().getPartNumber(),
                            request.getAmCriteria().getSupplier(), request.getAmCriteria().getSiteCode(), request.getAmCriteria().getLocation(),
                            request.getAmCriteria().getAuditType(), businessUnitList, request.getAmCriteria().getProcessCode()));
        }
        return response;
    }

    public String specificCriteriaValidation(String auditType, String location, String supplier, String siteCode, String partNumber, List<String> businessUnitList, String processCode){
        String response = new String();
        if (!isNullorEmpty(auditType)) {
            List<AmType> amTypes = auditDAO.getAmTypeList(Arrays.asList(auditType),  businessUnitList, "A");
            if (amTypes == null || amTypes.isEmpty()) {
                response = "ENTER_VALID_AUDIT_TYPE";
                return response;
            }
        }
        if(!isNullorEmpty(location)){
            GLocationCodes locationCode = locationDAO.getLocation(location, businessUnitList);
            if(locationCode == null){
                response = "ENTER_VALID_LOCATION_CODE";
                return response;
            }
        }
        if(!isNullorEmpty(supplier)){
            GVendor vendor = gVendorDAO.getGVendor(supplier, businessUnitList);
            if(vendor == null){
                response = "ENTER_VALID_SUPPLIER";
                return response;
            }
        }
        if(!isNullorEmpty(partNumber)){
            GItemMaster gItem = itemDAO.getItemMaster(partNumber, businessUnitList);
            if(gItem == null){
                response = "ENTER_VALID_PART_NUMBER";
                return response;
            }
        }
        if(!isNullorEmpty(processCode)){
            GProcessCodes gProcessCode = gprocessCodesDAO.getActiveProcessCode(processCode, businessUnitList, EnumTypes.MODULE_NAME.AM);
            if(gProcessCode == null){
                response = "PLEASE_ENTER_VALID_PROCESS_CODE";
                return response;
            }
        }
        return response;
    }

    public GetAuditCommonCriteriaListResponseDTO getAmCommonCriteriaHist(AmCommonCriteriaHistRequestDTO req){
        GetAuditCommonCriteriaListResponseDTO response = new GetAuditCommonCriteriaListResponseDTO();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        response.setAuditCommonCriteriaList(auditDAO.getAmCommonCriteriaHist(req.getCritSn(), businessUnitList));
        return response;
    }

    public AmCommToCritSaveOrUpdateRequestDTO amCommodityToCommonCritSaveOrUpdate(AmCommToCritSaveOrUpdateRequestDTO request) throws SQLException{
        AmCommToCritSaveOrUpdateRequestDTO response = new AmCommToCritSaveOrUpdateRequestDTO();
        List<AmCommToCrit> amCommToCommonCritList = request.getAuditCommodityCodeToCommonCritList();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<AmCommToCrit> commodityToCommonCritListFromDb = criteriaDAO.getAmCommToCritList(request.getCommRefNum(), businessUnitList);
        List<AmCommToCrit> updatedListOfCommodityToCommonCrit = new ArrayList<>();
        for(AmCommToCrit amCommToCommonCritRecord : amCommToCommonCritList){
            AmCommToCrit fectchedAmCommToCrit = null;
            AmCommToCrit amCommToCritUpdate = null;
            if(amCommToCommonCritRecord.getCritCode()==null || "".equals(amCommToCommonCritRecord.getCritCode())){
                response.setMessage("ENTER_VALID_COMMON_CRITERIA");
                continue;
            }
            AmCommCrit commCrit = criteriaDAO.getAmCommCrit(amCommToCommonCritRecord.getCritCode(), businessUnitList);
            if(commCrit == null){
              response.setMessage("ENTER_VALID_COMMON_CRITERIA");
              continue;
            }
            boolean found = false;
            for(int i = 0; i < commodityToCommonCritListFromDb.size() && !found; i++) {
                if (commodityToCommonCritListFromDb.get(i).getAmCommToCritPk() == amCommToCommonCritRecord.getAmCommToCritPk()) {
                    fectchedAmCommToCrit = commodityToCommonCritListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmCommToCrit);
            boolean canSave = false;

            AmCommToCrit updatesAmCommToCrit = new AmCommToCrit();
            BeanUtils.copyProperties(amCommToCommonCritRecord, updatesAmCommToCrit,PropertyHelper.getNullPropertyNames(amCommToCommonCritRecord));

            if (isNew) {
                canSave = true;
                amCommToCritUpdate = updatesAmCommToCrit;
            } else {
                String[] excludedProperties = {"amCommToCritPk","critDesc","dateModified","whoModified"};
                if(!request.isActivateCriterias()){
                    updatesAmCommToCrit.setrStatus("I");
                }
                canSave = PropertyHelper.isModified(fectchedAmCommToCrit, updatesAmCommToCrit, false, excludedProperties);
                amCommToCritUpdate = fectchedAmCommToCrit;
            }
            if (!canSave) {
                updatedListOfCommodityToCommonCrit.add(amCommToCritUpdate);
            }
            if (!canSave) {
                continue;
            }
            amCommToCritUpdate.setDateModified(dateUtils.getCurrentUTCDate());
            amCommToCritUpdate.setWhoModified(request.getLoginId());
            if (isNew){
                amCommToCritUpdate.setrStatus("A");
            } else {
                String[] excludedProperties = {"amCommToCritPk","whoModified","dateModified"};
                BeanUtils.copyProperties(updatesAmCommToCrit, amCommToCritUpdate, excludedProperties);
            }
            amCommToCritUpdate.setOrigBusinessUnit(commCrit.getBusinessUnit());
            if (isNull(amCommToCritUpdate.getCritCodeOrder()) && !isNull(commCrit.getCritCodeOrder())) {
                amCommToCritUpdate.setCritCodeOrder(commCrit.getCritCodeOrder());
            }
            criteriaDAO.writeAmCommToCrit(amCommToCritUpdate, isNew);
            updatedListOfCommodityToCommonCrit.add(amCommToCritUpdate);
        }

        List<AmCommToCrit> resp = criteriaDAO.getAmCommToCritList(request.getCommRefNum(), businessUnitList);
        response.setAuditCommodityCodeToCommonCritList(resp);
        return response;
    }


    public GetAmProcessCodesToCommonCritListResponseDTO getActivatedAndOrDeactivatedProcessToCommonCritRelList(GetAmProcessCodesToCommonCritListRequestDTO request){
        GetAmProcessCodesToCommonCritListResponseDTO response = new GetAmProcessCodesToCommonCritListResponseDTO();

        List<String> businessUnitList;
        if(request.getQueryLbu()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }

        List<AmProcessToCrit> processToCommonCritList = new ArrayList<>();
        if(!request.isGetAllRecords()){
            processToCommonCritList = criteriaDAO.getActiveOrDeactiveAmProcessToCritList(request.getProcessCode(), businessUnitList, request.isActivatedCriterias());
        }
        else{
            processToCommonCritList = criteriaDAO.getAmProcessToCritList(request.getProcessCode(), businessUnitList);
        }

        response.setProcessCodesToCommonCritList(processToCommonCritList);
        return response;

    }

    public AmProcessToCritSaveOrUpdateRequestDTO amProcessToCommonCritSaveOrUpdate(AmProcessToCritSaveOrUpdateRequestDTO request) throws SQLException{
        AmProcessToCritSaveOrUpdateRequestDTO response = new AmProcessToCritSaveOrUpdateRequestDTO();
        List<AmProcessToCrit> amProcessToCommonCritList = request.getAuditProcessCodeToCommonCritList();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<AmProcessToCrit> processToCommonCritListFromDb = criteriaDAO.getAmProcessToCritList(request.getProcessCode(), businessUnitList);
        List<AmProcessToCrit> updatedListOfProcessToCommonCrit = new ArrayList<>();
        for(AmProcessToCrit amProcessToCommonCritRecord : amProcessToCommonCritList){
            AmProcessToCrit fectchedAmProcessToCrit = null;
            AmProcessToCrit amProcessToCritUpdate = null;
            if(amProcessToCommonCritRecord.getCritCode()==null || "".equals(amProcessToCommonCritRecord.getCritCode())){
                response.setMessage("ENTER_VALID_COMMON_CRITERIA");
                continue;
            }
            AmCommCrit commCrit = criteriaDAO.getAmCommCrit(amProcessToCommonCritRecord.getCritCode(), businessUnitList);
            if(commCrit == null){
              response.setMessage("ENTER_VALID_COMMON_CRITERIA");
              continue;
            }
            boolean found = false;
            for(int i = 0; i < processToCommonCritListFromDb.size() && !found; i++) {
                if (processToCommonCritListFromDb.get(i).getAmProcessToCritPk() == amProcessToCommonCritRecord.getAmProcessToCritPk()) {
                    fectchedAmProcessToCrit = processToCommonCritListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmProcessToCrit);
            boolean canSave = false;

            AmProcessToCrit updatesProcessToCrit = new AmProcessToCrit();
            BeanUtils.copyProperties(amProcessToCommonCritRecord, updatesProcessToCrit,PropertyHelper.getNullPropertyNames(amProcessToCommonCritRecord));

            if (isNew) {
                canSave = true;
                amProcessToCritUpdate = updatesProcessToCrit;
            } else {
                String[] excludedProperties = {"amProcessToCritPk","critDesc","dateModified","whoModified"};
                if(!request.isActivateCriterias()){
                    updatesProcessToCrit.setrStatus("I");
                }
                canSave = PropertyHelper.isModified(fectchedAmProcessToCrit, updatesProcessToCrit, false, excludedProperties);
                amProcessToCritUpdate = fectchedAmProcessToCrit;
            }
            if (!canSave) {
                updatedListOfProcessToCommonCrit.add(amProcessToCritUpdate);
            }
            if (!canSave) {
                continue;
            }
            amProcessToCritUpdate.setDateModified(dateUtils.getCurrentUTCDate());
            amProcessToCritUpdate.setWhoModified(request.getLoginId());
            if (isNew){
                amProcessToCritUpdate.setrStatus("A");
            } else {
                String[] excludedProperties = {"amProcessToCritPk","whoModified","dateModified"};
                BeanUtils.copyProperties(updatesProcessToCrit, amProcessToCritUpdate, excludedProperties);
            }
            amProcessToCritUpdate.setOrigBusinessUnit(commCrit.getBusinessUnit());
            if (isNull(amProcessToCritUpdate.getCritCodeOrder()) && !isNull(commCrit.getCritCodeOrder())) {
                amProcessToCritUpdate.setCritCodeOrder(commCrit.getCritCodeOrder());
            }
            criteriaDAO.writeAmProcessToCrit(amProcessToCritUpdate, isNew);
            updatedListOfProcessToCommonCrit.add(amProcessToCritUpdate);
        }
        response.setAuditProcessCodeToCommonCritList(updatedListOfProcessToCommonCrit);
        return response;
    }

    public AuditTypeCommonCritResponseDTO getActivatedAndOrDeactivatedAuditTypeToCommonCritRelList(AuditTypeCommonCritRequestDTO request) throws Exception {
        AuditTypeCommonCritResponseDTO response = new AuditTypeCommonCritResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }
        List<AmAuditToCrit> auditToCommonCritList = new ArrayList<>();
        if(!request.isGetAllRecords()){
            auditToCommonCritList = criteriaDAO.getActiveOrDeactiveAmAuditTypeToCritList(request.getAuditTypeCode(), businessUnitList, request.isActivatedCriterias());
        }
        else{
            auditToCommonCritList = criteriaDAO.getAmAuditTypeToCritList(request.getAuditTypeCode(), businessUnitList);
        }
        response.setAuditTypeToCommonCritList(auditToCommonCritList);
        return response;
    }

    public AuditTypeCommonCritResponseDTO amAuditTypeToCommonCritSaveOrUpdate(AuditTypeCommCritSaveRequestDTO request) throws Exception {
        AuditTypeCommonCritResponseDTO response = new AuditTypeCommonCritResponseDTO();
        List<AmAuditToCrit> amAuditToCommonCritList = request.getAuditAuditTypeToCommonCritList();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<AmAuditToCrit> auditTypeToCommonCritListFromDb = criteriaDAO.getAmAuditTypeToCritList(request.getAuditTypeCode(), businessUnitList);
        List<AmAuditToCrit> updatedListOfAuditTypeToCommonCrit = new ArrayList<>();
        for(AmAuditToCrit amAuditTypeToCommonCritRecord : amAuditToCommonCritList){
            AmAuditToCrit fectchedAmAuditTypeToCrit = null;
            AmAuditToCrit amAuditTypeToCritUpdate = null;
            boolean found = false;
            if(amAuditTypeToCommonCritRecord.getCritCode()==null || "".equals(amAuditTypeToCommonCritRecord.getCritCode())){
                response.setMessage("ENTER_VALID_COMMON_CRITERIA");
                continue;
            }
            AmCommCrit commCrit = criteriaDAO.getAmCommCrit(amAuditTypeToCommonCritRecord.getCritCode(), businessUnitList);
            if(commCrit == null){
              response.setMessage("ENTER_VALID_COMMON_CRITERIA");
              continue;
            }
            for(int i = 0; i < auditTypeToCommonCritListFromDb.size() && !found; i++) {
                if (auditTypeToCommonCritListFromDb.get(i).getAmAuditToCritPk() == amAuditTypeToCommonCritRecord.getAmAuditToCritPk()) {
                    fectchedAmAuditTypeToCrit = auditTypeToCommonCritListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmAuditTypeToCrit);
            boolean canSave = false;

            AmAuditToCrit updatesAuditTypeToCrit = new AmAuditToCrit();
            BeanUtils.copyProperties(amAuditTypeToCommonCritRecord, updatesAuditTypeToCrit,PropertyHelper.getNullPropertyNames(amAuditTypeToCommonCritRecord));

            if (isNew) {
                canSave = true;
                amAuditTypeToCritUpdate = updatesAuditTypeToCrit;
            } else {
                String[] excludedProperties = {"amAuditToCritPk","critDesc","dateModified","whoModified"};
                if(!request.isActivateCriterias()){
                    updatesAuditTypeToCrit.setrStatus("I");
                }
                canSave = PropertyHelper.isModified(fectchedAmAuditTypeToCrit, updatesAuditTypeToCrit, false, excludedProperties);
                amAuditTypeToCritUpdate = fectchedAmAuditTypeToCrit;
            }
            if (!canSave) {
                updatedListOfAuditTypeToCommonCrit.add(amAuditTypeToCritUpdate);
            }
            if (!canSave) {
                continue;
            }
            amAuditTypeToCritUpdate.setDateModified(dateUtils.getCurrentUTCDate());
            amAuditTypeToCritUpdate.setWhoModified(request.getLoginId());
            if (isNew){
                amAuditTypeToCritUpdate.setrStatus("A");
            } else {
                String[] excludedProperties = {"amAuditToCritPk","whoModified","dateModified"};
                BeanUtils.copyProperties(updatesAuditTypeToCrit, amAuditTypeToCritUpdate, excludedProperties);
            }
            amAuditTypeToCritUpdate.setOrigBusinessUnit(commCrit.getBusinessUnit());
            if (isNull(amAuditTypeToCritUpdate.getCritCodeOrder()) && !isNull(commCrit.getCritCodeOrder())) {
                amAuditTypeToCritUpdate.setCritCodeOrder(commCrit.getCritCodeOrder());
            }
            criteriaDAO.writeAmAuditTypeToCrit(amAuditTypeToCritUpdate, isNew);
            updatedListOfAuditTypeToCommonCrit.add(amAuditTypeToCritUpdate);
        }
        response.setAuditTypeToCommonCritList(updatedListOfAuditTypeToCommonCrit);
        return response;
    }

    public GetPartGroupResponseDTO getPartGroupForPartGroupToCommonInAudit(GetPartGroupForAMRequestDTO request){
        GetPartGroupResponseDTO response = new GetPartGroupResponseDTO();
//        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        GBusinessUnit gBusUnit =  businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        if(gBusUnit == null && !isNullorEmpty(request.getBusinessUnit())){
            gBusUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        }
        List<String> businessUnitList = null;
        if ("T".equals(gBusUnit.getBuIsMasterBu())) {
            if(request.isUsingChildren()) {
                businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
            } else {
                businessUnitList = new ArrayList<>();
                businessUnitList.add(userInfo.getBusinessUnit());
            }
        } else {
            if(!isNullorEmpty(request.getBusinessUnit())) {
                businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            }
            else {
                businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            }
        }
        List<GPartGroup> partGroupList = gPartGroupDAO.getPartGroupForPartGroupQuery(businessUnitList, request.getPartGroup(), request.getDescription());
        response.setPartGroupList(partGroupList);
        return response;
    }

    public GetAmPartGroupToCommonCritListResponseDTO getActivatedAndOrDeactivatedPartGroupToCommonCritRelList(GetAmPartGroupToCommonCritListRequestDTO request){
        GetAmPartGroupToCommonCritListResponseDTO response = new GetAmPartGroupToCommonCritListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }
        List<AmPgrpToCrit> partGroupToCommonCritList = new ArrayList<>();
        if(!request.isGetAllRecords()){
            partGroupToCommonCritList = criteriaDAO.getActiveOrDeactiveAmPartGroupToCritList(request.getPartGroup(), businessUnitList, request.isActivatedCriterias());
        }
        else{
            partGroupToCommonCritList = criteriaDAO.getAmPartGroupToCritList(request.getPartGroup(), businessUnitList);
        }

        response.setPartGroupToCommonCritList(partGroupToCommonCritList);
        return response;
    }


    public AmPartGroupToCritSaveOrUpdateRequestDTO amPartGroupToCommonCritSaveOrUpdate(AmPartGroupToCritSaveOrUpdateRequestDTO request) throws SQLException{
        AmPartGroupToCritSaveOrUpdateRequestDTO response = new AmPartGroupToCritSaveOrUpdateRequestDTO();
        List<AmPgrpToCrit> amPartGroupToCommonCritList = request.getAuditPgrpToCommonCritList();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<AmPgrpToCrit> partGroupToCommonCritListFromDb = criteriaDAO.getAmPartGroupToCritList(request.getPartGroup(), businessUnitList);
        List<AmPgrpToCrit> updatedListOfPartGroupToCommonCrit = new ArrayList<>();
        for(AmPgrpToCrit amProcessToCommonCritRecord : amPartGroupToCommonCritList){
            AmPgrpToCrit fectchedAmPartGroupToCrit = null;
            AmPgrpToCrit amPartGroupToCritUpdate = null;
            if(amProcessToCommonCritRecord.getCritCode()==null || "".equals(amProcessToCommonCritRecord.getCritCode())){
                response.setMessage("ENTER_VALID_COMMON_CRITERIA");
                continue;
            }
            AmCommCrit commCrit = criteriaDAO.getAmCommCrit(amProcessToCommonCritRecord.getCritCode(), businessUnitList);
            if(commCrit == null){
              response.setMessage("ENTER_VALID_COMMON_CRITERIA");
              continue;
            }
            boolean found = false;
            for(int i = 0; i < partGroupToCommonCritListFromDb.size() && !found; i++) {
                if (partGroupToCommonCritListFromDb.get(i).getAmPgrpToCritPk() == amProcessToCommonCritRecord.getAmPgrpToCritPk()) {
                    fectchedAmPartGroupToCrit = partGroupToCommonCritListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmPartGroupToCrit);
            boolean canSave = false;

            AmPgrpToCrit updatesPartGroupToCrit = new AmPgrpToCrit();
            BeanUtils.copyProperties(amProcessToCommonCritRecord, updatesPartGroupToCrit,PropertyHelper.getNullPropertyNames(amProcessToCommonCritRecord));

            if (isNew) {
                canSave = true;
                amPartGroupToCritUpdate = updatesPartGroupToCrit;
            } else {
                String[] excludedProperties = {"amPgrpToCritPk","critDesc","dateModified","whoModified"};
                if(!request.isActivateCriterias()){
                    updatesPartGroupToCrit.setrStatus("I");
                }
                canSave = PropertyHelper.isModified(fectchedAmPartGroupToCrit, updatesPartGroupToCrit, false, excludedProperties);
                amPartGroupToCritUpdate = fectchedAmPartGroupToCrit;
            }
            if (!canSave) {
                updatedListOfPartGroupToCommonCrit.add(amPartGroupToCritUpdate);
            }
            if (!canSave) {
                continue;
            }
            amPartGroupToCritUpdate.setDateModified(dateUtils.getCurrentUTCDate());
            amPartGroupToCritUpdate.setWhoModified(request.getLoginId());
            if (isNew){
                amPartGroupToCritUpdate.setrStatus("A");
            } else {
                String[] excludedProperties = {"amPgrpToCritPk","whoModified","dateModified"};
                BeanUtils.copyProperties(updatesPartGroupToCrit, amPartGroupToCritUpdate, excludedProperties);
            }
            amPartGroupToCritUpdate.setOrigBusinessUnit(commCrit.getBusinessUnit());
            if (isNull(amPartGroupToCritUpdate.getCritCodeOrder()) && !isNull(commCrit.getCritCodeOrder())) {
                amPartGroupToCritUpdate.setCritCodeOrder(commCrit.getCritCodeOrder());
            }
            criteriaDAO.writeAmPartGroupToCrit(amPartGroupToCritUpdate, isNew);
            updatedListOfPartGroupToCommonCrit.add(amPartGroupToCritUpdate);
        }
        List<AmPgrpToCrit> resp = criteriaDAO.getAmPartGroupToCritList(request.getPartGroup(), businessUnitList);
        response.setAuditPgrpToCommonCritList(resp);
        return response;
    }

    public AuditSchedulingQueryResponseDTO getAuditSchedulingList(AuditSchedulingQueryRequestDTO request){
        AuditSchedulingQueryResponseDTO response = new AuditSchedulingQueryResponseDTO();
//        List<String> availableAuditTypes = auditDAO.getAvailableAuditTypes(request.getBusinessUnit());
//        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
//        List<String> auditTypesToView = allowDenyMap.get("AMTypesView");
//        List<String> auditTypesToEdit = allowDenyMap.get("AMTypesEdit");//            partNumbers = auditDAO.getPartsByAudit(audit.getAmSn(), audit.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        if(!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomer(userInfo.getRestrictCustomer());
        }
        List<AmRecord> tempList = auditDAO.getAuditSchedulingList(request, businessUnitList);
//        List<AuditListResultDTO> resultList = new ArrayList<>();
//        for(AuditListResultDTO audit: tempList){
//            boolean isAllowedToView = true;
//            List<String> partNumbers = new ArrayList<>();
//            if(partNumbers.size()>0){
//                for(String partNumber: partNumbers){
//                    if(isAllowedToView && exportLicenseSvc.exportRestricted(partNumber, "", Boolean.TRUE)){
//                        isAllowedToView = false;
//                    }
//                }
//            }
//            if(isAllowedToView){
//                resultList.add(audit);
//            }
//        }sdsdi,.lfnghs
//        HashMap<String, String> auditTypesAvailableToViewOnly = new HashMap<>();
//
//        //AuditTypes which are available to view and/or edit
//        for(String key: auditTypesToView){
//            auditTypesAvailableToViewOnly.put(key, key);    //Key and value both are samejfggvybnyg
//        }
//
//        //Keep AuditTypes which are available to view only(not available for edit)
//        for(String key: auditTypesToEdit){
//            auditTypesAvailableToViewOnly.remove(key);    //Key and value both are same
//        }
//        for(AuditListResultDTO audit : resultList){
//            if (auditTypesAvailableToViewOnly.containsKey(audit.getAuditType())) {
//                audit.setIsAuditViewOnly(Boolean.TRUE);
//            }else{
//                audit.setIsAuditViewOnly(Boolean.FALSE);
//            }
//        }
        response.setAmRecordList(tempList);
        return response;
    }

    public List<AmType> getAuditSchedulingTypeSelect(AuditSchedulingTypeRequestDTO request) throws Exception {

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<AcSecurityGroupDTO> securityGroupList = securityDAO.getSecurityGroups(request.getLoginID(), request.getBusinessUnit());
        List<String> securityGroup = new ArrayList();

        for (AcSecurityGroupDTO securityGroupList1 : securityGroupList) {
             securityGroup.add(securityGroupList1.getSecurityGroup());
        }

        List<String> AMTypesToCreate = securityDAO.getUserAMTypesCreate(request.getBusinessUnit(), businessUnitList, securityGroup);
        List<AmType> response = auditDAO.getAmTypeForScheduling(businessUnitList, AMTypesToCreate);

        return response;
    }


    public AmAuditToCommSaveOrDeleteRequestDTO saveAmAuditToComm(AmAuditToCommSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToCommSaveOrDeleteRequestDTO response = new AmAuditToCommSaveOrDeleteRequestDTO();
        List<AmAuditToComm> amAuditToCommList = request.getAmAuditToCommList();
        /**commodity validation starts*/
        AmRecord amRecord = auditDAO.getAmRecord(request.getAmsn(), userInfo.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
        AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), businessUnits);
        for(AmAuditToComm amAuditToComm : amAuditToCommList){
            if(("V").equals(amType.getCommodityValidate())){
                GCommCode commodityCode = gCommCodeDAO.getCommodityCode(amAuditToComm.getCommRefNum(), businessUnits);
                if(commodityCode == null){
                    response.setMessage("COMMODITY_CODE_NOT_FOUND");
                    return response;
                }
            }
        }
        /**commodity validation ends*/
//        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<Object[]> objectList = auditDAO.getAmAuditToCommCodeTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToComm> amAuditToCommListFromDb = loadAmAuditToComm(objectList);
//        List<AmAuditToComm> updatedListOfAmAuditToComm = new ArrayList<>();
        for(AmAuditToComm amAuditToCommRecord : amAuditToCommList){
            AmAuditToComm fectchedAmAuditToComm = null;
            AmAuditToComm amAuditToCommUpdate = null;
            boolean found = false;
            for(int i = 0; i < amAuditToCommListFromDb.size() && !found; i++) {
                if (amAuditToCommListFromDb.get(i).getCommRefNum().equals(amAuditToCommRecord.getCommRefNum())) {
                    fectchedAmAuditToComm = amAuditToCommListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmAuditToComm);
            boolean canSave = false;

            AmAuditToComm updatesAmAuditToComm = new AmAuditToComm();
            BeanUtils.copyProperties(amAuditToCommRecord, updatesAmAuditToComm,PropertyHelper.getNullPropertyNames(amAuditToCommRecord));

            if (isNew) {
                canSave = true;
                amAuditToCommUpdate = updatesAmAuditToComm;
            }
            if (!canSave) {
//                updatedListOfAmAuditToComm.add(amAuditToCommUpdate);
            }
            if (!canSave) {
                continue;
            }

            if (isNew){
                amAuditToCommUpdate.setDateModified(dateUtils.getCurrentUTCDate());
                amAuditToCommUpdate.setAmsn(request.getAmsn());
                auditDAO.saveAuditToCommodityData(amAuditToCommUpdate);
            }
//            updatedListOfAmAuditToComm.add(amAuditToCommUpdate);
        }
        List<Object[]> objectArrayList = auditDAO.getAmAuditToCommCodeTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToComm> updatedAmAuditToCommListFromDb = loadAmAuditToComm(objectArrayList);
        response.setAmAuditToCommList(updatedAmAuditToCommListFromDb);
        return response;
    }

    public AmAuditToCommSaveOrDeleteRequestDTO deleteAmAuditToComm(AmAuditToCommSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToCommSaveOrDeleteRequestDTO response = new AmAuditToCommSaveOrDeleteRequestDTO();
        List<AmAuditToComm> amAuditToCommList = request.getAmAuditToCommList();
        for(AmAuditToComm element : amAuditToCommList){
            auditDAO.deleteAuditToCommodityData(element);
        }
        List<Object[]> objectList = auditDAO.getAmAuditToCommCodeTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToComm> amAuditToCommListFromDb = loadAmAuditToComm(objectList);
        response.setAmAuditToCommList(amAuditToCommListFromDb);
        return response;
    }


    private List<AmAuditToComm> loadAmAuditToComm(List<Object[]> objectArrayList){
        List<AmAuditToComm> response = new ArrayList<>();
        for (Object[] temp : objectArrayList) {
            AmAuditToComm tempAmAuditToCommCodeObj = new AmAuditToComm();
            tempAmAuditToCommCodeObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToCommCodeObj.setCommRefNum((String) temp[1]);
            tempAmAuditToCommCodeObj.setBusinessUnit((String) temp[2]);
            tempAmAuditToCommCodeObj.setWhoModified((String) temp[3]);
            tempAmAuditToCommCodeObj.setDateModified((Date) temp[4]);
            tempAmAuditToCommCodeObj.setAmAuditToCommPk(((BigDecimal)temp[5]).longValueExact());
            tempAmAuditToCommCodeObj.setOrigBusinessUnit((String) temp[6]);
            tempAmAuditToCommCodeObj.setDescription((String) temp[7]);
            response.add(tempAmAuditToCommCodeObj);
        }

        return response;
    }

    public AmPassFailCodesResponseDTO getAmPassFailCodes(AmPassFailCodesRequestDTO req) {
        AmPassFailCodesResponseDTO response = new AmPassFailCodesResponseDTO();

        List<String> buList;
        if(req.getQueryLbu()){
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }

        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

        String rStatus = req.getrStatus();
        if(StringUtils.isEmpty(rStatus)) {
            rStatus = "A";
        }

        List<AmPfCodes> result = auditDAO.getAmPfCodes(req.getPfCode(), req.getPfCodeDesc(), req.getPfCodeStatus(), rStatus, buList);

        int max = (int)gSetup.getMaxRecordCount();
        if(max > 0 && result.size() > max) {
            response.setAmPfCodes(result.subList(0, max));
            response.setMaxExceeded(true);
        } else {
            response.setAmPfCodes(result);
            response.setMaxExceeded(false);
        }

        return response;
    }

    public AmObjectiveCommentsResponseDTO getObjectiveComments(AmObjectiveCommentsRequestDTO req) {
        AmObjectiveCommentsResponseDTO response = new AmObjectiveCommentsResponseDTO();

        List<String> buList;
        if(req.getQueryLbu()){
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }

        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

        String rStatus = req.getrStatus();
        if(StringUtils.isEmpty(rStatus)) {
            rStatus = "A";
        }

        List<AmObjComments> result = auditDAO.getObjectiveComments(req.getDescription(), buList, rStatus);
        int max = (int)gSetup.getMaxRecordCount();
        if(max > 0 && result.size() > max) {
            response.setObjectiveComments(result.subList(0, max));
            response.setMaxExceeded(true);
        } else {
            response.setObjectiveComments(result);
            response.setMaxExceeded(false);
        }

        return response;
    }

    @Transactional
    public AmPassFailCodeSaveResponseDTO saveAmPassFailCode(AmPassFailCodeSaveRequestDTO req) throws Exception {
        AmPassFailCodeSaveResponseDTO response = new AmPassFailCodeSaveResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        AmPfCodes rec = null;
        boolean newCode = req.getAmPfCodesPk() == 0;
        boolean isReactivate = req.isReactivate();
        if(req.getAmPfCodesPk() > 0) {
            // get existing record
            rec = auditDAO.getAmPfCode(session, req.getAmPfCodesPk());
            if(rec == null) {
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            }
            if(!req.getPfCode().equals(rec.getPfCode())) {
                newCode = true;
                isReactivate = false;
            }
        } else {
            // new record
            rec = new AmPfCodes();
            rec.setBusinessUnit(userInfo.getBusinessUnit());
            rec.setRStatus("A");
        }

        if (newCode || isReactivate) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(AmPfCodes.class,
                    "pfCode", req.getPfCode(),
                    req.getBusinessUnit(), newCode, isReactivate);
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        if (req.getAmPfCodesPk() > 0) {
            rec.setRStatus(req.getrStatus());
        }
        rec.setPfCode(req.getPfCode());
        rec.setPfCodeDesc(req.getPfCodeDesc());
        rec.setPfCodeStatus(req.getPfCodeStatus());
        rec.setDateRevised(dateUtils.getCurrentUTCDate());
        rec.setRevisedBy(userInfo.getLoginId());
        auditDAO.saveAmPfCode(session, rec, req.getAmPfCodesPk() == 0);

        response.setAmPfCodesRec(rec);
        response.setSuccess(true);

        return response;
    }

    @Transactional
    public AmObjectiveCommentSaveResponseDTO saveAmObjectiveComment(AmObjectiveCommentSaveRequestDTO req) throws Throwable {
        AmObjectiveCommentSaveResponseDTO response = new AmObjectiveCommentSaveResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        AmObjComments rec = null;
        boolean newCode = req.getAmObjCommentsPk() == 0;
        boolean isReactivate = req.isReactivate();

        if (req.getAmObjCommentsPk() > 0) {
            // get existing record
            rec = auditDAO.getObjectiveComment(session, req.getAmObjCommentsPk());
            if(rec == null) {
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            }
            if(!req.getShortDesc().equals(rec.getShortDesc())) {
                newCode = true;
                isReactivate = false;
            }
        } else {
            // new record
            rec = new AmObjComments();
            rec.setBusinessUnit(userInfo.getBusinessUnit());
            rec.setRStatus("A");
            rec.setObjCommentMtsn(0L);
        }

        if (newCode || isReactivate) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(AmObjComments.class,
                    "shortDesc", req.getShortDesc(),
                    req.getBusinessUnit(), newCode, isReactivate);
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        if(req.isCommentChanged()) {
            long curMtsn = 0;
            if(rec.getObjCommentMtsn() != null) {
                curMtsn = rec.getObjCommentMtsn();
            }
            long newMtsn = memoService.saveMemoHtml("AM", rec.getBusinessUnit(), req.getMemoText(), curMtsn);
            rec.setObjCommentMtsn(newMtsn);
        }

        if (req.getAmObjCommentsPk() > 0) {
            rec.setRStatus(req.getrStatus());
        }
        rec.setShortDesc(req.getShortDesc());
        rec.setWhoModified(userInfo.getLoginId());
        Date now = utilDAO.getCurrentUTCDate();
        rec.setDateModified(now);

        auditDAO.saveObjectiveComment(session, rec, req.getAmObjCommentsPk() == 0);

        response.setObjectiveComment(rec);
        response.setSuccess(true);

        return response;
    }

    public AmAuditToPartNumberSaveOrDeleteRequestDTO saveAmAuditToPartNumber(AmAuditToPartNumberSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToPartNumberSaveOrDeleteRequestDTO response = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
        List<AmAuditToPn> amAuditToPnList = request.getAmAuditToPnList();
//        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<Object[]> objectList = auditDAO.getAmAuditToPartNumTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToPn> amAuditToPnListFromDb = loadAmAuditToPartNumber(objectList);

        /**Part number validation starts*/
        AmRecord amRecord = auditDAO.getAmRecord(request.getAmsn(), userInfo.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
        AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), businessUnits);
        for(AmAuditToPn amAuditToPnRecord : amAuditToPnList){
            if(("V").equals(amType.getPnValidate())){
                GItemMaster gItem = itemDAO.getItemMaster(amAuditToPnRecord.getPartNumber(), businessUnits);
                if(gItem == null){
                    response.setMessage("ENTERED_PART_NOT_FOUND");
                    return response;
                }
            }
        }
        /**Part number validation ends*/
        for(AmAuditToPn amAuditToPnRecord : amAuditToPnList){
            AmAuditToPn fectchedAmAuditToPn = null;
            AmAuditToPn amAuditToPnUpdate = null;
            boolean found = false;
            for(int i = 0; i < amAuditToPnListFromDb.size() && !found; i++) {
                if (amAuditToPnListFromDb.get(i).getPartNumber().equals(amAuditToPnRecord.getPartNumber())) {
                    fectchedAmAuditToPn = amAuditToPnListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmAuditToPn);
            boolean canSave = false;

            AmAuditToPn updatesAmAuditToPn = new AmAuditToPn();
            BeanUtils.copyProperties(amAuditToPnRecord, updatesAmAuditToPn,PropertyHelper.getNullPropertyNames(amAuditToPnRecord));

            if (isNew) {
                canSave = true;
                amAuditToPnUpdate = updatesAmAuditToPn;
            }
            if (!canSave) {
                continue;
            }

            if (isNew){
                amAuditToPnUpdate.setDateModified(dateUtils.getCurrentUTCDate());
                amAuditToPnUpdate.setAmsn(request.getAmsn());
                auditDAO.saveAuditToPartNumberData(amAuditToPnUpdate);
            }
        }
        List<Object[]> objectArrayList = auditDAO.getAmAuditToPartNumTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToPn> updatedAmAuditToPnListFromDb = loadAmAuditToPartNumber(objectArrayList);
        response.setAmAuditToPnList(updatedAmAuditToPnListFromDb);
        return response;
    }

    private List<AmAuditToPn> loadAmAuditToPartNumber(List<Object[]> objectArrayList){
        List<AmAuditToPn> response = new ArrayList<>();
        for (Object[] temp : objectArrayList) {
            AmAuditToPn tempAmAuditToPartNumberObj = new AmAuditToPn();
            tempAmAuditToPartNumberObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToPartNumberObj.setPartNumber((String) temp[1]);
            tempAmAuditToPartNumberObj.setPartRevision((String) temp[2]);
            tempAmAuditToPartNumberObj.setWhoModified((String) temp[3]);
            tempAmAuditToPartNumberObj.setDateModified((Date) temp[4]);
            tempAmAuditToPartNumberObj.setBusinessUnit((String) temp[5]);
            tempAmAuditToPartNumberObj.setAmAuditToPnPk(((BigDecimal)temp[6]).longValueExact());
            tempAmAuditToPartNumberObj.setOrigBusinessUnit((String) temp[7]);
            tempAmAuditToPartNumberObj.setDescription((String) temp[8]);
            response.add(tempAmAuditToPartNumberObj);
        }

        return response;
    }

    public AmAuditToPartNumberSaveOrDeleteRequestDTO deleteAmAuditToPartNumber(AmAuditToPartNumberSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToPartNumberSaveOrDeleteRequestDTO response = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
        List<AmAuditToPn> amAuditToPnList = request.getAmAuditToPnList();
        for(AmAuditToPn element : amAuditToPnList){
            auditDAO.deleteAuditToPnData(element);
        }
        List<Object[]> objectList = auditDAO.getAmAuditToPartNumTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToPn> amAuditToPnListFromDb = loadAmAuditToPartNumber(objectList);
        response.setAmAuditToPnList(amAuditToPnListFromDb);
        return response;
    }

    public AmAuditToPartGroupSaveOrDeleteRequestDTO saveAmAuditToPartGroup(AmAuditToPartGroupSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToPartGroupSaveOrDeleteRequestDTO response = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
        List<AmAuditToPgrp> amAuditToPgrpList = request.getAmAuditToPartGrp();
        /**Part group validation starts*/
        AmRecord amRecord = auditDAO.getAmRecord(request.getAmsn(), userInfo.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
        AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), businessUnits);
        for(AmAuditToPgrp amAuditToPgrp : amAuditToPgrpList){
            if(("V").equals(amType.getPartgroupValidate())){
                GPartGroup partGroup = gPartGroupDAO.getPartGroup(amAuditToPgrp.getPartGroup(), businessUnits);
                if(partGroup == null){
                    response.setMessage("PART_GROUP_NOT_FOUND");
                    return response;
                }
            }
        }
        /**Part number validation ends*/
        List<Object[]> objectList = auditDAO.getAmAuditToPgrpTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToPgrp> AmAuditToPgrpListFromDb = loadAmAuditToPartGroup(objectList);
        for(AmAuditToPgrp amAuditToPgrpRecord : amAuditToPgrpList){
            AmAuditToPgrp fectchedAmAuditToPgrp = null;
            AmAuditToPgrp amAuditToPgrpUpdate = null;
            boolean found = false;
            for(int i = 0; i < AmAuditToPgrpListFromDb.size() && !found; i++) {
                if (AmAuditToPgrpListFromDb.get(i).getPartGroup().equals(amAuditToPgrpRecord.getPartGroup())) {
                    fectchedAmAuditToPgrp = AmAuditToPgrpListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmAuditToPgrp);
            boolean canSave = false;

            AmAuditToPgrp updatesAmAuditToPgrp = new AmAuditToPgrp();
            BeanUtils.copyProperties(amAuditToPgrpRecord, updatesAmAuditToPgrp,PropertyHelper.getNullPropertyNames(amAuditToPgrpRecord));

            if (isNew) {
                canSave = true;
                amAuditToPgrpUpdate = updatesAmAuditToPgrp;
            }
            if (!canSave) {
                continue;
            }

            if (isNew){
                amAuditToPgrpUpdate.setDateModified(dateUtils.getCurrentUTCDate());
                amAuditToPgrpUpdate.setAmsn(request.getAmsn());
                auditDAO.saveAuditToPartGroupData(amAuditToPgrpUpdate);
            }
        }
        List<Object[]> objectArrayList = auditDAO.getAmAuditToPgrpTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToPgrp> updatedAmAuditToPgrpListFromDb = loadAmAuditToPartGroup(objectArrayList);
        response.setAmAuditToPartGrp(updatedAmAuditToPgrpListFromDb);
        return response;
    }

    private List<AmAuditToPgrp> loadAmAuditToPartGroup(List<Object[]> objectArrayList){
        List<AmAuditToPgrp> response = new ArrayList<>();
        for (Object[] temp : objectArrayList) {
            AmAuditToPgrp tempAmAuditToPartGroupObj = new AmAuditToPgrp();
            tempAmAuditToPartGroupObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToPartGroupObj.setPartGroup((String) temp[1]);
            tempAmAuditToPartGroupObj.setBusinessUnit((String) temp[2]);
            tempAmAuditToPartGroupObj.setWhoModified((String) temp[3]);
            tempAmAuditToPartGroupObj.setDateModified((Date) temp[4]);
            tempAmAuditToPartGroupObj.setAmAuditToPgrpPk(((BigDecimal)temp[5]).longValueExact());
            tempAmAuditToPartGroupObj.setOrigBusinessUnit((String) temp[6]);
            tempAmAuditToPartGroupObj.setDescription((String) temp[7]);
            response.add(tempAmAuditToPartGroupObj);
        }

        return response;
    }

    public AmAuditToPartGroupSaveOrDeleteRequestDTO deleteAmAuditToPartGroup(AmAuditToPartGroupSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToPartGroupSaveOrDeleteRequestDTO response = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
        List<AmAuditToPgrp> amAuditToPgrpList = request.getAmAuditToPartGrp();
        for(AmAuditToPgrp element : amAuditToPgrpList){
            auditDAO.deleteAuditTopartGroupData(element);
        }
        List<Object[]> objectList = auditDAO.getAmAuditToPgrpTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToPgrp> amAuditToPgrpListFromDb = loadAmAuditToPartGroup(objectList);
        response.setAmAuditToPartGrp(amAuditToPgrpListFromDb);

        return response;
    }

    public AmAuditToProcessCodeSaveOrDeleteRequestDTO saveAmAuditToProcessCode(AmAuditToProcessCodeSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToProcessCodeSaveOrDeleteRequestDTO response = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
        List<AmAuditToProc> amAuditToProcList = request.getAmAuditToProcessCode();
        /**process code validation starts*/
        AmRecord amRecord = auditDAO.getAmRecord(request.getAmsn(), userInfo.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
        AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), businessUnits);
        for(AmAuditToProc amAuditToProc : amAuditToProcList){
            if(("V").equals(amType.getProcessValidate())){
                GProcessCodes processCode = gprocessCodesDAO.getProcessCode(amAuditToProc.getProcessCode(), businessUnits, EnumTypes.MODULE_NAME.AM, false);
                if(processCode == null){
                    response.setMessage("PROCESS_CODE_NOT_FOUND");
                    return response;
                }
            }
        }
        /**Part number validation ends*/
        List<Object[]> objectList = auditDAO.getAmAuditToProcTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToProc> AmAuditToProcListFromDb = loadAmAuditToProcessCode(objectList);
        for(AmAuditToProc amAuditToProcRecord : amAuditToProcList){
            AmAuditToProc fectchedAmAuditToProc = null;
            AmAuditToProc amAuditToProcUpdate = null;
            boolean found = false;
            for(int i = 0; i < AmAuditToProcListFromDb.size() && !found; i++) {
                if (AmAuditToProcListFromDb.get(i).getProcessCode().equals(amAuditToProcRecord.getProcessCode())) {
                    fectchedAmAuditToProc = AmAuditToProcListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fectchedAmAuditToProc);
            boolean canSave = false;

            AmAuditToProc updatesAmAuditToProc = new AmAuditToProc();
            BeanUtils.copyProperties(amAuditToProcRecord, updatesAmAuditToProc,PropertyHelper.getNullPropertyNames(amAuditToProcRecord));

            if (isNew) {
                canSave = true;
                amAuditToProcUpdate = updatesAmAuditToProc;
            }
            if (!canSave) {
                continue;
            }

            if (isNew){
                amAuditToProcUpdate.setDateModified(dateUtils.getCurrentUTCDate());
                amAuditToProcUpdate.setAmsn(request.getAmsn());
                auditDAO.saveAuditToProcessCodeData(amAuditToProcUpdate);
            }
        }
        List<Object[]> objectArrayList = auditDAO.getAmAuditToProcTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToProc> updatedAmAuditToProcListFromDb = loadAmAuditToProcessCode(objectArrayList);
        response.setAmAuditToProcessCode(updatedAmAuditToProcListFromDb);
        return response;
    }

    private List<AmAuditToProc> loadAmAuditToProcessCode(List<Object[]> objectArrayList){
        List<AmAuditToProc> response = new ArrayList<>();
        for (Object[] temp : objectArrayList) {
            AmAuditToProc tempAmAuditToProcessObj = new AmAuditToProc();
            tempAmAuditToProcessObj.setAmsn(((BigDecimal)temp[0]).longValueExact());
            tempAmAuditToProcessObj.setProcessCode((String) temp[1]);
            tempAmAuditToProcessObj.setBusinessUnit((String) temp[2]);
            tempAmAuditToProcessObj.setWhoModified((String) temp[3]);
            tempAmAuditToProcessObj.setDateModified((Date) temp[4]);
            tempAmAuditToProcessObj.setAmAuditToProcPk(((BigDecimal)temp[5]).longValueExact());
            tempAmAuditToProcessObj.setOrigBusinessUnit((String) temp[6]);
            tempAmAuditToProcessObj.setDescription((String) temp[7]);
            response.add(tempAmAuditToProcessObj);
        }

        return response;
    }

    public AmAuditToProcessCodeSaveOrDeleteRequestDTO deleteAmAuditToProcessCode(AmAuditToProcessCodeSaveOrDeleteRequestDTO request) throws SQLException{
        AmAuditToProcessCodeSaveOrDeleteRequestDTO response = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
        List<AmAuditToProc> amAuditToProcList = request.getAmAuditToProcessCode();
        for(AmAuditToProc element : amAuditToProcList){
            auditDAO.deleteAuditToProcessCodeData(element);
        }
        List<Object[]> objectList = auditDAO.getAmAuditToProcTab(request.getAmsn(), userInfo.getBusinessUnit());
        List<AmAuditToProc> amAuditToProcListFromDb = loadAmAuditToProcessCode(objectList);
        response.setAmAuditToProcessCode(amAuditToProcListFromDb);

        return response;
    }

    public AuditListResponseDTO deleteScheduledAudit(AmDeleteScheduledAuditRequestDTO request) throws Throwable {
        auditDAO.deleteScheduledAudit(request.getAmsn(), request.getBusinessUnit());
        QueryRequestDTO query = new QueryRequestDTO();
        query.setConditions(request.getConditions());
        query.setQueryType(request.getQueryType());
        if(request.getLoadOptions() != null){
            query.setLoadOptions(request.getLoadOptions());
        }
        AuditListResponseDTO response = new AuditListResponseDTO();
        if( !isNullorEmpty(request.getQueryType()) && !isNullorEmpty(request.getConditions()) ) {
            response = queryAuditList(query);
        } else {
            response.setAuditResponseDTO(new ArrayList<>());
        }
        return response;
    }

    public AuditListResponseDTO reactivateScheduledAudit(AmReactivateScheduledAuditRequestDTO request) throws Throwable {
        auditDAO.reactivateScheduledAudit(request.getAmsn(), request.getBusinessUnit());
        QueryRequestDTO query = new QueryRequestDTO();
        query.setConditions(request.getConditions());
        query.setQueryType(request.getQueryType());
        query.setrStatus(request.getrStatus());
        AuditListResponseDTO response = queryAuditList(query);
        return response;
    }

    public AmPwadminDTO getAmPwadmin() throws Exception{
        AmPwadminDTO response = new AmPwadminDTO();

        AmPwadmin amPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), AmPwadmin.class);

        response.setPwadmin(amPwAdmin);
        return response;
    }

    @Transactional
    public AmReverseAuditResponseDTO reverseAudit(AmReverseAuditRequestDTO request) throws Exception{
        AmReverseAuditResponseDTO response = new AmReverseAuditResponseDTO();
        AmRecord oldAmRecord = new AmRecord();
        Session session = sessionFactory.getCurrentSession();

        AmRecord amRecord = auditDAO.getAmRecord(session, request.getAmsn(), request.getBusinessUnit());
        if (amRecord != null) {
            BeanUtils.copyProperties(amRecord, oldAmRecord);
        }

        List<String> businessUnits = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
        AmType amType = auditDAO.getAmType(amRecord.getAuditType(), amRecord.getAuditTypeRev(), businessUnits);

        switch (amRecord.getAuditStatus()){
            case "C":
                amRecord.setDateCompleted(null);
                amRecord.setAuditStatus("S");
                amRecord.setInspBy(null);
                amRecord.setWhoModified(userInfo.getLoginId());
                amRecord.setDateModified(utilDAO.getCurrentUTCDate());
                amRecord.setRevision(amRecord.getRevision() + 1);
                amRecord.setEscsn((auditDAO.maxEscsn(session, request.getAmsn(), request.getBusinessUnit()) + 1));

                if (shouldUpdateEscalationFields(amRecord, oldAmRecord, amType)) {
                    setAmRecordEscalationFields(amRecord, amType);
                }

                if(request.isClearReview()){
                    amRecord.setAuditApproved("F");
                    amRecord.setDateApproved(null);
                    amRecord.setWhoApproved(null);
                }

                updateAmRecordWithOptimisticLock(session, amRecord, false);

                break;
            case "S":
                amRecord.setDateStarted(null);
                amRecord.setAuditStatus("W");
                amRecord.setTotalPossible(BigDecimal.ZERO);
                amRecord.setTotalScore(BigDecimal.ZERO);
                amRecord.setTotalWeighted(BigDecimal.ZERO);
                amRecord.setTotalPosWeighted(BigDecimal.ZERO);
                amRecord.setPcntPassed(BigDecimal.ZERO);
                amRecord.setStartedBy(null);
                amRecord.setDateModified(utilDAO.getCurrentUTCDate());
                amRecord.setWhoModified(userInfo.getLoginId());
                amRecord.setRevision(1);
                amRecord.setEscsn((auditDAO.maxEscsn(session, request.getAmsn(), request.getBusinessUnit()) + 1));

                amRecord.setAuditApproved("F");
                amRecord.setWhoApproved(null);
                amRecord.setDateApproved(null);

                if (shouldUpdateEscalationFields(amRecord, oldAmRecord, amType)) {
                    setAmRecordEscalationFields(amRecord, amType);
                }

                auditDAO.deleteAmRecordHistory(session, request.getAmsn(), request.getBusinessUnit());
                auditDAO.deleteAmResult(session, request.getAmsn(), request.getBusinessUnit());
                auditDAO.deleteAmResultHistory(session, request.getAmsn(), request.getBusinessUnit());

                updateAmRecordWithOptimisticLock(session, amRecord, false);

                break;
            default:
                response.setMessage("STATUS_NOT_BE_REVERSED");
                return response;
        }

        response.setAmRecord(amRecord);

        return response;
    }

    public CreateOrUpdateAuditRequestDTO auditInitiate(AuditInitiateRequestDTO request) throws Exception {
        CreateOrUpdateAuditRequestDTO response = new CreateOrUpdateAuditRequestDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        //When Initiating Audit Record We need to get the latest revision of AM Type
        AmType amType = auditDAO.getAmType(request.getAuditType(), 0, businessUnits);


        String validationResponse = validateInitiation(request, amType);
        if (!isNullorEmpty(validationResponse)) {
            response.setMessage(validationResponse);
            return response;
        }

        List<AmResult> amResultCriteriaList = getCriteriaList(request, amType, businessUnits);
        if (amResultCriteriaList.isEmpty()) {
            response.setMessage("NO_CRITERIA_EXIST");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            return response;
        }

        if (request.isIsPreview()) {
            List<CriteriaDetailsResponseDTO> criteriaList = generateResponseForPreview(amResultCriteriaList, businessUnits);
            response.setCriteriaDetailsResponseListDTO(criteriaList);
            return response;
        }

        AmRecord amRecord = auditDAO.getAmRecord(request.getAmsn(), request.getBusinessUnit());
        // Update to latest audit type revision when initiating the audit
        if(amRecord.getAuditTypeRev() != amType.getTypeRev()){
            amRecord.setAuditTypeRev(amType.getTypeRev());
            // This ensures that when an audit transitions from W to S, it uses the latest type revision
        }
        for (AmResult amResult: amResultCriteriaList) {
            amResult.setResultAttachmentGrp(attachmentsService.copyDmTemplates(amResult.getAttachmentGrpTemplate(),
                    "AM", "AM", amResult.getOrigBusinessUnit(), amResult.getBusinessUnit()));
            auditDAO.updateAmResult(amResult, true);
            insertRecordOnDmWhere(amRecord, amResult.getCritCode(), amResult.getInstAttachmentGrp(), "Inserted Criteria Instructions");
            insertRecordOnDmWhere(amRecord, amResult.getCritCode(), amResult.getResultAttachmentGrp(), "Results");
        }
        AmRecord oldAmRecord = new AmRecord();
        BeanUtils.copyProperties(amRecord, oldAmRecord);
        Date now = dateUtils.getCurrentUTCDate();
        amRecord.setAuditStatus("S");
        amRecord.setStartedBy(userInfo.getLoginId());
        amRecord.setWhoModified(userInfo.getLoginId());
        amRecord.setDateModified( now );
        amRecord.setDateStarted( now );
        amRecord.setRevision(amRecord.getRevision() + 1);
        if (shouldUpdateEscalationFields(amRecord, oldAmRecord, amType)) {
            setAmRecordEscalationFields(amRecord, amType);
        }
        if (!isNullorEmpty(request.getFactoryCode())) {
            amRecord.setFactoryCode(request.getFactoryCode());
        }
        if (!isNullorEmpty(request.getProject())) {
            amRecord.setProject(request.getProject());
        }
        if (!isNullorEmpty(request.getLocationCode())) {
            amRecord.setLocation(request.getLocationCode());
        }
        if (!isNullorEmpty(request.getSupplier())) {
            amRecord.setSupplier(request.getSupplier());
        }
        if (!isNullorEmpty(request.getSiteCode())) {
            amRecord.setSiteCode(request.getSiteCode());
        }
        updateAmRecordWithOptimisticLock(amRecord, false);
        response.setAmRecord(amRecord);

        return response;
    }

    private String validateInitiation(AuditInitiateRequestDTO request, AmType amType) throws JsonProcessingException {
        List<ValidationResponse> fails = new ArrayList<>();

        ValidationType validation = ValidationType.fromString(amType.getSupplierValidate());
        ResultAndMessage resultPair = validationService.validateSupplier(request.getSupplier(), request.getBusinessUnit(),
                validation);
        if (addThisFailure(resultPair, validation, request.isUserAcceptedAllWarnings())) {
            fails.add(new ValidationResponse("SUPPLIER", validation.getText()));
        }

        validation = ValidationType.fromString(amType.getSiteCodeValidate());
        resultPair = validationService.validateSupplierSite(request.getSiteCode(), request.getBusinessUnit(), validation,
                request.getSupplier());
        if (addThisFailure(resultPair, validation, request.isUserAcceptedAllWarnings())) {
            fails.add(new ValidationResponse("SITE_CODE", validation.getText()));
        }

        validation = ValidationType.fromString(amType.getLocationValidate());
        resultPair = validationService.validateLocation(request.getLocationCode(), request.getBusinessUnit(), validation,
                EnumTypes.MODULE_NAME.AM, "F", null);
        if (addThisFailure(resultPair, validation, request.isUserAcceptedAllWarnings())) {
            fails.add(new ValidationResponse("LOCATION_CODE", validation.getText()));
        }

        if (!request.isIsPreview()) {
            validation = ValidationType.fromString(amType.getFactoryValidate());
            resultPair = validationService.validateFactory(request.getFactoryCode(), request.getBusinessUnit(), validation,
                    EnumTypes.MODULE_NAME.AM);
            if (addThisFailure(resultPair, validation, request.isUserAcceptedAllWarnings())) {
                fails.add(new ValidationResponse("FACTORY_CODE", validation.getText()));
            }

            validation = ValidationType.fromString(amType.getProjectValidate());
            resultPair = validationService.validateProject(request.getProject(), request.getBusinessUnit(), validation,
                    "F", null);
            if (addThisFailure(resultPair, validation, request.isUserAcceptedAllWarnings())) {
                fails.add(new ValidationResponse("PROJECT", validation.getText()));
            }
        }

        String tempMessage = "";
        if (!fails.isEmpty()) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private List<AmResult> getCriteriaList(AuditInitiateRequestDTO request, AmType amType, List<String> businessUnits) throws Exception {
        List<AmCommCrit> pgrpToCommonCritList = new ArrayList<>();
        List<AmCommCrit> commodityToCommonCritList = new ArrayList<>();
        List<AmCommCrit> processToCommonCritList = new ArrayList<>();

        String critType = "S";
        String criteriaAssociationType = "specific";
        List<Object[]> tempPartNumTabDataList = auditDAO.getAmAuditToPartNumTab(request.getAmsn(), request.getBusinessUnit());
        List<AmAuditToPartNumTabDTO> partNumTabDataList = loadDataIntoPartNumTabDTO(tempPartNumTabDataList);
        List<String> partNumberList = partNumTabDataList.stream().map(AmAuditToPartNumTabDTO::getPartNumber).toList();
        List<Object[]> tempProcCodeTabDataList = auditDAO.getAmAuditToProcTab(request.getAmsn(), request.getBusinessUnit());
        List<AmAuditToProcTabDTO> procCodeTabDataList = loadDataIntoProcCodeTabDTO(tempProcCodeTabDataList);
        List<String> processCodeList = procCodeTabDataList.stream().map(AmAuditToProcTabDTO::getProcessCode).toList();
        if (request.getSiteCode().equals("N/A")) {
            request.setSiteCode("");
        }
        List<AmCriteria> specificCriteriaList =  criteriaDAO.getSpecificCritForAudit(businessUnits, request.getSupplier(),
                request.getSiteCode(), request.getLocationCode(), request.getAuditType(), partNumberList, processCodeList);
        List<AmResult> amResultCriteriaList = transformSpecificCriteriasInAmResultCriterias(specificCriteriaList, critType,
                request, amType, criteriaAssociationType);

        List<Object[]> tempPgrpTabDataList =  auditDAO.getAmAuditToPgrpTab(request.getAmsn(), request.getBusinessUnit());
        List<AmAuditToPgrpTabDTO> pgrpTabDataList = loadDataIntoPgrpTabDTO(tempPgrpTabDataList);
        for (AmAuditToPgrpTabDTO pgrpTabData: pgrpTabDataList) {
            List<AmCommCrit> tempList = criteriaDAO.getCriteriaByPgrpForAudit(pgrpTabData.getPartGroup(), businessUnits);
            for (AmCommCrit amCommCrit: tempList) {
                amCommCrit.setPartGroup(pgrpTabData.getPartGroup());
            }
            pgrpToCommonCritList.addAll(tempList);
        }

        critType = "G";
        criteriaAssociationType = "partGroupCrit";
        amResultCriteriaList.addAll(transformCommonCriteriasInAmResultCriterias(pgrpToCommonCritList, critType, request,amType, criteriaAssociationType));

       List<Object[]> tempCommCodeTabDataList =  auditDAO.getAmAuditToCommCodeTab(request.getAmsn(), request.getBusinessUnit());
        List<AmAuditToCommCodeTabDTO> commodityTabDataList = loadDataIntoCommCodeTabDTO(tempCommCodeTabDataList);
        for (AmAuditToCommCodeTabDTO commCodeTabData: commodityTabDataList) {
            List<AmCommCrit> tempList = criteriaDAO.getCriteriaByCommodityForAudit(commCodeTabData.getCommRefNum(), businessUnits);
            for (AmCommCrit amCommCrit: tempList) {
                amCommCrit.setCommRefNum(commCodeTabData.getCommRefNum());
            }
            commodityToCommonCritList.addAll(tempList);
        }

        critType = "C";
        criteriaAssociationType = "commodityCrit";
        amResultCriteriaList.addAll(transformCommonCriteriasInAmResultCriterias(commodityToCommonCritList, critType, request, amType, criteriaAssociationType));

        for (AmAuditToProcTabDTO procCodeTabData: procCodeTabDataList) {
            List<AmCommCrit> tempList = criteriaDAO.getCriteriaByProcessForAudit(procCodeTabData.getProcessCode(), businessUnits);
            for (AmCommCrit amCommCrit: tempList) {
                amCommCrit.setProcessCode(procCodeTabData.getProcessCode());
            }
            processToCommonCritList.addAll(tempList);
        }

        critType = "P";
        criteriaAssociationType = "processCodeCrit";
        amResultCriteriaList.addAll(transformCommonCriteriasInAmResultCriterias(processToCommonCritList, critType, request, amType, criteriaAssociationType));

        List<AmCommCrit> auditTypeToCommonCritList = criteriaDAO.getCriteriaByAuditTypeForAudit(request.getAuditType(), businessUnits);

        critType = "A";
        criteriaAssociationType = "auditTypeCrit";
        amResultCriteriaList.addAll(transformCommonCriteriasInAmResultCriterias(auditTypeToCommonCritList, critType, request, amType, criteriaAssociationType));

        AmResultCriteriaDTO amResultCriteria = new AmResultCriteriaDTO();
        amResultCriteria.setCommodityToCommonCritList(commodityToCommonCritList);
        amResultCriteria.setPgrpToCommonCritList(pgrpToCommonCritList);
        amResultCriteria.setProcessToCommonCritList(processToCommonCritList);
        amResultCriteria.setAuditTypeToCommonCritList(auditTypeToCommonCritList);
        updateAmResultCriteria(amResultCriteriaList, amResultCriteria);  // Populate Process Code, Commodity Code, Part Group and Update Criteria Type

        amResultCriteriaList = removeDuplicatesCriterias(amResultCriteriaList);

        return amResultCriteriaList;
    }

    private void updateAmResultCriteria( List<AmResult> amResultCriteriaList, AmResultCriteriaDTO amResultCriteria){
        for(AmResult amResult: amResultCriteriaList){
            int count = 0;
            List<AmCommCrit> filteredPCodeCriteList = amResultCriteria.getProcessToCommonCritList().stream().filter(item -> item.getCritCode().equals(amResult.getCritCode()))
                    .collect(Collectors.toList());
            if (filteredPCodeCriteList.size() > 1) {
                amResult.setProcessCode("MULTIPLE");
                count++;
            } else if (filteredPCodeCriteList.size() == 1) {
                amResult.setProcessCode(filteredPCodeCriteList.get(0).getProcessCode());
                count++;
            }
            List<AmCommCrit> filteredCommCodeCriteList = amResultCriteria.getCommodityToCommonCritList().stream().filter(item -> item.getCritCode().equals(amResult.getCritCode()))
                    .collect(Collectors.toList());

            if (filteredCommCodeCriteList.size() > 1) {
                amResult.setCommCode("MULTIPLE");
                count++;
            } else if (filteredCommCodeCriteList.size() == 1) {
                amResult.setCommCode(filteredCommCodeCriteList.get(0).getCommRefNum());
                count++;
            }

            List<AmCommCrit> filteredPGCriteList = amResultCriteria.getPgrpToCommonCritList().stream().filter(item -> item.getCritCode().equals(amResult.getCritCode()))
                    .collect(Collectors.toList());
            if (filteredPGCriteList.size() > 1) {
                amResult.setPartGroup("MULTIPLE");
                count++;
            } else if (filteredPGCriteList.size() == 1) {
                amResult.setPartGroup(filteredPGCriteList.get(0).getPartGroup());
                count++;
            }

            List<AmCommCrit> filteredAuditTypeCriteList = amResultCriteria.getAuditTypeToCommonCritList().stream().filter(item -> item.getCritCode().equals(amResult.getCritCode()))
                    .collect(Collectors.toList());
            if(!filteredAuditTypeCriteList.isEmpty() && filteredAuditTypeCriteList.size() > 0){
                count++;
            }
            if(count > 1){
                amResult.setCritType("M");
            }
        }
    }
    private List<CriteriaDetailsResponseDTO> generateResponseForPreview(List<AmResult> amResultCriteriaList, List<String> businessUnits){
        logger.debug(businessUnits);
        List<CriteriaDetailsResponseDTO> criteriaList = new ArrayList<>();
        for(AmResult amResult : amResultCriteriaList){
            CriteriaDetailsResponseDTO criteriaDetail = new CriteriaDetailsResponseDTO();
            criteriaDetail.setAmResult(amResult);

            CommonCriteriaQueryResponseDTO commonCrit = this.getAmCriteriaDetail(amResult.getCritSn(), amResult.getOrigBusinessUnit(), amResult.getCritRev(), amResult.getCritType());
            PropertyHelper.copyProperties(commonCrit, criteriaDetail);

            if("X".equals(amResult.getCritType())) {
                criteriaDetail.setCritDesc(amResult.getBlankCritDesc());
            }
//            if(!amResult.getCritType().equals("Specific")) {
//                List<CriteriaRowOrderResponseDTO> criteriaRowOrderByProcessCodes =  this.getProcessByCriteria(amResult.getCritCode(), amResult.getAmsn(), businessUnits);
//                CriteriaDetailsResponseDTO criteriaDetailByProcessCode = null;
//                for(int i=0; i<criteriaRowOrderByProcessCodes.size(); i++) {
//                    criteriaDetailByProcessCode = criteriaDetail;
//                    if(i>0) {
//                        criteriaDetailByProcessCode = new CriteriaDetailsResponseDTO();
//                        PropertyHelper.copyProperties(criteriaDetail, criteriaDetailByProcessCode);
//                    }
//                    CriteriaRowOrderResponseDTO criteriaRowOrder = criteriaRowOrderByProcessCodes.get(i);
//                    PropertyHelper.copyProperties(criteriaRowOrder, criteriaDetailByProcessCode);
//                    criteriaList.add(criteriaDetailByProcessCode);
//            }
//            } else {
//            criteriaList.add(criteriaDetail);
//        }
            criteriaList.add(criteriaDetail);
        }

        criteriaList = sortCriteria(criteriaList);
        addRowOrderToCriteriaList(criteriaList);
        return criteriaList;
    }

    private List<AmResult> removeDuplicatesCriterias(List<AmResult> duplicateList) {
        Map<String, AmResult> criteriaMap = new HashMap();
        for (AmResult amResult : duplicateList) {
            StringBuilder sb = new StringBuilder(128);
            sb.append(amResult.getCritSn());
            sb.append("-");
            sb.append(amResult.getCritCode());
            sb.append("-");
            sb.append(amResult.getBusinessUnit());
            criteriaMap.put(sb.toString(), amResult);
        }
        List<AmResult> cleanList = new ArrayList(criteriaMap.values());
        return cleanList;
    }

    private List<AmResult> transformCommonCriteriasInAmResultCriterias(List<AmCommCrit> commonCritList, String critType, AuditInitiateRequestDTO request, AmType amType, String criteriaAssociationType) throws Exception{
       List<AmResult> response = new ArrayList<>();
       Long criteriaGroupOrd = getCriteriaGroupOrder(amType, criteriaAssociationType);
       for(AmCommCrit commonCrit: commonCritList){
           AmResult amResult = new AmResult();
           amResult.setAmsn(request.getAmsn());
           amResult.setCritSn(commonCrit.getCritSn());
           amResult.setCritCode(commonCrit.getCritCode());
           amResult.setCritRev(commonCrit.getCritRev());
           amResult.setWhoModified(userInfo.getLoginId());
           amResult.setCritType(critType);
           amResult.setRevisionDate(dateUtils.getCurrentUTCDate());
           amResult.setSkillLevel(commonCrit.getSkillLevel());
           amResult.setResultMtsn(Long.valueOf(0));
           amResult.setCaRequired("F");
           amResult.setCritCodeOrder((commonCrit.getCritCodeOrder() != null) ? commonCrit.getCritCodeOrder(): Long.valueOf(0));
           amResult.setCritGroupOrder(criteriaGroupOrd);
           amResult.setBusinessUnit(request.getBusinessUnit());
           amResult.setRevision(1);
           amResult.setIsTextRevised("F");
           amResult.setAttachmentGrpTemplate(commonCrit.getAttachmentGrpTemplate());
           amResult.setBlankInstMtsn(Long.valueOf(0));
           amResult.setOrigBusinessUnit(commonCrit.getBusinessUnit());
           if (commonCrit.getAttachmentGrp() > 0) {
               // casing of "Am" required for CriteriaBuilder
               long newGrp = attachmentsDAO.instantiateAttachments("Am", amResult.getBusinessUnit(), commonCrit.getAttachmentGrp());
               amResult.setInstAttachmentGrp(newGrp);
           } else {
               amResult.setInstAttachmentGrp(0L);
           }
           response.add(amResult);
       }
       return response;
    }

    private List<AmResult> transformSpecificCriteriasInAmResultCriterias(List<AmCriteria> specificCritList, String critType, AuditInitiateRequestDTO request, AmType amType, String criteriaAssociationType) throws SQLException, Exception{
       List<AmResult> response = new ArrayList<>();
       Long criteriaGroupOrd = getCriteriaGroupOrder(amType, criteriaAssociationType);
       for(AmCriteria specificCrit: specificCritList){
           AmResult amResult = new AmResult();
           amResult.setAmsn(request.getAmsn());
           amResult.setCritSn(specificCrit.getCritSn());
           amResult.setCritCode(specificCrit.getCritCode());
           amResult.setCritRev(specificCrit.getCritRev());
           amResult.setWhoModified(userInfo.getLoginId());
           amResult.setCritType(critType);
           amResult.setRevisionDate(dateUtils.getCurrentUTCDate());
           amResult.setSkillLevel(specificCrit.getSkillLevel());
           amResult.setResultMtsn(Long.valueOf(0));
           amResult.setCaRequired("F");
           amResult.setCritCodeOrder((specificCrit.getCritCodeOrder() != null) ? specificCrit.getCritCodeOrder(): Long.valueOf(0));
           amResult.setCritGroupOrder(criteriaGroupOrd);
           amResult.setBusinessUnit(request.getBusinessUnit());
           amResult.setRevision(1);
           amResult.setIsTextRevised("F");
           amResult.setBlankInstMtsn(new Long(0));
           amResult.setOrigBusinessUnit(specificCrit.getBusinessUnit());
           if ( specificCrit.getAttachmentGrp() > 0) {
               // casing of "Am" is required for CriteriaBuilder
               long newGrp = attachmentsDAO.instantiateAttachments("Am", amResult.getBusinessUnit(), specificCrit.getAttachmentGrp());
               amResult.setInstAttachmentGrp(newGrp);
           } else {
               amResult.setInstAttachmentGrp(0L);
           }
           amResult.setProcessCode(specificCrit.getProcessCode());
           amResult.setAttachmentGrpTemplate(specificCrit.getAttachmentGrpTemplate());
           response.add(amResult);
       }
        return response;
    }

    private Long getCriteriaGroupOrder(AmType amType, String criteriaAssociationType){
        Long criteriaGroupOrd = new Long(0);
        switch(criteriaAssociationType)
        {
           // case statements
           // values must be of same type of expression
           case "specific" :
              // Statements
              criteriaGroupOrd = amType.getSpecGrpOrder();
              break; // break is optional

           case "partGroupCrit" :
              // Statements
              criteriaGroupOrd = amType.getPgrpGrpOrder();
              break; // break is optional

           case "commodityCrit":
               criteriaGroupOrd = amType.getCommGrpOrder();
               break;

           case "processCodeCrit":
               criteriaGroupOrd = amType.getProcGrpOrder();
               break;

           case "auditTypeCrit":
               criteriaGroupOrd = amType.getAuditGrpOrder();
               break;
           // We can have any number of case statements
           // below is default statement,used when none of the cases is true.
           // No break is needed in the default case.
           default :
              // Statements
        }
        return criteriaGroupOrd;
    }

    public AmTypeToCommCritAuditListResponseDTO AmTypeToCommCritAuditList(AmTypeToCommCritAuditListRequestDTO req){
        AmTypeToCommCritAuditListResponseDTO response = new AmTypeToCommCritAuditListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        try {
            List<AmType> auditTypes = new ArrayList<>();
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> auditTypesToView = allowDenyMap.get("AMTypesView");
            if (auditTypesToView != null && !auditTypesToView.isEmpty()) {
                auditTypes = auditDAO.getAmTypeForEditing(businessUnits, req.getAuditType(), req.getDescription(), auditTypesToView);
            }
        response.setAmTypes(auditTypes);
        } catch (Exception ex) {
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    public AmTypeToCommCritListResponseDTO getAmTypeToCommCritList(AmTypeToCommCritListRequestDTO req){
        AmTypeToCommCritListResponseDTO response = new AmTypeToCommCritListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<AmAuditToCrit> critRelation = auditDAO.getAmTypeToCommCritList(req.getAuditType(), businessUnits);
        for(AmAuditToCrit temp : critRelation){
            AmTypeToCommCritDTO crit = new AmTypeToCommCritDTO();
            AmCommCrit commCrit = criteriaDAO.getAmCommCrit(temp.getCritCode(), businessUnits);
            BeanUtils.copyProperties(temp, crit);
            crit.setDescription(commCrit.getCritDesc());
            response.addCriteriaCodes(crit);
        }
        return response;
    }

    public AmTypeToCommCritListResponseDTO updateAmTypeToCommCrit(UpdateAmTypeToCommCritRequestDTO req) throws Exception{
        AmTypeToCommCritListResponseDTO response = new AmTypeToCommCritListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        //AmAuditToCrit crit = criteriaDAO.getAmToCommCrit(req.getCriteriaCode().getCritCode(), req.getCriteriaCode().getAuditTypeCode(), businessUnits);
        AmAuditToCrit crit = new AmAuditToCrit();
        BeanUtils.copyProperties(req.getCriteriaCode(), crit);
        if(req.isIsDeleting()){
            criteriaDAO.deleteObject(crit);
        }else{
            AmCommCrit commCrit = criteriaDAO.getAmCommCrit(req.getCriteriaCode().getCritCode(), businessUnits);
            if(commCrit == null){
              response.setMessage("ENTER_VALID_COMMON_CRITERIA");
            } else{
                if(!isNullorEmpty(crit.getOrigBusinessUnit())){
                    crit.setOrigBusinessUnit(req.getBusinessUnit());
                }
                if(!isNullorEmpty(crit.getrStatus())){
                    crit.setrStatus("A");
                }
                crit.setWhoModified(userInfo.getLoginId());
                crit.setDateModified(dateUtils.getCurrentUTCDate());
                criteriaDAO.saveOrUpdate(crit);
            }
        }
        if(!isNullorEmpty(req.getMessage())){
           response = getAmTypeToCommCritList(new AmTypeToCommCritListRequestDTO(req.getAuditType()));
        }

        return response;
    }

    public GetAmProccessCodeListResponseDTO getAmProccessCodeListList(GetAmProccessCodeListRequestDTO req){
        GetAmProccessCodeListResponseDTO response = new GetAmProccessCodeListResponseDTO();
        GBusinessUnit gBusUnit = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        List<String> businessUnitList = null;
        if ("T".equals(gBusUnit.getBuIsMasterBu())) {
            if(req.isUsingChildren()) {
                businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
            } else {
                businessUnitList = new ArrayList<>();
                businessUnitList.add(userInfo.getBusinessUnit());
            }
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        }
        List<GProcessCodes> processCodeList = criteriaDAO.getAmProcessCode(req.getProcessCode(), req.getDescription(), businessUnitList);
        response.setProcessCodeList(processCodeList);
        return response;
    }

    public GetAmSpecificCriteriaListResponseDTO getAmSpecificCriteriaList(GetAmSpecificCriteriaListRequestDTO req){
        GetAmSpecificCriteriaListResponseDTO response = new GetAmSpecificCriteriaListResponseDTO();
        List<String> businessUnitList;
        if(req.getQueryLbu()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
        }
        response.setAmCriteriaList(auditDAO.getAmSpecificCriteriaList(req.getCritCode(), req.getPartNumber(), req.getSupplier(), req.getSiteCode(),
                req.getLocation(), req.getAuditType(), req.getOrderBy(), req.getrStatus(), businessUnitList, req.getProcessCode()));
        return response;
    }

    public GetAuditSpecificCriteriaListResponseDTO getAmSpecificCriteriaHist(AmSpecificCriteriaHistRequestDTO req){
        GetAuditSpecificCriteriaListResponseDTO response = new GetAuditSpecificCriteriaListResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        if(!isNullorEmpty(req.getBusinessUnit())) {
            businessUnitList.add(req.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        }
        response.setAmCriteriaList(auditDAO.getAmSpecificCriteriaHist(req.getCritSn(), businessUnitList));
        return response;
    }

    public AuditCriteriaDropDownInfoResponseDTO getAmCriteriaDropDownInfo(){
        AuditCriteriaDropDownInfoResponseDTO response = new AuditCriteriaDropDownInfoResponseDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        response.setSkillLevelList(gInspSkillLevelDAO.getInspSkillLevelList("", "", "", "", "", "AM","T", businessUnitList));
        return response;
    }

    public AmTypeFindFormResponseDTO amTypeFindForm(AmTypeFindFormRequestDTO req){
        AmTypeFindFormResponseDTO response = new AmTypeFindFormResponseDTO();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("AMTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setAuditTypeList(new ArrayList<>());
                return response;
            }
        }
        response.setAuditTypeList(auditDAO.getAmType(req.getAuditTypeCode(), req.getTypeDesc(), businessUnitList, editAllowedTypeList));
        return response;
    }

    public AmTypeUpdateSaveResponseDTO updateSaveAmTypeRecord(AmTypeUpdateSaveRequestDTO request) throws Exception{
        AmTypeUpdateSaveResponseDTO response = new AmTypeUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getAmType().getBusinessUnit());
        AmType amType = auditDAO.getAmType(request.getAmType().getAuditTypeCode(), 0, businessUnitList);
        //is new
        if(request.getAmType().getAmTypePk()== 0){

            List<AmType> histList = auditDAO.getAmTypeHist(request.getAmType().getAuditTypeCode(), request.getBusinessUnit());
            //if current record is active
            if(amType != null && amType.getRStatus().equals("A")){
                response.setMessage("DUPLICATE_AUDIT_TYPE_CODE_EXISTS");
                return response;
            }
            else if(histList.size() < 1){
                AmType saveType = request.getAmType();
                AmTypeExt amTypeExt = new AmTypeExt();

                BeanUtils.copyProperties(request.getAmType(), saveType);
                BeanUtils.copyProperties(request.getAmType().getAmTypeExt(), amTypeExt,  PropertyHelper.getNullPropertyNames(request.getAmType().getAmTypeExt()));

                saveType.setTypeRev(1);
                saveType.setRStatus("A");
                saveType.setBusinessUnit(request.getBusinessUnit());
                saveType.setWhoModified(userInfo.getLoginId());
                saveType.setRevDate(dateUtils.getCurrentUTCDate());

                amTypeExt.setAuditTypeCode(saveType.getAuditTypeCode());
                amTypeExt.setTypeRev(saveType.getTypeRev());

                if(saveType.getAmTypeKey() == null || saveType.getAmTypeKey() == 0) {
                    long res = zGlobalIdDAO.getNextId("AM_TYPE_KEY");
                    saveType.setAmTypeKey(res);
                }

                saveType.setAmTypeExt(amTypeExt);
                if (request.isMemoTextEdited()) {
                    saveType.setCommentsMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveType.getCommentsMtsn()));
                }
                amTypeExt.setAmType(saveType);
                auditDAO.updateAmType(saveType, true, false, new AmType());
                response.setAmType(auditDAO.getAmType(request.getAmType().getAuditTypeCode(), 0, businessUnitList));
                response.getAmType().setAmTypeExt(amTypeExt);
            }
            else{

                if(!isNullorEmpty(request.getHistReactivate())){
                    //use history
                    if(request.getHistReactivate().equals("true")){
                        amType = new AmType();
                        AmTypeExt amTypeExt = new AmTypeExt();

                        BeanUtils.copyProperties(histList.get(0), amType);
                        BeanUtils.copyProperties(histList.get(0).getAmTypeExt(), amTypeExt);

                        AmType saveType = new AmType();
                        BeanUtils.copyProperties(amType, saveType);
                        saveType.setTypeRev(saveType.getTypeRev() + 1);
                        saveType.setRStatus("A");
                        saveType.setWhoModified(userInfo.getLoginId());
                        saveType.setRevDate(dateUtils.getCurrentUTCDate());

                        amTypeExt.setTypeRev(saveType.getTypeRev());
                        saveType.setAmTypeExt(amTypeExt);
                        amTypeExt.setAmType(saveType);

                        auditDAO.updateAmType(saveType, false, false, amType);
                        response.setAmType(auditDAO.getAmType(request.getAmType().getAuditTypeCode(), 0, businessUnitList));
                        response.getAmType().setAmTypeExt(amTypeExt);

                    }else{
                        AmType saveType = new AmType();
                        amType = new AmType();
                        AmTypeExt amTypeExt = new AmTypeExt();

                        BeanUtils.copyProperties(histList.get(0), amType);
                        BeanUtils.copyProperties(request.getAmType(), saveType);
                        BeanUtils.copyProperties(request.getAmType().getAmTypeExt(), amTypeExt,  PropertyHelper.getNullPropertyNames(request.getAmType().getAmTypeExt()));
                        saveType.setTypeRev(amType.getTypeRev()+ 1);
                        saveType.setRStatus("A");
                        saveType.setBusinessUnit(request.getBusinessUnit());
                        saveType.setWhoModified(userInfo.getLoginId());
                        saveType.setRevDate(dateUtils.getCurrentUTCDate());

                        amTypeExt.setAuditTypeCode(saveType.getAuditTypeCode());
                        amTypeExt.setTypeRev(saveType.getTypeRev());

                        if (request.isMemoTextEdited()) {
                            saveType.setCommentsMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveType.getCommentsMtsn()));
                        }
                        saveType.setAmTypeExt(amTypeExt);
                        amTypeExt.setAmType(saveType);
                        auditDAO.updateAmType(saveType, false, false, amType);
                        response.setAmType(auditDAO.getAmType(request.getAmType().getAuditTypeCode(), 0, businessUnitList));
                        response.getAmType().setAmTypeExt(amTypeExt);
                    }
                }else{
                   response.setMessage("USE_AM_TYPE_HISTORY");
                   return response;
                }
            }
            Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
            userInfo.setAllowDenyMap(allowDenyMap);
        }
        else if(request.isIsDeleting()){
            AmType saveType = new AmType();
            BeanUtils.copyProperties(amType, saveType);
            saveType.setRStatus("I");
            saveType.setWhoModified(userInfo.getLoginId());
            saveType.setRevDate(dateUtils.getCurrentUTCDate());
            auditDAO.updateAmType(saveType, false, true, saveType);
        }
        else{

            AmType saveType = new AmType();
            AmTypeExt amTypeExt = new AmTypeExt();

            BeanUtils.copyProperties(request.getAmType(), saveType);
            BeanUtils.copyProperties(request.getAmType().getAmTypeExt(), amTypeExt,  PropertyHelper.getNullPropertyNames(request.getAmType().getAmTypeExt()));

            saveType.setRStatus("A");
            saveType.setWhoModified(userInfo.getLoginId());
            saveType.setRevDate(dateUtils.getCurrentUTCDate());
            saveType.setTypeRev(amType.getTypeRev()+ 1);

            amTypeExt.setAuditTypeCode(saveType.getAuditTypeCode());
            amTypeExt.setBusinessUnit(saveType.getBusinessUnit());
            amTypeExt.setTypeRev(saveType.getTypeRev());
            saveType.setAmTypeExt(amTypeExt);

            amTypeExt.setAmType(saveType);
            if (request.isMemoTextEdited()) {
                saveType.setCommentsMtsn(memoService.saveMemoHtml("AM", request.getBusinessUnit(), request.getMemoText(), saveType.getCommentsMtsn()));
            }
            saveType.setAmTypeExt(amTypeExt);
            auditDAO.updateAmType(saveType, false, false, amType);
            response.setAmType(auditDAO.getAmType(request.getAmType().getAuditTypeCode(), 0, businessUnitList));
            response.getAmType().setAmTypeExt(amTypeExt);
        }

        if ((response.getAmType() != null) && (response.getAmType().getAmTypeExt() != null) ) {
            response.getAmType().getAmTypeExt().setAmType(null);
        }
        return response;
    }

    public AmTypeToCaTypeListResponseDTO getAmTypeToCaTypeList(AmTypeToCaTypeListRequestDTO req){
        AmTypeToCaTypeListResponseDTO response = new AmTypeToCaTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        List<AmTypeCaTypeRel> relationData = auditDAO.getAmTypeToCaTypeList(req.getAmType(), businessUnitList);
        for (AmTypeCaTypeRel temp : relationData ){
            CaTypeRelationDTO relation = new CaTypeRelationDTO();
            BeanUtils.copyProperties(temp, relation);
            CaType caTypeFromDB = caTypeDAO.getCaType(businessUnitList, relation.getCaType());
            relation.setDescription(caTypeFromDB != null ? caTypeFromDB.getTypeDesc() : "");
            response.addCaTypeList(relation);
        }
        return response;
    }

    public AmTypeToCaTypeListResponseDTO updateAmTypeToCaType(UpdateAmTypeToCaTypeRequestDTO req) throws Exception{
        AmTypeToCaTypeListResponseDTO response = new AmTypeToCaTypeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        AmTypeCaTypeRel relation = new AmTypeCaTypeRel();
        BeanUtils.copyProperties(req.getCaType(), relation);
        if(req.isIsDeleting()){
            criteriaDAO.deleteObject(relation);
        }else{
            CaType catype = caTypeDAO.getCaType(businessUnits, relation.getCaType());
            if(catype == null){
              response.setMessage("ENTER_VALID_CA_TYPE");
              return response;
            }
            AmTypeCaTypeRel existingRec = auditDAO.getAmTypeCaType(relation.getAmType(), relation.getCaType(), businessUnits);
            if (!isNull(existingRec) && existingRec.getAmTypeCaTypeRelPk() != relation.getAmTypeCaTypeRelPk()) {
                response.setMessage("DUPLICATE_CA_TYPE_REL_EXIST");
                return response;
            }
            relation.setOrigBusinessUnit(catype.getBusinessUnit());
            auditDAO.saveOrUpdate(relation);
        }

        response = getAmTypeToCaTypeList(new AmTypeToCaTypeListRequestDTO(req.getAuditType()));

        return response;
    }

    public AmEscalationListResponseDTO getEscalationList(AmEscalationListRequestDTO req) {
        AmEscalationListResponseDTO response = new AmEscalationListResponseDTO();

        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("AMTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setMaxExceeded(false);
                response.setEscRecords(new ArrayList<>());
                return response;
            }
        }
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<AmEscalationDTO> result = auditDAO.getEscalationList(req.getBusinessUnit(), req.getAuditType(), req.getAmsn(),
                req.getFromDate(), req.getToDate(), req.getSupplierSiteCodeMap(), editAllowedTypeList, activeBySiteCode);

        int max = (int)gSetup.getMaxRecordCount();
        if(max > 0 && result.size() > max) {
            response.setEscRecords(result.subList(0, max));
            response.setMaxExceeded(true);
        } else {
            response.setEscRecords(result);
            response.setMaxExceeded(false);
        }

        return response;
    }

    @Transactional
    public SuccessDTO updateEscalation(AmEscalationRequestDTO req) throws Exception {
        SuccessDTO response = new SuccessDTO();

        Session session = sessionFactory.getCurrentSession();

        if(StringUtils.isNotEmpty(req.getLastEscLoginid())) {
            // validate login
            AcIds user = userDao.getAcIds(req.getLastEscLoginid());
            if(user == null) {
                response.setMessage("LAST_ESC_ID_INVALID");
                return response;
            }
        }

        AmRecord rec = null;
        Long amRecordPk = req.getAmRecordPk();
        if(amRecordPk != null && amRecordPk > 0) {
            rec = auditDAO.getAmRecord(session, amRecordPk);
        } else {
            rec = auditDAO.getAmRecord(session, req.getAmsn(), req.getBusinessUnit());
        }
        if(rec == null) {
            response.setSuccess(false);
            return response;
        }

        rec.setNextEscDate(req.getNextEscDate());
        rec.setLastEscLoginid(req.getLastEscLoginid());
        rec.setRevision(rec.getRevision() + 1);
        rec.setWhoModified(userInfo.getLoginId());
        rec.setDateModified(utilDAO.getCurrentUTCDate());

        boolean res = updateAmRecordWithOptimisticLock(session, rec, false);

        response.setSuccess(res);

        return response;
    }

    @Transactional
    public AmApprovalResponseDTO setAuditApproval(AmApprovalRequestDTO req) throws Exception {
        AmApprovalResponseDTO response = new AmApprovalResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        AmRecord rec = auditDAO.getAmRecord(session, req.getAmsn(), req.getBusinessUnit());

        if (rec == null) {
            response.setMessage("RECORD_NOT_FOUND");
            return response;
        }

        Date now = utilDAO.getCurrentUTCDate();

        rec.setWhoModified(userInfo.getLoginId());
        rec.setDateModified(now);
        rec.setRevision(rec.getRevision() + 1);

        rec.setAuditApproved(req.getAuditApproved());

        if("T".equals(req.getAuditApproved())) {
            String who = req.getWhoApproved();
            if(StringUtils.isEmpty(who)) {
                who = userInfo.getLoginId();
            }
            rec.setWhoApproved(who);
            rec.setDateApproved(now);
        } else {
            rec.setWhoApproved(null);
            rec.setDateApproved(null);
        }

        updateAmRecordWithOptimisticLock(session, rec, false);

        response.setAmsn(rec.getAmsn());
        response.setBusinessUnit(rec.getBusinessUnit());
        response.setAuditApproved(rec.getAuditApproved());
        response.setWhoApproved(rec.getWhoApproved());
        response.setDateApproved(rec.getDateApproved());
        response.setWhoModified(rec.getWhoModified());
        response.setDateModified(rec.getDateModified());

        return response;
    }

    private boolean shouldUpdateEscalationFields(AmRecord updatedAmRecord, AmRecord oldAmRecord, AmType amType) {
        boolean shouldUpdateEscalation = false;
        if (oldAmRecord != null) {
            if (!isNullorEmpty(updatedAmRecord.getAssignedTo())) {
                shouldUpdateEscalation |= isNullorEmpty(oldAmRecord.getAssignedTo())
                        || (
                        !oldAmRecord.getAssignedTo().equals(updatedAmRecord.getAssignedTo())
                                && "T".equals(amType.getResetEscIfReassign())
                );
            }
            if (updatedAmRecord.getScheduledDate() != null) {
                shouldUpdateEscalation |= oldAmRecord.getScheduledDate() == null
                        || oldAmRecord.getScheduledDate().compareTo(updatedAmRecord.getScheduledDate()) != 0;
            }
            shouldUpdateEscalation = shouldUpdateEscalation || updatedAmRecord.getNextEscDate() == null;
        } else {
            shouldUpdateEscalation = updatedAmRecord.getScheduledDate() != null
                    && !isNullorEmpty(updatedAmRecord.getAssignedTo());
        }
        return shouldUpdateEscalation && amType.getEscNotify() != null;
    }

    private void setAmRecordEscalationFields(AmRecord amRecord, AmType amType) {
        if(amRecord.getScheduledDate() != null && amType.getEscNotify() != null) {
            amRecord.setLastEscLoginid(null);
            amRecord.setNextEscDate(nextDateInRange.calculateNextDate(amRecord.getScheduledDate(), amType.getEscNotify().intValue(), amRecord.getBusinessUnit()));
        }
    }
    private void clearEscalationFields(AmRecord amRecord) {
        amRecord.setLastEscLoginid(null);
        amRecord.setNextEscDate(null);
    }

    public AmTypeToPfCodeRelListResponseDTO getAmTypeToPfCodeRelList(AmTypeToPfCodeRelListRequestDTO req){
        AmTypeToPfCodeRelListResponseDTO response = new AmTypeToPfCodeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<AmTypeToPfCodeRel> relationData = auditDAO.getAmTypeToPfCodeRelList(req.getAmType(), businessUnitList);
        List<AmTypeToPfCodeRelDTO> pfCodeRelDTOS = new ArrayList<>();
        for (AmTypeToPfCodeRel temp : relationData ) {
            AmTypeToPfCodeRelDTO relation = new AmTypeToPfCodeRelDTO();
            BeanUtils.copyProperties(temp, relation);
            AmPfCodes amPfCodesFromDB = auditDAO.getAmPfCode(relation.getPfCode(), businessUnitList);
            relation.setDescription(amPfCodesFromDB != null ? amPfCodesFromDB.getPfCodeDesc() : null);
            relation.setPfCodeStaus(amPfCodesFromDB != null ? amPfCodesFromDB.getPfCodeStatus() : null);
            pfCodeRelDTOS.add(relation);
        }
        response.setAmTypeToPfCodeRelList(pfCodeRelDTOS);
        return response;
    }

    public AmTypeToPfCodeRelListResponseDTO saveAmTypeToPfCodeRel(SaveAmTypeToPfCodeRelRequestDTO req) throws Exception {
        AmTypeToPfCodeRelListResponseDTO response = new AmTypeToPfCodeRelListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        AmTypeToPfCodeRel relation = new AmTypeToPfCodeRel();
        BeanUtils.copyProperties(req.getAmTypeToPfCodeRelDTO(), relation);
        if(req.isDeleting()) {
            criteriaDAO.deleteObject(relation);
        } else {
            AmPfCodes amPfCodes = auditDAO.getAmPfCode(relation.getPfCode(), businessUnits);
            if(amPfCodes == null) {
                response.setMessage("ENTER_VALID_PASS_OR_FAIL_CODE");
                return response;
            }
            AmTypeToPfCodeRel existingRec = auditDAO.getAmTypeToPfCodeRel(relation.getAmType(), relation.getPfCode(), businessUnits);
            if (!isNull(existingRec) && existingRec.getAmTypeToPfCodeRelPk() != relation.getAmTypeToPfCodeRelPk()) {
                response.setMessage("DUPLICATE_PASS_OR_FAIL_CODE_REL_EXIST");
                return response;
            }
            relation.setOrigBusinessUnit(amPfCodes.getBusinessUnit());
            auditDAO.saveOrUpdate(relation);
        }

        AmTypeToPfCodeRelListRequestDTO requestDTO = new AmTypeToPfCodeRelListRequestDTO();
        requestDTO.setAmType(req.getAuditType());
        requestDTO.setBusinessUnit(req.getBusinessUnit());
        response = getAmTypeToPfCodeRelList(requestDTO);

        return response;
    }

    public List<PassFailCodesDTO> getPassOrFailCodesBasedOnAmType(AmType amTypeRecord, List<String> businessUnits) {
        List<PassFailCodesDTO> pfCodes = new ArrayList<>();
        if (amTypeRecord.getAmTypeExt() != null &&  "T".equals(amTypeRecord.getAmTypeExt().getUseAmTypePassFailCodeRel())) {
            AmTypeToPfCodeRelListRequestDTO requestDTO = new AmTypeToPfCodeRelListRequestDTO();
            requestDTO.setAmType(amTypeRecord.getAuditTypeCode());
            requestDTO.setBusinessUnit(amTypeRecord.getBusinessUnit());
            AmTypeToPfCodeRelListResponseDTO responseDTO = this.getAmTypeToPfCodeRelList(requestDTO);
            if (responseDTO != null && !responseDTO.getAmTypeToPfCodeRelList().isEmpty()) {
                for (AmTypeToPfCodeRelDTO amTypeToPfCodeRelDTO : responseDTO.getAmTypeToPfCodeRelList()) {
                    PassFailCodesDTO passFailCodesDTO = new PassFailCodesDTO();
                    passFailCodesDTO.setPfCode(amTypeToPfCodeRelDTO.getPfCode());
                    passFailCodesDTO.setPfCodeStaus(amTypeToPfCodeRelDTO.getPfCodeStaus());
                    pfCodes.add(passFailCodesDTO);
                }
            }
        } else {
            pfCodes = this.getPassFailCodes(businessUnits);
        }
        return pfCodes;
    }

    private void insertRecordOnDmWhere(AmRecord amRecord, String critCode, long currAttGrp, String attachBarName) throws SQLException {

        if(isNull(amRecord)) {
            return;
        }

        DmWhereUsedRequestDTO dmWhereUsedRequestDTO = new DmWhereUsedRequestDTO();
        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO();
        dmWhereUsedDTO.setModuleType("AM");
        dmWhereUsedDTO.setBusinessUnit(amRecord.getBusinessUnit());
        dmWhereUsedDTO.setAttachmentGrp(currAttGrp);
        dmWhereUsedDTO.setPrevAttachGrp(0L);
        dmWhereUsedDTO.setAttachBarName(attachBarName);
        dmWhereUsedDTO.setSeqSuppNum(String.valueOf(amRecord.getAmsn()));
        dmWhereUsedDTO.setPartAssetNum(null);
        dmWhereUsedDTO.setCritTaskSerial(critCode);
        dmWhereUsedDTOList.add(dmWhereUsedDTO);
        dmWhereUsedRequestDTO.setDmWhereUsedDTOList(dmWhereUsedDTOList);
        dmDocumentService.updateDmWhereUsedList(dmWhereUsedRequestDTO);
    }

    public TipPopupRequestResponseDTO getAmMarineLocationPopupData(TipPopupRequestDTO request){
        List<AmMarineLocationPopup> amMarineLocationPopupList = codeMaintenanceUtilDAO.getTipPopupData(AmMarineLocationPopup.class,
                tipPopupMapUtilService.getCommonAmPopupDataFetchMap(request),
                "amsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(amMarineLocationPopupList) && !request.isFromReport()) {
            AmMarineLocationPopup amMarineLocationPopup = new AmMarineLocationPopup();
            setDefaultValForAaMarineLocationPopup(amMarineLocationPopup,request);
            amMarineLocationPopupList.add(amMarineLocationPopup);
        }
        pupulateAmMarineLocationComment(amMarineLocationPopupList);
        response.setAmMarineLocationPopupList(amMarineLocationPopupList);
        return response;
    }

    public void setDefaultValForAaMarineLocationPopup(AmMarineLocationPopup amMarineLocationPopup, TipPopupRequestDTO request) {
        amMarineLocationPopup.setBusinessUnit(request.getBusinessUnit());
        if (!request.isFromReport()) {
            amMarineLocationPopup.setAmsn(request.getModuleSn());
            amMarineLocationPopup.setAftForwardFrame("N");
            amMarineLocationPopup.setPortCentStarbFrame("N");
            amMarineLocationPopup.setAboveBelowDeckLevel("N");
            amMarineLocationPopup.setBusinessUnit(userInfo.getBusinessUnit());
        }
    }

    public void pupulateAmMarineLocationComment( List<AmMarineLocationPopup> amMarineLocationPopupList) {
        for (AmMarineLocationPopup amMarineLocationPopup : amMarineLocationPopupList) {
            if (amMarineLocationPopup.getLocationCommentMtsn() != null && amMarineLocationPopup.getLocationCommentMtsn() > 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO("AM", "A", amMarineLocationPopup.getLocationCommentMtsn(), amMarineLocationPopup.getBusinessUnit());
                amMarineLocationPopup.setCommentsText(memoService.getMemoText(memoRequestDTO, amMarineLocationPopup.getBusinessUnit()).getText());
            }
        }
    }

    public BaseDTO saveAmMarineLocationPopupData(TipPopupRequestResponseDTO request) {
        List<AmMarineLocationPopup> amMarineLocationPopupList = request.getAmMarineLocationPopupList();
        for (AmMarineLocationPopup amMarineLocationPopup: amMarineLocationPopupList) {
            amMarineLocationPopup.setWhoModified(userInfo.getLoginId());
            amMarineLocationPopup.setDateModified(dateUtils.getCurrentUTCDate());
            amMarineLocationPopup.setLocationCommentMtsn((memoService.saveMemo(request.getModuleType(), amMarineLocationPopup.getBusinessUnit(), amMarineLocationPopup.getCommentsText(), 0L)));
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getAmMarineLocationPopupList());
        return new BaseDTO();
    }

    /**
     * Issue 2407204: Optimistic Locking Helper Method (no-session variant)
     * Wraps AM record update with optimistic lock exception handling.
     * Catches Hibernate StaleObjectStateException and converts to OptimisticLockException.
     *
     * @param record The AM domain record to update
     * @param isRecordNew true for INSERT, false for UPDATE
     * @return true if update succeeded
     * @throws OptimisticLockException if concurrent modification detected
     * @throws Exception for other errors
     */
    private Boolean updateAmRecordWithOptimisticLock(AmRecord record, boolean isRecordNew) throws Exception {
        try {
            return auditDAO.updateAmRecord(record, isRecordNew);
        } catch (StaleObjectStateException e) {
            logger.warn("Hibernate StaleObjectStateException for AM {}: {}", record.getAmsn(), e.getMessage());
            AmRecord currentRecord = auditDAO.getAmRecord(record.getAmsn(), record.getBusinessUnit());
            throw new OptimisticLockException(
                "Record was modified by another user. Please refresh and try again.",
                record.getVersion(),
                currentRecord != null ? currentRecord.getVersion() : null,
                "AM",
                record.getAmsn(),
                currentRecord != null ? currentRecord.getWhoModified() : null
            );
        } catch (jakarta.persistence.OptimisticLockException e) {
            logger.warn("JPA OptimisticLockException for AM {}: {}", record.getAmsn(), e.getMessage());
            AmRecord currentRecord = auditDAO.getAmRecord(record.getAmsn(), record.getBusinessUnit());
            throw new OptimisticLockException(
                "Record was modified by another user. Please refresh and try again.",
                record.getVersion(),
                currentRecord != null ? currentRecord.getVersion() : null,
                "AM",
                record.getAmsn(),
                currentRecord != null ? currentRecord.getWhoModified() : null
            );
        } catch (Exception e) {
            if (e.getMessage() != null && e.getMessage().contains("Row was updated or deleted")) {
                logger.warn("Optimistic lock exception detected by message for AM {}: {} ({})",
                    record.getAmsn(), e.getMessage(), e.getClass().getName());
                AmRecord currentRecord = auditDAO.getAmRecord(record.getAmsn(), record.getBusinessUnit());
                throw new OptimisticLockException(
                    "Record was modified by another user. Please refresh and try again.",
                    record.getVersion(),
                    currentRecord != null ? currentRecord.getVersion() : null,
                    "AM",
                    record.getAmsn(),
                    currentRecord != null ? currentRecord.getWhoModified() : null
                );
            }
            throw e;
        }
    }

    /**
     * Issue 2407204: Optimistic Locking Helper Method (session variant)
     * Wraps AM record update with optimistic lock exception handling.
     * Catches Hibernate StaleObjectStateException and converts to OptimisticLockException.
     *
     * @param session The Hibernate session
     * @param record The AM domain record to update
     * @param isRecordNew true for INSERT, false for UPDATE
     * @return true if update succeeded
     * @throws OptimisticLockException if concurrent modification detected
     * @throws Exception for other errors
     */
    private boolean updateAmRecordWithOptimisticLock(Session session, AmRecord record, boolean isRecordNew) throws Exception {
        try {
            return auditDAO.updateAmRecord(session, record, isRecordNew);
        } catch (StaleObjectStateException e) {
            logger.warn("Hibernate StaleObjectStateException for AM {}: {}", record.getAmsn(), e.getMessage());
            AmRecord currentRecord = auditDAO.getAmRecord(session, record.getAmsn(), record.getBusinessUnit());
            throw new OptimisticLockException(
                "Record was modified by another user. Please refresh and try again.",
                record.getVersion(),
                currentRecord != null ? currentRecord.getVersion() : null,
                "AM",
                record.getAmsn(),
                currentRecord != null ? currentRecord.getWhoModified() : null
            );
        } catch (jakarta.persistence.OptimisticLockException e) {
            logger.warn("JPA OptimisticLockException for AM {}: {}", record.getAmsn(), e.getMessage());
            AmRecord currentRecord = auditDAO.getAmRecord(session, record.getAmsn(), record.getBusinessUnit());
            throw new OptimisticLockException(
                "Record was modified by another user. Please refresh and try again.",
                record.getVersion(),
                currentRecord != null ? currentRecord.getVersion() : null,
                "AM",
                record.getAmsn(),
                currentRecord != null ? currentRecord.getWhoModified() : null
            );
        } catch (Exception e) {
            if (e.getMessage() != null && e.getMessage().contains("Row was updated or deleted")) {
                logger.warn("Optimistic lock exception detected by message for AM {}: {} ({})",
                    record.getAmsn(), e.getMessage(), e.getClass().getName());
                AmRecord currentRecord = auditDAO.getAmRecord(session, record.getAmsn(), record.getBusinessUnit());
                throw new OptimisticLockException(
                    "Record was modified by another user. Please refresh and try again.",
                    record.getVersion(),
                    currentRecord != null ? currentRecord.getVersion() : null,
                    "AM",
                    record.getAmsn(),
                    currentRecord != null ? currentRecord.getWhoModified() : null
                );
            }
            throw e;
        }
    }
}

