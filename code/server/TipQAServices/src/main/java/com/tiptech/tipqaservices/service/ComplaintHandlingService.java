// LINT_TAG 2973D2CC584D23405B52C8E6CB49887BAB5A7A43750FFF30E1CFFCB94CF8D007
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChCostWorkTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChEnvironmentDAO;
import com.tiptech.tipqadatamodel.dao.ChEventLocationDao;
import com.tiptech.tipqadatamodel.dao.ChSourceDAO;
import com.tiptech.tipqadatamodel.dao.ChTypeDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCaCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GComplaintCodeDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.ProductGroupDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.CH5WhyPopup;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChComplaintStd;
import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChEvaluationStd;
import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProcessReport;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductStd;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.ChSerialEvaluation;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.domain.ChSerialProduct;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeExt;
import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChApprovalGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChLetterListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChListDTO;
import com.tiptech.tipqadatamodel.dto.ChPersonListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.ChProductDTO;
import com.tiptech.tipqadatamodel.dto.ChPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChSerialProductDTO;
import com.tiptech.tipqadatamodel.dto.ChSerialProductListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeCaTypeDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToApprovalGroupDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToCauseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToComplaintDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProductGroupDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProductSubgroupDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProgramCodeDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToSourceDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ExportItemDTO;
import com.tiptech.tipqadatamodel.dto.GetChVoidComplaintRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.ProductGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProductSubgroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.CHApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.CHApprovalCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.ChActionHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.ChApprovalGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChApprovalGroupListResp;
import com.tiptech.tipqaservices.dto.ChApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.ChApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.ChBaseDTO;
import com.tiptech.tipqaservices.dto.ChCcaListDTO;
import com.tiptech.tipqaservices.dto.ChClosureListDTO;
import com.tiptech.tipqaservices.dto.ChComplaintDTO;
import com.tiptech.tipqaservices.dto.ChCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChEscalationListRequestDTO;
import com.tiptech.tipqaservices.dto.ChEscalationListResponseDTO;
import com.tiptech.tipqaservices.dto.ChEscalationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChEscalationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChEvaluationDTO;
import com.tiptech.tipqaservices.dto.ChEvaluationListDTO;
import com.tiptech.tipqaservices.dto.ChLetterListRequestDTO;
import com.tiptech.tipqaservices.dto.ChLetterListResp;
import com.tiptech.tipqaservices.dto.ChLetterRequestDTO;
import com.tiptech.tipqaservices.dto.ChListResponseDTO;
import com.tiptech.tipqaservices.dto.ChPersonListRequestDTO;
import com.tiptech.tipqaservices.dto.ChPersonListResp;
import com.tiptech.tipqaservices.dto.ChProcessReportListRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ChProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.ChProductComplaintDTO;
import com.tiptech.tipqaservices.dto.ChProductComplaintListDTO;
import com.tiptech.tipqaservices.dto.ChRecordGetRequestDTO;
import com.tiptech.tipqaservices.dto.ChReverseRequestDTO;
import com.tiptech.tipqaservices.dto.ChSerialEvaluationListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSerialMasterListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSerialProductListDTO;
import com.tiptech.tipqaservices.dto.ChSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeDeleteDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CheckModifyDTO;
import com.tiptech.tipqaservices.dto.ComplaintCodeForChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintHandlingDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormProductGroupResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormProductSubGroupResponseDTO;
import com.tiptech.tipqaservices.dto.GetChLetterTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetChVoidComplaintResponsetDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ProductGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ProductGroupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProductGroupUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProductSubgroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ProductSubgroupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProductSubgroupUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignChRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignChResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateChLetterTypeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateChLetterTypeResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialAllotmentResponseDTO;
import com.tiptech.tipqaservices.dto.ValidationResponse;
import com.tiptech.tipqaservices.dto.VoidChIdentificationStatusRequestDTO;
import com.tiptech.tipqaservices.enums.ComplaintHandlingStatus;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.ArrayUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.servlet.http.HttpSession;
import java.lang.reflect.InvocationTargetException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.booleanToSimpleString;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

//import com.tiptech.tipqadatamodel.dao.AgingDAO;

@Service(value = "ComplaintHandlingService")
@Scope("singleton")
public class ComplaintHandlingService {
    
    final static Logger logger = LogManager.getLogger(ComplaintHandlingService.class);

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired 
    private AgingService agingService;
    
    @Autowired 
    private BusinessUnitService businessUnitService;
    
    @Autowired 
    private ChCostWorkTypeDAO chCostWorkTypeDAO;
    
    @Autowired 
    private ChEnvironmentDAO chEnvironmentDAO;
    
    @Autowired 
    private ChSourceDAO chSourceDao;
    
    @Autowired
    private ChTypeDAO chTypeDAO;
    
    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;
    
    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;
    
    @Autowired
    private CustomElementDAO customElementDao;
    
    @Autowired
    private CustomerDAO customerDao;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private FracasIdentifierDAO fracasIdentifierDAO;
    
    @Autowired
    private GComplaintCodeDAO complaintCodeDao;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private NextDateInRange nextDateInRange;
    
    @Autowired
    private ProductGroupDAO productGroupDao;
    
    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;
    
    @Autowired
    private GCaCodeDAO gCaCodeDAO;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private SecurityDAO securityDao;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private ValidationService validationService;
    
    @Autowired
    CorrectiveActionDAO correctiveActionDAO;
            
    @Autowired
    private ChEventLocationDao eventLocationDao;

    @Autowired
    private MemoService memoService;
    
//    @Autowired
//    private EmailService emailService;

    @Autowired
    private CaTypeDAO caTypeDAO;
    
    @Autowired
    private ProductGroupDAO productGroupDAO;
    
    
//    @Autowired
    
//    private QueryService queryService;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private ZGlobalIdDAO zGlobalIdDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;
    
    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private AccessControlService accessControlService;

    @Autowired
    private HttpSession httpSession;
    
    public ChCreateAndUpdateRequestDTO createOrUpdateCh(ChCreateAndUpdateRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        ChIdentification request = req.getChRecord();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        if(!isNullorEmpty(request.getChType())){
            ChIdentification chRecord = null;
            String previousResp ="";
            String previousStatus ="";
            long chPkTemp = 0;
//            BigDecimal previousChQtyCh = BigDecimal.ZERO;
            if(req.isIsChCreating()){
                chRecord = new ChIdentification();
            } else if (req.isIsChUpdating()){
                chRecord = complaintHandlingDAO.getChRecord(req.getChsn(),req.getBusinessUnit());
                if(chRecord == null){
                    req.setMessage("CH_RECORD_NOT_FOUND");
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }else{
                    previousResp = chRecord.getChWhoResp();
                    previousStatus = chRecord.getChStatus();
                    chPkTemp = chRecord.getChIdentificationPk();
//                    previousChQtyCh = chRecord.getChQtyCh();
                    request.setRevision(chRecord.getRevision()+1);
                }
            }
            if(chRecord != null){
                ChType chType;
                Date now = dateUtils.getCurrentUTCDate();
                if (req.isIsChCreating()) {
                    chType = chTypeDAO.getChType(request.getChType(), 0, businessUnits);
                } else {
                    chType = chTypeDAO.getChType(request.getChType(), request.getChTypeRev(), businessUnits);
                }
                String resp = validateChRecordData(request, chType, req.isUserAcceptedAllWarnings());
                if (!("".equals(resp))) {
                    req.setMessage(resp);
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }

                String[] ignoredProperties;
                ignoredProperties = (String[])ArrayUtils.addAll(PropertyHelper.getNullPropertyNames(request), new String[]{"chDateCreat", "chDateAware", "processDateNew","processDateWc","processDateWe","processDateWa", "processDateWca", "processDateWcl"});

                BeanUtils.copyProperties(request, chRecord, ignoredProperties);
                chRecord.setChDateCreat(request.getChDateCreat());
                chRecord.setChDateAware(request.getChDateAware());

                this.initializeOrUpdateCh(req, chRecord, businessUnits, now);
                if(chPkTemp != 0){
                    chRecord.setChIdentificationPk(chPkTemp);
                }

                if(req.isIsChCreating()){
                    chRecord.setChDateCreat(now);
                    complaintHandlingDAO.saveChRecord(chRecord);
                    saveChSerialMaster(req.getSerialMaster(), chRecord.getChsn(),req.getBusinessUnit());
                    agingService.saveAgingInfo("CH", chRecord.getChsn(), "-", chRecord.getChStatus(),
                            chRecord.getChWhoResp(), chRecord.getChDeptResp(), chRecord.getChRev(),
                            null, userInfo.getLoginId(), userInfo.getBusinessUnit());

                }
                else if(req.isIsChUpdating()) {
                    if(req.isSerialsAddedAfterCreation())  {
                        chRecord.setChSerials(booleanToSimpleString(req.isIsSerialized()));
                    }
                    complaintHandlingDAO.updateChRecord(chRecord);
                    saveChSerialMaster(req.getSerialMaster(), chRecord.getChsn(),req.getBusinessUnit());
                    if (!previousStatus.equals(chRecord.getChStatus()) || !previousResp.equals(chRecord.getChWhoResp())) {
                        agingService.saveAgingInfo("CH", chRecord.getChsn(), previousStatus, chRecord.getChStatus(),
                            chRecord.getChWhoResp(), chRecord.getChDeptResp(), chRecord.getChRev(),
                            null, userInfo.getLoginId(), chRecord.getBusinessUnit());
                    }
                }

                req.setChRecord(chRecord);
                
                if(req.isIsChCreating()) {
                    //Lock custom element revisions
                    CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                    customElementRequest.setModuleFk(chType.getChTypeKey());
                    customElementRequest.setModuleRev(chType.getTypeRev());
                    customElementRequest.setModuleName("CH");
                    //Get all elements regardless of screen name
                    CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(customElementRequest); 
                    if(!customElementsForForOtherScreen.getElements().isEmpty()) {
                        for(int i=0; i<customElementsForForOtherScreen.getElements().size(); i++){
                            GUiElementsRevisions elementRev = new GUiElementsRevisions("CH", chRecord.getChsn(), customElementsForForOtherScreen.getElements().get(i).getElementId(), customElementsForForOtherScreen.getElements().get(i).getGUiElementsPk(), customElementsForForOtherScreen.getElements().get(i).getRevision(), chRecord.getBusinessUnit());
                            customElementDao.saveOrUpdateElementRevision(elementRev);
                        }
                    }
                }
            }
        }else{
            req.setMessage(PropertyUtil.getString("CH_TYPE_CAN_NOT_BE_LEFT_BLANK"));
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return req;
    }
    
    private void initializeOrUpdateCh(ChCreateAndUpdateRequestDTO request, ChIdentification chRecord, List<String> businessUnits, Date now) throws SQLException{
        ChIdentification req = request.getChRecord();
        ChType chType = chTypeDAO.getChType(req.getChType(), req.getChTypeRev(), businessUnits);
        if(request.isIsChCreating()){
            chRecord.setChStatus("NEW");
            chRecord.setChSerials(booleanToSimpleString(request.isIsSerialized()));
            chRecord.setChDateCreat(now);
            chRecord.setChSerials(request.getSerialMaster().isEmpty()? "F" : "T");

            //Set next escalation date
            if(chType.getEscNotifyNew() != null && chType.getEscNotifyNew() > 0){
                chRecord.setNextEscDate(nextDateInRange.calculateNextDate(now, chType.getEscNotifyNew(), req.getBusinessUnit()));
            }
            //Default Values
            chRecord.setChRev("A");
            chRecord.setEditSerials("T");
            chRecord.setPopupComplete("F");
            chRecord.setAttachGrpAppr(0);
            chRecord.setIsIdentPopupRevised("F");
            chRecord.setIsIdentPopupRevised("F");
            chRecord.setProduct("F");
            chRecord.setSystemic("F");
            chRecord.setIsApprovalAttachmentRevised("F");
            chRecord.setChWhoResp(request.getLoginId());
            chRecord.setIsApprovalTextRevised("F");
            chRecord.setRevision(1);
        }
        chRecord.setWhoModified(request.getLoginId());
        chRecord.setDateModified(now);
        chRecord.setChDeptResp(userInfo.getDeptResp());
    }
    
    private void saveChSerialMaster(List<ChSerialMaster> serials, long chsn, String businessUnit ) throws IllegalAccessException, InvocationTargetException{
        List<ChSerialMaster> chSerialMasters = complaintHandlingDAO.getChSerialMaster(chsn, businessUnit);
        if ((serials != null && serials.size() > 0) || (chSerialMasters != null && chSerialMasters.size() > 0)) {
            for (ChSerialMaster serialMaster : chSerialMasters) {
                boolean serialIsExits = false;
                if (serials != null) {
                    for (int i = 0; i < serials.size(); i++) {
                        if (serialMaster.getSn().equals(serials.get(i).getSn())) {
                            serialIsExits = true;
                            break;
                        }
                    }
                }
                //If serial is not exits then delete from Master table before Update
                if (!serialIsExits) {
                    complaintHandlingDAO.deleteObject(serialMaster);
                }
            }
        }
        for (ChSerialMaster serialRecord: serials) {
            if(!isNull(serialRecord.getSn())){
                boolean isNew = false;
                ChSerialMaster chSerialMaster = complaintHandlingDAO.getChSerialMaster(chsn, serialRecord.getSn(), serialRecord.getBusinessUnit());
        
                if (isNull(chSerialMaster)) {
                    chSerialMaster = new ChSerialMaster();
                    isNew = true;
                }
                chSerialMaster.setBusinessUnit(serialRecord.getBusinessUnit());
                chSerialMaster.setChsn(chsn);
                chSerialMaster.setSn(serialRecord.getSn());
                chSerialMaster.setStoredUid(serialRecord.getStoredUid());
                chSerialMaster.setRawUid(serialRecord.getRawUid());
                if (isNew) {
                    complaintHandlingDAO.saveChSerialMaster(chSerialMaster);
                } else {
                    complaintHandlingDAO.updateChSerialMaster(chSerialMaster);
                }
                BeanUtils.copyProperties(chSerialMaster, serialRecord, PropertyHelper.getNullPropertyNames(serialRecord));
            }
        }
    }
    
    private String validateChRecordData(ChIdentification chRecord, ChType chType, boolean userAcceptedWarnings) throws Exception {

        ResultAndMessage resultPair;
        Map<String, String> fails = new HashMap();
        String businessUnit = chRecord.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        //  We shouldn't be returning a static message as it won't be translated
        //  correctly on client.  We want to return a key/value pair for each failure,
        //  and let the client construct the warning message according to it's needs.
        //
        //  Validation warnings that the user has already accepted can be ignored, however
        //  an error is always an error.
        //
        //  Some fields can be locked. In theory we should not do validation on those
        //  as the user can't edit them. However this would be a case of a bad setup
        //  for CH Type, and should be corrected there not worked around in code

        ValidationType validation = ValidationType.Off;

        validation = ValidationType.fromString(chType.getCustomerValidate());
        resultPair = validationService.validateCustomer(chRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerNumber", validation.getText());
        }
        
        validation = ValidationType.fromString(chType.getCustomerTypeValidate());
        resultPair = validationService.validateCustomerType(chRecord.getCustomerType(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerType", validation.getText());
        }

        validation = ValidationType.fromString(chType.getInstitutionValidate());
        resultPair = validationService.validateInstitution(chRecord.getInstitution(), chRecord.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("institution", validation.getText());
        }
        
        validation = ValidationType.fromString(chType.getValidateFracasIdentifier());
        resultPair = validationService.validateFracasIdentifier(chRecord.getFracasIdentifier(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("fracasIdentifier", validation.getText());
        }
        
        validation = ValidationType.fromString(chType.getSourceValidate());
        resultPair = validationService.validateChSource(chRecord.getSourceCode(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("sourceCode", validation.getText());
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }
    
     private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        boolean fail = (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }
     
    public ChPwadminResponseDTO getPwadmin(pwAdminRequestDTO request) throws Exception{
        ChPwadmin chPwadmin = getPwadmin(request.getBusinessUnit());
        ChPwadminResponseDTO response = new ChPwadminResponseDTO();
        response.setChPwadmin(chPwadmin);
        return response;
    }
    
    public ChPwadmin getPwadmin(String businessUnit) throws Exception{
        ChPwadmin chPwadmin = securityDao.getPwadmin(userInfo.getSecurityGroups(), businessUnit, ChPwadmin.class);
        return chPwadmin;
    }
    
    public ProductGroupListResponseDTO getProductGroupList(ProductGroupListRequestDTO req) {
        ProductGroupListResponseDTO response = new ProductGroupListResponseDTO();
        List<String> businessUnits;
        if(req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<ChProductGroup> productGroupList = productGroupDAO.getProductGroupList(req.getProductGroup(), req.getProductGroupDesc(), req.getRStatus(), businessUnits);
        response.setProductGroupList(productGroupList);
        return response;
    }

    @Transactional
    public ProductGroupUpdateResponseDTO saveUpdateProductGroup(ProductGroupUpdateRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        ProductGroupUpdateResponseDTO response = new ProductGroupUpdateResponseDTO();

        if (req.isIsNew() || req.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    ChProductGroup.class,
                    "productGroup",
                    req.getProductGroupRecord().getProductGroup(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    req.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        ChProductGroup productGroup;
        if (!req.isIsNew()) {
            productGroup = productGroupDAO.getProductGroup(req.getProductGroupRecord().getProductGroup(), req.getBusinessUnit());
        } else {
            productGroup = new ChProductGroup();
        }
        
        PropertyHelper.copyProperties(req.getProductGroupRecord(), productGroup);
        if(productGroup != null) {
            productGroup.setDateRevised(dateUtils.getCurrentUTCDate());
            productGroup.setRevisedBy(userInfo.getLoginId());
        }
        productGroupDAO.saveUpdateProductGroup(session, productGroup);
        response.setProductGroupRecord(productGroupDAO.getProductGroup(req.getProductGroupRecord().getProductGroup(), req.getBusinessUnit()));

        return response;
    }

    public ProductSubgroupListResponseDTO getProductSubgroupList(ProductSubgroupListRequestDTO req) {
        ProductSubgroupListResponseDTO response = new ProductSubgroupListResponseDTO();
        List<String> businessUnits;
        if(req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<ChProductSubgroup> productSubgroupList = productGroupDAO.getProductSubgroupList(req.getProductSubgroup(), req.getProductSubgroupDesc(), req.getRStatus(), businessUnits);
        response.setProductSubgroupList(productSubgroupList);
        return response;
    }

    @Transactional
    public ProductSubgroupUpdateResponseDTO saveUpdateProductSubgroup(ProductSubgroupUpdateRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        ProductSubgroupUpdateResponseDTO response = new ProductSubgroupUpdateResponseDTO();

        if (req.isIsNew() || req.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    ChProductSubgroup.class,
                    "productSubgroup",
                    req.getProductSubgroupRecord().getProductSubgroup(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    req.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        ChProductSubgroup productSubgroup;
        if (!req.isIsNew()) {
            productSubgroup = productGroupDAO.getProductSubGroup(req.getProductSubgroupRecord().getProductSubgroup(), req.getBusinessUnit());
        } else {
            productSubgroup = new ChProductSubgroup();
        }
        PropertyHelper.copyProperties(req.getProductSubgroupRecord(), productSubgroup);
        if(productSubgroup != null) {
            productSubgroup.setDateRevised(dateUtils.getCurrentUTCDate());
            productSubgroup.setRevisedBy(userInfo.getLoginId());
        }
        productGroupDAO.saveUpdateProductSubgroup(session, productSubgroup);
        response.setProductSubgroupRecord(productGroupDAO.getProductSubGroup(req.getProductSubgroupRecord().getProductSubgroup(), req.getBusinessUnit()));

        return response;
    }
 
    public SuccessDTO checkIdentification(ChRecordGetRequestDTO request) throws Exception {
        SuccessDTO response = new SuccessDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        //Update the allow deny map in userInfo
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        if (allowDenyMap == null || allowDenyMap.isEmpty()) {
            allowDenyMap = userService.getAllowDenyMap(request.getBusinessUnit(), buList, userInfo.getSecurityGroups());
            userInfo.setAllowDenyMap(allowDenyMap);
        }
        List<String> chTypesToView = allowDenyMap.get("CHTypesView");

        ChIdentification chRecord = null;
        if(request.getChnumber()!= null){
            chRecord = complaintHandlingDAO.getChRecord(request.getChnumber(), request.getBusinessUnit());
        }
        else{
            chRecord = complaintHandlingDAO.getChRecord(request.getChsn(), request.getBusinessUnit());
        }
        if (chRecord != null && chTypesToView != null && chTypesToView.contains(chRecord.getChType())) {
            response.setSuccess(true);
        }
        return response;
    }

    public ComplaintHandlingDTO getChRecord(ChRecordGetRequestDTO aRequest) throws Exception {
        ComplaintHandlingDTO chResponse = new ComplaintHandlingDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(aRequest.getBusinessUnit());

        ChIdentification chRecord = new ChIdentification();
        if(aRequest.getChnumber()!= null){
            chRecord = complaintHandlingDAO.getChRecord(aRequest.getChnumber(), aRequest.getBusinessUnit());
        }
        else{
            chRecord = complaintHandlingDAO.getChRecord(aRequest.getChsn(), aRequest.getBusinessUnit());
        }
        chResponse.setChRecord(chRecord);
        if (aRequest.isForReport() && chRecord.getApprovalMtsn() != null && chRecord.getApprovalMtsn() > 0) {
            MemoRequestDTO mreq = new MemoRequestDTO("CH", null, chRecord.getApprovalMtsn());
            MemoResponseDTO memo = memoService.getMemoText(mreq, chRecord.getBusinessUnit());
            if (memo != null) {
                chRecord.setApprovalText(memo.getMemoHtml());
            }
        }
              
        List<ChProductComplaintDTO> chProductComplaintList = this.getChProductComplaintList(chRecord.getChsn(), chRecord.getBusinessUnit(), aRequest.isForReport());
        List<ChEvaluationDTO> chEvaluations = this.getChEvaluationList(chRecord.getChsn(), chRecord.getBusinessUnit(), aRequest.isForReport());
        List<ChCca> chCcaList = getChCcaList(chRecord.getChsn(), chRecord.getBusinessUnit(), aRequest.isForReport());
        List<ChAppr> chApprovals = complaintHandlingDAO.getChApprovals(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<ChClosure> chClosures = getChClosures(chRecord.getChsn(), chRecord.getBusinessUnit(), aRequest.isForReport());
        List<ChSerialMaster> serialMaster = complaintHandlingDAO.getChSerialMaster(chRecord.getChsn(), chRecord.getBusinessUnit());
        chResponse.setChProductComplaint(chProductComplaintList);
        chResponse.setChEvaluation(chEvaluations);
        chResponse.setCauseCorrectiveActions(chCcaList);
        chResponse.setChApprovals(chApprovals);
        chResponse.setChClosures(chClosures);
        chResponse.setSerialMaster(serialMaster);
        chResponse.setSerialized(!serialMaster.isEmpty());
        if (aRequest.isForReport()) {
            List<ChSerialProduct> serialProduct = complaintHandlingDAO.getChSerialProduct(chRecord.getChsn(),chRecord.getBusinessUnit());
            chResponse.setSerialProduct(serialProduct);
            List<ChSerialEvaluation> serialEvaluations = complaintHandlingDAO.getChSerialEvaluation(chRecord.getChsn(),
                    chRecord.getBusinessUnit());
            chResponse.setSerialEvaluations(serialEvaluations);
        }

        ChType chType = chTypeDAO.getChType(chResponse.getChRecord().getChType(), chResponse.getChRecord().getChTypeRev(), businessUnits);
        chResponse.setChTypeObject(chType);
        
        ChPwadmin chPwadmin = this.getPwadmin(chRecord.getBusinessUnit());
        chResponse.setChPwadmin(chPwadmin);
        
        List<ChCustomerType> customerTypes = customerDao.getCustomerType(businessUnits, "A");
        List<ChSource> sourceCodes = null;
        if("T".equals(chType.getUseSourceToTypeRel())) {
            sourceCodes = chSourceDao.getSourceCodeBasedOnChType(businessUnits, chType.getChType());
        } else {
            sourceCodes = chSourceDao.getChSource(businessUnits, "A");
        }
        List<GComplaintCode> complaintCodes = null;
        if("T".equals(chType.getUseComplaintToTypeRel())) {
            complaintCodes = complaintCodeDao.getComplaintCodeBasedOnChType(businessUnits, chType.getChType());
        } else {
            complaintCodes = complaintCodeDao.getComplaintCodes(null, null, "A", businessUnits);
        }
        List<ChProductGroup> productGroups = null;
        if("T".equals(chType.getUseTypeToProdGrpRel())) {
            productGroups = productGroupDao.getProductGroupBasedOnChType(businessUnits, chType.getChType());
        } else {
            productGroups = productGroupDao.getProductGroupList(null, null, "A", businessUnits);
        }
        List<ChProductSubgroup> productSubGroups = null;
        if("T".equals(chType.getUseTypeToProdSubgrpRel())) {
            productSubGroups = productGroupDao.getProductSubGroupBasedOnChType(businessUnits, chType.getChType());
        } else {
            productSubGroups = productGroupDao.getProductSubGroupList(null, null, businessUnits, "A");
        }
        List<GCaCode> correctiveActionCodes = gCaCodeDAO.getCaCodeForCh(businessUnits);
        List<GCauseCodes> causeCodes = gCauseCodesDAO.getCuaseCodeForCh(businessUnits, chType.getChType(), chType.getUseCauseToTypeRel());
        List<ChEnvironment> environmentCodes = chEnvironmentDAO.getChEnvironment(businessUnits, "A");
        List<ChCostWorkType> chCostWorkType = chCostWorkTypeDAO.getCostWorkType(businessUnits, "A");    
        List<GFracasIdentifier> gFracasIdentifierList = fracasIdentifierDAO.getAcitveOrDeactiveFracasIdentifier(businessUnits, "A");
        List<ChEventLocation> eventLocationList = eventLocationDao.getEventLocationList(null, null, "A", businessUnits);
        chResponse.setCustomerTypes(customerTypes);
        chResponse.setSourceCodes(sourceCodes);
        chResponse.setComplaintCodes(complaintCodes);
        chResponse.setProductGroups(productGroups);
        chResponse.setProductSubGroups(productSubGroups);
        chResponse.setEnvironmentCodes(environmentCodes);
        chResponse.setChCostWorkType(chCostWorkType);
        chResponse.setgFracasIdentifierList(gFracasIdentifierList);
        chResponse.setEventLocations(eventLocationList);
        chResponse.setCauseCodes(causeCodes);
        chResponse.setCorrectiveActionCodes(correctiveActionCodes);
        
//        if(!aRequest.isIsChViewOnly()){
//            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(chRecord.getChsn(), "CH", aRequest.getLoginId(), chRecord.getBusinessUnit(), false);
//            if (!lockResponse.isSuccess()) {
//                chResponse.setRecordAlreadyLocked(true);
//                chResponse.setMessage(lockResponse.getMessage());
//                chResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            }else{
//                chResponse.setRecordAlreadyLocked(false);
//            }
//        }

        return chResponse;
    }
    
    private List<ChProductComplaintDTO> getChProductComplaintList(long chsn, String businessUnit, boolean forReport) {
        List<ChProductComplaintDTO> chProductComplaintList = new ArrayList<>();

        List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);

        List<ChProduct> chProducts = complaintHandlingDAO.getChProducts(chsn, businessUnit);
        Map<String, ChProduct> chProductMap = chProducts.stream().collect(Collectors.toMap(ChProduct::getChLetter, Function.identity()));
        List<ChProductStd> chProductsStd = complaintHandlingDAO.getChProductsStandard(chsn, businessUnit);
        Map<String, ChProductStd> chProductStdMap = chProductsStd.stream().collect(Collectors.toMap(ChProductStd::getChLetter, Function.identity()));
        
        List<ChComplaint> chComplaints = complaintHandlingDAO.getChComplaints(chsn, businessUnit);
        Map<String, ChComplaint> chComplaintMap = chComplaints.stream().collect(Collectors.toMap(ChComplaint::getChLetter, Function.identity()));
        List<ChComplaintStd> chComplaintsStd = complaintHandlingDAO.getChComplaintsStd(chsn, businessUnit);
        Map<String, ChComplaintStd> chComplaintStdMap = chComplaintsStd.stream().collect(Collectors.toMap(ChComplaintStd::getChLetter, Function.identity()));
     
        for (String key : chProductMap.keySet()) {
            ChProductDTO chProductDto = new ChProductDTO();

            ChProductStd chProductStd = chProductStdMap.get(key);
            BeanUtils.copyProperties(chProductStd, chProductDto);

            ChProduct chProduct = chProductMap.get(key);
            BeanUtils.copyProperties(chProduct, chProductDto);

            if (!isNullorEmpty(chProductDto.getPartNumber())) {
                GItemMaster gItemMaster = itemDAO.getItemMaster(chProductDto.getPartNumber(), buList);
                if(gItemMaster != null && !isNullorEmpty(gItemMaster.getPartDesc())){
                    chProductDto.setPartDescription(gItemMaster.getPartDesc());
                }
            }

            if (!isNullorEmpty(chProductDto.getProject())) {
                GProject gProject = projectDAO.getProject(chProductDto.getProject(), buList);
                if(gProject != null) {
                    chProductDto.setProjectDesc(gProject.getProjectDesc());
                }
            }

            if (forReport) {
                if (chProductDto.getCasn() != null && chProductDto.getCasn() > 0) {
                    Correct caRecord = correctiveActionDAO.getCaRecords(chProductDto.getBusinessUnit(), chProductDto.getCasn());
                    if (caRecord != null) {
                        chProductDto.setCanumber(caRecord.getCanumber());
                        chProductDto.setCaStatus(caRecord.getCaStatus());
                    }
                }

                if (chProductDto.getProductMtsn() != null && chProductDto.getProductMtsn() > 0) {
                    MemoRequestDTO mreq = new MemoRequestDTO("CH", null, chProductDto.getProductMtsn());
                    MemoResponseDTO memo = memoService.getMemoText(mreq, chProductDto.getBusinessUnit());
                    if (memo != null) {
                        chProductDto.setCommentsText(memo.getMemoHtml());
                    }
                }
            }
            
            ChProductComplaintDTO chProductComplaintDto = new ChProductComplaintDTO();
            chProductComplaintDto.setProduct(chProductDto);

            if(chComplaintMap.get(key) != null) {
                ChComplaint chComplaint = chComplaintMap.get(key);
                ChComplaintDTO chComplaintDto = new ChComplaintDTO();
                BeanUtils.copyProperties(chComplaint, chComplaintDto);

                ChComplaintStd chComplaintStd = chComplaintStdMap.get(key);
                BeanUtils.copyProperties(chComplaintStd, chComplaintDto);

                if (forReport) {
                    if (chComplaintDto.getEventProbMtsn() != null && chComplaintDto.getEventProbMtsn() > 0) {
                        MemoRequestDTO mreq = new MemoRequestDTO("CH", null, chComplaintDto.getEventProbMtsn());
                        MemoResponseDTO memo = memoService.getMemoText(mreq, chProductDto.getBusinessUnit());
                        if (memo != null) {
                            chComplaintDto.setEventProblemDescription(memo.getMemoHtml());
                        }
                    }

                    AcIds user = accessControlDAO.getLoginId(chComplaintDto.getWhoModified());
                    chComplaintDto.setWhoModified(chComplaintDto.getWhoModified() + "   " + StringHelper.getConcatenatedString(user.getFirstname(), user.getLastname()));

                    if (StringUtils.isNotEmpty(chComplaintDto.getComplaintCode())) {
                        GComplaintCode cc = complaintCodeDao.getComplaintCode(chComplaintDto.getComplaintCode(), buList);
                        if (cc != null) {
                            chComplaintDto.setComplaintCode(chComplaintDto.getComplaintCode() + "   " + cc.getComplaintDesc());
                        }
                    }

                    if (StringUtils.isNotEmpty(chComplaintDto.getProgramCode())) {
                        GProgramCode pc = programDAO.getProgram(chComplaintDto.getProgramCode(), buList);
                        if (pc != null) {
                            chComplaintDto.setProgramCode(chComplaintDto.getProgramCode() + "   " + pc.getProgramDesc());
                        }
                    }

                    if (StringUtils.isNotEmpty(chComplaintDto.getProductGroup())) {
                        ChProductGroup pg = productGroupDAO.getProductGroup(chComplaintDto.getProductGroup(), buList);
                        if (pg != null) {
                            chComplaintDto.setProductGroup(chComplaintDto.getProductGroup() + "   " + pg.getProductGroupDesc());
                        }
                    }

                    if (StringUtils.isNotEmpty(chComplaintDto.getProductSubGroup())) {
                        ChProductSubgroup pg = productGroupDAO.getProductSubgroup(chComplaintDto.getProductSubGroup(),
                                buList);
                        if (pg != null) {
                            chComplaintDto.setProductSubGroup(chComplaintDto.getProductSubGroup() + "   " + pg.getProductSubgroupDesc());
                        }
                    }
                }

                chProductComplaintDto.setComplaint(chComplaintDto);
            }
            chProductComplaintList.add(chProductComplaintDto);
        }
        return chProductComplaintList;
    }

    private List<ChClosure> getChClosures(long chsn, String businessUnit, boolean forReport) {
        List<ChClosure> closureList = complaintHandlingDAO.getChClosures(chsn, businessUnit);

        if ( forReport ) {
            for (ChClosure cc : closureList) {
                AcIds user = accessControlDAO.getLoginId(cc.getWhoModified());
                cc.setWhoModified(cc.getWhoModified() + "   " + StringHelper.getConcatenatedString(user.getFirstname(), user.getLastname()));

                if (cc.getCloseMtsn() != null && cc.getCloseMtsn() > 0) {
                    MemoRequestDTO mreq = new MemoRequestDTO("CH", null, cc.getCloseMtsn());
                    MemoResponseDTO memo = memoService.getMemoText(mreq, cc.getBusinessUnit());
                    if (memo != null) {
                        cc.setClsCommentsText(memo.getMemoHtml());
                    }
                }
            }
        }

        return closureList;
    }

    private List<ChCca> getChCcaList(long chsn, String businessUnit, boolean forReport) {
        List<ChCca> chCcaList = complaintHandlingDAO.getChCauseCorrectiveActions(chsn, businessUnit);

        if (forReport) {
            List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);

            for (ChCca cca : chCcaList) {
                AcIds user = accessControlDAO.getLoginId(cca.getWhoModified());
                cca.setWhoModified(cca.getWhoModified() + "   " + StringHelper.getConcatenatedString(user.getFirstname(), user.getLastname()));

                if (StringUtils.isNotEmpty(cca.getCauseCode())) {
                    GCauseCodes cc = gCauseCodesDAO.getCauseCode(cca.getCauseCode(), buList);
                    if (cc != null) {
                        cca.setCauseCode(cca.getCauseCode() + "   " + cc.getCauseLongDesc());
                    }
                }

                if (StringUtils.isNotEmpty(cca.getCorrectCode())) {
                    GCaCode cc = correctiveActionDAO.getCaCodeData(cca.getCorrectCode(), buList);
                    if (cc != null) {
                        cca.setCorrectCode(cca.getCorrectCode() + "   " + cc.getCorrectLongDesc());
                    }
                }

                if (cca.getCauseMtsn() != null && cca.getCauseMtsn() > 0) {
                    MemoRequestDTO mreq = new MemoRequestDTO("CH", null, cca.getCauseMtsn());
                    MemoResponseDTO memo = memoService.getMemoText(mreq, cca.getBusinessUnit());
                    if (memo != null) {
                        cca.setCauseDescription(memo.getMemoHtml());
                    }
                }

                if (cca.getCorrectMtsn() != null && cca.getCorrectMtsn() > 0) {
                    MemoRequestDTO mreq = new MemoRequestDTO("CH", null, cca.getCorrectMtsn());
                    MemoResponseDTO memo = memoService.getMemoText(mreq, cca.getBusinessUnit());
                    if (memo != null) {
                        cca.setCorrectiveActionDescription(memo.getMemoHtml());
                    }
                }

                if (cca.getPreventMtsn() != null && cca.getPreventMtsn() > 0) {
                    MemoRequestDTO mreq = new MemoRequestDTO("CH", null, cca.getPreventMtsn());
                    MemoResponseDTO memo = memoService.getMemoText(mreq, cca.getBusinessUnit());
                    if (memo != null) {
                        cca.setPreventiveActionDescription(memo.getMemoHtml());
                    }
                }
            }
        }

        return chCcaList;
    }
    
    private List<ChEvaluationDTO> getChEvaluationList(long chsn, String businessUnit, boolean forReport) {//NOPMD
        List<ChEvaluationDTO> chChEvaluationList = new ArrayList<>();
        List<ChEvaluation> chEvaluations = complaintHandlingDAO.getChEvaluations(chsn, businessUnit);
        Map<String, ChEvaluation> chEvaluationMap = chEvaluations.stream().collect(Collectors.toMap(ChEvaluation::getChLetter, Function.identity()));
        List<ChEvaluationStd> chEvaluationsStd = complaintHandlingDAO.getChEvaluationsStandard(chsn, businessUnit);
        Map<String, ChEvaluationStd> chEvaluationsStdMap = chEvaluationsStd.stream().collect(Collectors.toMap(ChEvaluationStd::getChLetter, Function.identity()));
        
        for (String key : chEvaluationMap.keySet()) {
            ChEvaluation chEvaluation = chEvaluationMap.get(key);
            ChEvaluationDTO chEvaluationDto = new ChEvaluationDTO();
            BeanUtils.copyProperties(chEvaluation, chEvaluationDto);
            ChEvaluationStd chEvaluationStd = chEvaluationsStdMap.get(key);
            BeanUtils.copyProperties(chEvaluationStd, chEvaluationDto);
            chChEvaluationList.add(chEvaluationDto);

            if(chEvaluation.getNcsn() != null && chEvaluation.getNcsn() != 0) {
                Nonconform ncRecord = nonconformanceDAO.getNonconformance(chEvaluation.getNcsn(), businessUnit);
                if(ncRecord != null) {
                    chEvaluationDto.setNcStatus(ncRecord.getNcStatus());

                    if (forReport) {
                        chEvaluationDto.setNcnumber(ncRecord.getNcnumber());
                    }
                }
            }

            if (forReport) {
                List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);

                AcIds user = accessControlDAO.getLoginId(chEvaluation.getWhoModified());
                chEvaluationDto.setWhoModified(chEvaluationDto.getWhoModified() + "   " + StringHelper.getConcatenatedString(user.getFirstname(), user.getLastname()));

                if (StringUtils.isNotEmpty(chEvaluationDto.getComplaintCode())) {
                    GComplaintCode cc = complaintCodeDao.getComplaintCode(chEvaluationDto.getComplaintCode(), buList);
                    if (cc != null) {
                        chEvaluationDto.setComplaintCode(chEvaluationDto.getComplaintCode() + "   " + cc.getComplaintDesc());
                    }
                }

                if (StringUtils.isNotEmpty((chEvaluationDto.getCostWorkType()))) {
                    ChCostWorkType cwt = chCostWorkTypeDAO.getCostWorkType(chEvaluationDto.getCostWorkType(), buList);
                    if (cwt != null) {
                        chEvaluationDto.setCostWorkType(chEvaluationDto.getCostWorkType() + "   " + cwt.getCostWorkTypeDesc());
                    }
                }

                if (chEvaluationDto.getEvaluationMtsn() != null && chEvaluationDto.getEvaluationMtsn() > 0) {
                    MemoRequestDTO mreq = new MemoRequestDTO("CH", null, chEvaluationDto.getEvaluationMtsn());
                    MemoResponseDTO memo = memoService.getMemoText(mreq, chEvaluationDto.getBusinessUnit());
                    if (memo != null) {
                        chEvaluationDto.setCommentsText(memo.getMemoHtml());
                    }
                }
            }
        }
        
        return chChEvaluationList;
    }
    
    public ChApprovalsListResponseDTO getChApprovals(ChApprovalsListRequestDTO request) throws Exception{
        ChApprovalsListResponseDTO response = new ChApprovalsListResponseDTO();
        List<ChAppr> approvalGroups = complaintHandlingDAO.getChApprovals(request.getChsn(), request.getBusinessUnit());
        response.setApprovalsResponseDTO(approvalGroups);
        return response;
    }
    
    public ChActionHistoryResponseDTO getChActionHistoryList(ChBaseDTO request) throws Exception{
        ChActionHistoryResponseDTO response = new ChActionHistoryResponseDTO();
        List<ChAging> actionHistoryList = complaintHandlingDAO.getActionHistory(request.getChsn(), request.getBusinessUnit());
        response.setChActionHistoryList(actionHistoryList);
        return response;
    }
    
    public ChTypeListResponseDTO getChTypesToCreate(ChTypeRequestDTO request)throws Exception {
        ChTypeListResponseDTO response = new ChTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        //Update the allow deny map in userInfo
        Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        userInfo.setAllowDenyMap(allowDenyMap);

        List<String> chTypesToCreate = allowDenyMap.get("CHTypesCreate");
        List<ChType> chTypeList = new ArrayList<>();
        if (!isNull(chTypesToCreate) && !chTypesToCreate.isEmpty()) {
            chTypeList = chTypeDAO.getChTypesToCreate(chTypesToCreate, businessUnitList);
        }
        response.setChTypeList(chTypeList);
        return response;
    }

    public ChTypeListResponseDTO getChTypesToView(ChTypeRequestDTO request) throws Exception {
        ChTypeListResponseDTO response = new ChTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        //Update the allow deny map in userInfo
        Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        userInfo.setAllowDenyMap(allowDenyMap);

        List<String> chTypesToView = allowDenyMap.get("CHTypesView");

        List<ChType> chTypeList = chTypeDAO.getChTypesToCreate(chTypesToView, businessUnitList);
        response.setChTypeList(chTypeList);
        return response;
    }
    
    public ChProductComplaintListDTO saveChProductComplaint(ChProductComplaintListDTO req) throws Exception {
        Date now = dateUtils.getCurrentUTCDate();
        ChProductComplaintListDTO response = new ChProductComplaintListDTO();
//        List<ChProductDTO> chProductList = req.getProduct();
//        List<ChComplaintDTO> chComplaintList = req.getComplaint();
        List<ChProductComplaintDTO> chProductComplaintList = req.getChProductComplaint();
        List<ChProduct> chProductListFromDb = complaintHandlingDAO.getChProducts(req.getChsn(), req.getBusinessUnit());
        List<ChProductStd> chProductStdListFromDb = complaintHandlingDAO.getChProductsStandard(req.getChsn(), req.getBusinessUnit());
        List<ChComplaint> chComplaintListFromDb = complaintHandlingDAO.getChComplaints(req.getChsn(), req.getBusinessUnit());//NOPMD
        List<ChComplaintStd> chComplaintStdListFromDb = complaintHandlingDAO.getChComplaintsStd(req.getChsn(), req.getBusinessUnit());        
        if(!isNull(chProductListFromDb)){
            chProductListFromDb.forEach((chProductsFromDb) -> {
                boolean found = false;
                for(int i = 0; i < chProductComplaintList.size() && !found; i++) {
                    found = chProductComplaintList.get(i).getProduct().getChLetter().equals(chProductsFromDb.getChLetter());
                }
                if (!found) {
                    deleteChProductSerials(chProductsFromDb);
                    complaintHandlingDAO.deleteObject(chProductsFromDb);
                }
            });
            chProductStdListFromDb.forEach((chProductsFromDb) -> {
                boolean found = false;
                for(int i = 0; i < chProductComplaintList.size() && !found; i++) {
                    found = chProductComplaintList.get(i).getProduct().getChLetter().equals(chProductsFromDb.getChLetter());
                }
                if (!found) {
                    complaintHandlingDAO.deleteObject(chProductsFromDb);
                }
            });
            chComplaintListFromDb.forEach((chComplaintsFromDb) -> {
                boolean found = false;
                for(int i = 0; i < chProductComplaintList.size() && !found; i++) {
                    found = chProductComplaintList.get(i).getComplaint().getChLetter().equals(chComplaintsFromDb.getChLetter());
                }
                if (!found) {
                    complaintHandlingDAO.deleteObject(chComplaintsFromDb);
                }
            });
            chComplaintStdListFromDb.forEach((chComplaintsFromDb) -> {
                boolean found = false;
                for(int i = 0; i < chProductComplaintList.size() && !found; i++) {
                    found = chProductComplaintList.get(i).getComplaint().getChLetter().equals(chComplaintsFromDb.getChLetter());
                }
                if (!found) {
                    complaintHandlingDAO.deleteObject(chComplaintsFromDb);
                }
            });
        }
        this.saveUpdateChProducts(chProductComplaintList, chProductListFromDb, chProductStdListFromDb, req.getChsn(), now, req.getLoginId(), req.getBusinessUnit());
        this.saveUpdateChComplaints(chProductComplaintList, chComplaintListFromDb, chComplaintStdListFromDb, req.getChsn(), now, req.getLoginId(), req.getBusinessUnit());
        List<ChProductComplaintDTO> chProductComplaintResponse = getChProductComplaintList(req.getChsn(), req.getBusinessUnit(), false);
        response.setChProductComplaint(chProductComplaintResponse);
        return response;
    }
    
    private void deleteChProductSerials(ChProduct req) {
        ChSerialProductListDTO serialReq = new ChSerialProductListDTO();
        List<ChSerialProduct> serProdList = complaintHandlingDAO.getChSerialProductList(req.getChsn(), req.getChLetter(), req.getBusinessUnit());
        if (serProdList!= null && serProdList.size() > 0) {
            List<ChSerialProductDTO> chSerialProductDTOList = new ArrayList<>();
            for (ChSerialProduct chSerialProduct: serProdList ) {
                ChSerialProductDTO chSerialProductDTO = new ChSerialProductDTO();
                chSerialProductDTO.setChLetter(chSerialProduct.getChLetter());
                chSerialProductDTO.setChsn(chSerialProduct.getChsn());
                chSerialProductDTO.setSn(chSerialProduct.getSn());
                chSerialProductDTO.setBusinessUnit(chSerialProduct.getBusinessUnit());
                chSerialProductDTOList.add(chSerialProductDTO);
            }
            serialReq.setChSerialProductList(chSerialProductDTOList);
            deleteChSerialProductPerLetterPerTracebility(serialReq);
        }
    }
    
   private void saveUpdateChProducts(List<ChProductComplaintDTO> chProductList, List<ChProduct> chProductListFromDb, List<ChProductStd> chProductStdListFromDb, long chsn, Date now, String loginId, String businessUnit) throws IllegalAccessException, InvocationTargetException {//NOPMD
       if(chProductList != null){
            for(ChProductComplaintDTO chProduct: chProductList){
                ChProduct chProductUpdate = null;
                ChProductStd chProductStdUpdate = null;
                ChProduct fetchedChProduct = null;
                ChProductStd fetchedChProductStd = null;
                chProduct.getProduct().setChsn(chsn);
                //ChProduct fetchedChProduct = nonconformanceDAO.getChProduct(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
                boolean found = false;
                for(int i = 0; i < chProductListFromDb.size() && !found; i++) {
                    if (chProductListFromDb.get(i).getChLetter().equals(chProduct.getProduct().getChLetter())) {
                        fetchedChProduct = chProductListFromDb.get(i);
                        found = true;
                    }
                }
                for(int i = 0; i < chProductStdListFromDb.size(); i++) {
                    if (chProductStdListFromDb.get(i).getChLetter().equals(chProduct.getProduct().getChLetter())) {
                        fetchedChProductStd = chProductStdListFromDb.get(i);
                    }
                }

                boolean isNew = isNull(fetchedChProduct);
                boolean canSave = false;

                ChProduct updatesChProduct = new ChProduct();
                BeanUtils.copyProperties(chProduct.getProduct(), updatesChProduct,PropertyHelper.getNullPropertyNames(chProduct.getProduct()));
                ChProductStd updatesChProductStd = new ChProductStd();
                BeanUtils.copyProperties(chProduct.getProduct(), updatesChProductStd, PropertyHelper.getNullPropertyNames(chProduct.getProduct()));
                
                if (isNew) {
                    canSave = true;
                    chProductUpdate = updatesChProduct;
                    chProductStdUpdate = updatesChProductStd;
                    //SET DEFAULT PEOPERTIES
                    setDeafultChProductFields(chProductUpdate);
                } else {
                    updatesChProduct.setRevision(fetchedChProduct.getRevision());
                    updatesChProductStd.setRevision(fetchedChProductStd.getRevision());
                    String[] excludedProperties = {"commentsText","isAttachmentRevised","isTextRevised","chProductPk", "dateModified", "whoModified"};
                    canSave = (PropertyHelper.isModified(fetchedChProduct, updatesChProduct, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(chProduct.getProduct().getIsTextRevised()))  ||
                            ("T".equalsIgnoreCase(chProduct.getProduct().getIsAttachmentRevised())));
                    
                    String[] excludedProperties2 = {"chProductStdPk", "dateModified", "whoModified"};
                    canSave = canSave || (PropertyHelper.isModified(fetchedChProductStd, updatesChProductStd, false, excludedProperties2));
                    chProductUpdate = fetchedChProduct;
                    chProductStdUpdate = fetchedChProductStd;
                }
//                if (!canSave) {
//                    BeanUtils.copyProperties(chProductUpdate, chProduct.getProduct());
//                    BeanUtils.copyProperties(chProductStdUpdate, chProduct.getProduct());
//                    chProductResponse.add(chProduct);
//                }
                if (!canSave) {
                    continue;
                }

                chProductUpdate.setDateModified(now);
                chProductUpdate.setWhoModified(loginId);
                if (isNew) {
                    chProductUpdate.setRevision(1);
                    chProductUpdate.setBusinessUnit(businessUnit);
                    chProductStdUpdate.setRevision(1);
                    chProductStdUpdate.setBusinessUnit(businessUnit);
                    complaintHandlingDAO.saveChProduct(chProductUpdate, chProductStdUpdate, chProductUpdate.getCommentsText());
                } else {
                    String[] excludedProperties = {"chProductPk"};
                    BeanUtils.copyProperties(updatesChProduct, chProductUpdate, excludedProperties);
                    BeanUtils.copyProperties(updatesChProductStd, chProductStdUpdate, excludedProperties);
                    chProductUpdate.setDateModified(now);
                    chProductStdUpdate.setDateModified(now);
                    chProductUpdate.setRevision(chProductUpdate.getRevision() + 1);
                    chProductStdUpdate.setRevision(chProductStdUpdate.getRevision() + 1);
                    complaintHandlingDAO.updateChProduct(chProductUpdate, chProductStdUpdate, chProductUpdate.getCommentsText());
                }
//                BeanUtils.copyProperties(chProductUpdate, chProduct);
//                BeanUtils.copyProperties(chProductStdUpdate, chProduct);
//                chProductResponse.add(chProduct);
            }
        }
   }
    
    private void saveUpdateChComplaints(List<ChProductComplaintDTO> chComplaintList, List<ChComplaint> chComplaintListFromDb, List<ChComplaintStd> chComplaintStdListFromDb, long chsn, Date now, String loginId, String businessUnit) throws IllegalAccessException, InvocationTargetException {//NOPMD
        if(chComplaintList != null){
            for(ChProductComplaintDTO chComplaint: chComplaintList){
                ChComplaint chComplaintUpdate = null;
                ChComplaintStd chComplaintStdUpdate = null;
                ChComplaint fetchedChComplaint = null;
                ChComplaintStd fetchedChComplaintStd = null;
                chComplaint.getComplaint().setChsn(chsn);
                //ChComplaint fetchedChComplaint = nonconformanceDAO.getChComplaint(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
                boolean found = false;
                for(int i = 0; i < chComplaintListFromDb.size() && !found; i++) {
                    if (chComplaintListFromDb.get(i).getChLetter().equals(chComplaint.getComplaint().getChLetter())) {
                        fetchedChComplaint = chComplaintListFromDb.get(i);
                        found = true;
                    }
                }
                for(int i = 0; i < chComplaintStdListFromDb.size(); i++) {
                    if (chComplaintStdListFromDb.get(i).getChLetter().equals(chComplaint.getComplaint().getChLetter())) {
                        fetchedChComplaintStd = chComplaintStdListFromDb.get(i);
                    }
                }

                boolean isNew = isNull(fetchedChComplaint);
                boolean canSave = false;

                ChComplaint updatesChComplaint = new ChComplaint();
                ChComplaintStd updatesChComplaintStd = new ChComplaintStd();
                BeanUtils.copyProperties(chComplaint.getComplaint(), updatesChComplaint,PropertyHelper.getNullPropertyNames(chComplaint.getComplaint()));
                BeanUtils.copyProperties(chComplaint.getComplaint(), updatesChComplaintStd,PropertyHelper.getNullPropertyNames(chComplaint.getComplaint()));

                if (isNew) {
                    canSave = true;
                    chComplaintUpdate = updatesChComplaint;
                    chComplaintStdUpdate = updatesChComplaintStd;
                    //SET DEFAULT PEOPERTIES    
                    setDeafultChComplaintFields(chComplaintUpdate);
                } else {
                    updatesChComplaint.setRevision(fetchedChComplaint.getRevision());
                    String[] excludedProperties = {"commentsText","isAttachmentRevised","isTextRevised","chComplaintPk", "dateModified", "whoModified"};
                    canSave = (PropertyHelper.isModified(fetchedChComplaint, updatesChComplaint, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(chComplaint.getComplaint().getIsTextRevised()))  ||
                            ("T".equalsIgnoreCase(chComplaint.getComplaint().getIsAttachmentRevised())));
                    String[] excludedProperties2 = {"chComplaintStdPk", "dateModified", "whoModified"};
                    canSave = canSave || (PropertyHelper.isModified(fetchedChComplaintStd, updatesChComplaintStd, false, excludedProperties2) ||
                            ("T".equalsIgnoreCase(chComplaint.getComplaint().getIsTextRevised()))  ||
                            ("T".equalsIgnoreCase(chComplaint.getComplaint().getIsAttachmentRevised())));
                    chComplaintUpdate = fetchedChComplaint;
                    chComplaintStdUpdate = fetchedChComplaintStd;
                }
//                if (!canSave) {
//                    BeanUtils.copyProperties(chComplaintUpdate, chComplaint);
//                    BeanUtils.copyProperties(chComplaintStdUpdate, chComplaint);
//                    chComplaintResponse.add(chComplaint);
//                }
                if (!canSave) {
                    continue;
                }

                chComplaintUpdate.setDateModified(now);
                chComplaintUpdate.setWhoModified(loginId);
                chComplaintStdUpdate.setDateModified(now);
                chComplaintStdUpdate.setWhoModified(loginId);
                if (isNew) {
                    chComplaintUpdate.setRevision(1);
                    chComplaintUpdate.setBusinessUnit(businessUnit);
                    chComplaintStdUpdate.setRevision(1);
                    chComplaintStdUpdate.setBusinessUnit(businessUnit);
                    complaintHandlingDAO.saveChComplaint(chComplaintUpdate, chComplaintStdUpdate, chComplaintUpdate.getEventProblemDescription());
                } else {
                    String[] excludedProperties = {"chComplaintPk"};
                    BeanUtils.copyProperties(updatesChComplaint, chComplaintUpdate, excludedProperties);
                    chComplaintUpdate.setRevision(chComplaintUpdate.getRevision() + 1);
                    BeanUtils.copyProperties(updatesChComplaintStd, chComplaintStdUpdate, excludedProperties);
                    chComplaintUpdate.setDateModified(now);
                    chComplaintStdUpdate.setDateModified(now);
                    chComplaintStdUpdate.setRevision(chComplaintStdUpdate.getRevision() + 1);
                    complaintHandlingDAO.updateChComplaint(chComplaintUpdate, chComplaintStdUpdate, chComplaintUpdate.getEventProblemDescription());
                }
//                BeanUtils.copyProperties(chComplaintUpdate, chComplaint);
//                BeanUtils.copyProperties(chComplaintStdUpdate, chComplaint);
//                chComplaintResponse.add(chComplaint);
            }
        }
    }
    
    private void setDeafultChProductFields(ChProduct chProduct){
        if(isNull(chProduct.getAttachmentGrp())){
            chProduct.setAttachmentGrp(0);
        }
        chProduct.setToBeReturned("T");
        if(isNullorEmpty(chProduct.getIsTextRevised())) {
            chProduct.setIsTextRevised("F");
        }
        if(isNullorEmpty(chProduct.getIsAttachmentRevised())) {
            chProduct.setIsAttachmentRevised("F");
        }
        chProduct.setIsLetterDeleted("F");
    }
    
    private void setDeafultChComplaintFields(ChComplaint chComplaint){
        if(isNull(chComplaint.getAttachmentGrp())){
            chComplaint.setAttachmentGrp(0);
        }
        chComplaint.setPopupComplete("F");
        chComplaint.setIsPopupRevised("F");
        if(isNullorEmpty(chComplaint.getIsTextRevised())) {
            chComplaint.setIsTextRevised("F");
        }
        if(isNullorEmpty(chComplaint.getIsAttachmentRevised())) {
            chComplaint.setIsAttachmentRevised("F");
        }
        chComplaint.setIsLetterDeleted("F");
    }
            
    private void setDeafultChCcaFields(ChCca chCca){
        if(isNull(chCca.getAttachGrpCause())){
            chCca.setAttachGrpCause(0);
        }
        if(isNull(chCca.getAttachGrpCorr())){
            chCca.setAttachGrpCorr(0);
        }
        if(isNull(chCca.getAttachGrpPrev())){
            chCca.setAttachGrpPrev(0);
        }
        chCca.setPopupComplete("F");
        chCca.setIsPopupRevised("F");
        chCca.setIsCaTextRevised("F");
        chCca.setIsCauseTextRevised("F");
        chCca.setIsPaTextRevised("F");
        chCca.setIsCaAttachmentRevised("F");
        chCca.setIsCauseAttachmentRevised("F");
        chCca.setIsPaAttachmentRevised("F");
        chCca.setIsLetterDeleted("F");
    }
    
    private void setDeafultChClosureFields(ChClosure chClosure){
        if(isNull(chClosure.getAttachmentGrp())){
            chClosure.setAttachmentGrp(0);
        }
        chClosure.setPopupComplete("F");
        chClosure.setIsPopupRevised("F");
        if(isNullorEmpty(chClosure.getIsAttachmentRevised())) {
            chClosure.setIsAttachmentRevised("F");
        }
        if(isNullorEmpty(chClosure.getIsTextRevised())) {
            chClosure.setIsTextRevised("F");
        }
        chClosure.setIsLetterDeleted("F");
    }
    
    private void setDeafultChEvaluationFields(ChEvaluation chEvaluation){
        if(isNull(chEvaluation.getAttachmentGrp())){
            chEvaluation.setAttachmentGrp(0);
        }
        chEvaluation.setComplaintValid("F");
        chEvaluation.setPopupComplete("F");
        chEvaluation.setIsPopupRevised("F");
        if(isNullorEmpty(chEvaluation.getIsTextRevised())) {
            chEvaluation.setIsTextRevised("F");
        }
        if(isNullorEmpty(chEvaluation.getIsAttachmentRevised())) {
            chEvaluation.setIsAttachmentRevised("F");
        }
        chEvaluation.setIsLetterDeleted("F");
    }
    
    public ChEvaluationListDTO saveChEvaluation(ChEvaluationListDTO req) throws Exception {
        Date now = dateUtils.getCurrentUTCDate();
        ChEvaluationListDTO response = new ChEvaluationListDTO();
        List<ChEvaluationDTO> chEvaluationList = req.getChEvaluation();
        List<ChEvaluation> chEvaluationListFromDb = complaintHandlingDAO.getChEvaluations(req.getChsn(), req.getBusinessUnit());
        List<ChEvaluationStd> chEvaluationStdListFromDb = complaintHandlingDAO.getChEvaluationsStd(req.getChsn(), req.getBusinessUnit());
//        if(!isNull(chEvaluationListFromDb)){
//            chEvaluationListFromDb.forEach((chEvaluationsFromDb) -> {
//                boolean found = false;
//                for(int i = 0; i < chEvaluationList.size() && !found; i++) {
//                    found = chEvaluationList.get(i).getChLetter().equals(chEvaluationsFromDb.getChLetter());
//                }
//                if (!found) {
//                    complaintHandlingDAO.deleteObject(chEvaluationsFromDb);
//                }
//            });
//        }
//        if(!isNull(chEvaluationStdListFromDb)){
//            chEvaluationStdListFromDb.forEach((chEvaluationsFromDb) -> {
//                boolean found = false;
//                for(int i = 0; i < chEvaluationList.size() && !found; i++) {
//                    found = chEvaluationList.get(i).getChLetter().equals(chEvaluationsFromDb.getChLetter());
//                }
//                if (!found) {
//                    complaintHandlingDAO.deleteObject(chEvaluationsFromDb);
//                }
//            });
//        }
        this.saveEvaluation(chEvaluationList, chEvaluationListFromDb, chEvaluationStdListFromDb, req.getChsn(), now, req.getLoginId(), req.getBusinessUnit());
        List<ChEvaluationDTO> chEvaluationResponse = this.getChEvaluationList(req.getChsn(), req.getBusinessUnit(), false);
        response.setChEvaluation(chEvaluationResponse);
        return response;
    }
    
    private void saveEvaluation(List<ChEvaluationDTO> chEvaluationList, List<ChEvaluation> chEvaluationListFromDb, List<ChEvaluationStd> chEvaluationStdListFromDb, long chsn, Date now, String loginId, String businessUnit) throws Exception {
       if(chEvaluationList != null){
            for(ChEvaluationDTO chEvaluation: chEvaluationList){
                ChEvaluation chEvaluationUpdate = null;
                ChEvaluationStd chEvaluationStdUpdate = null;
                ChEvaluation fetchedChEvaluation = null;
                ChEvaluationStd fetchedChEvaluationStd = null;
                chEvaluation.setChsn(chsn);
                //Ncline fetchedChEvaluation = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
                boolean found = false;
                for(int i = 0; i < chEvaluationListFromDb.size() && !found; i++) {
                    if (chEvaluationListFromDb.get(i).getChLetter().equals(chEvaluation.getChLetter())) {
                        fetchedChEvaluation = chEvaluationListFromDb.get(i);
                        found = true;
                    }
                }
                for(int i = 0; i < chEvaluationStdListFromDb.size(); i++) {
                    if (chEvaluationStdListFromDb.get(i).getChLetter().equals(chEvaluation.getChLetter())) {
                        fetchedChEvaluationStd = chEvaluationStdListFromDb.get(i);
                    }
                }

                boolean isNew = isNull(fetchedChEvaluation);
                boolean canSave = false;

                ChEvaluation updateChEvaluation = new ChEvaluation();
                BeanUtils.copyProperties(chEvaluation, updateChEvaluation,PropertyHelper.getNullPropertyNames(chEvaluation));
                ChEvaluationStd updateChEvaluationStd = new ChEvaluationStd();
                BeanUtils.copyProperties(chEvaluation, updateChEvaluationStd,PropertyHelper.getNullPropertyNames(chEvaluation));

                if (isNew) {
                    canSave = true;
                    chEvaluationUpdate = updateChEvaluation;
                    chEvaluationStdUpdate = updateChEvaluationStd;
                    //SET DEFAULT PEOPERTIES
                    setDeafultChEvaluationFields(chEvaluationUpdate);
                } else {
                    updateChEvaluation.setRevision(fetchedChEvaluation.getRevision());
                    updateChEvaluationStd.setRevision(fetchedChEvaluationStd.getRevision());
                    String[] excludedProperties = {"commentsText","isAttachmentRevised","isTextRevised","chEvaluationPk", "dateModified", "whoModified"};
                    canSave = (PropertyHelper.isModified(fetchedChEvaluation, updateChEvaluation, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(chEvaluation.getIsTextRevised()))  ||
                            ("T".equalsIgnoreCase(chEvaluation.getIsAttachmentRevised())));
                    String[] excludedProperties2 = {"chEvaluationStdPk", "dateModified", "whoModified"};
                    canSave = canSave || (PropertyHelper.isModified(fetchedChEvaluationStd, updateChEvaluationStd, false, excludedProperties2));
                    chEvaluationUpdate = fetchedChEvaluation;
                    chEvaluationStdUpdate = fetchedChEvaluationStd;
                }
//                if (!canSave) {
//                    chEvaluationResponse.add(chEvaluationUpdate);
//                }
                if(chEvaluation.isCanRemoveCa() || chEvaluation.getCasn() != null) {
                    if(chEvaluation.getCasn() != null) {
                        Correct correctiveActionRecord = correctiveActionDAO.getCaRecords(chEvaluation.getBusinessUnit(), chEvaluation.getCasn());
                        if (correctiveActionRecord == null) {
                            throw new Exception("CA_NOT_FOUND");
                        }
                    }
                    ChProduct chProduct = complaintHandlingDAO.getChProduct(chEvaluation.getChsn(),chEvaluation.getChLetter(), chEvaluation.getBusinessUnit());
                    if(chProduct != null) {
                        chProduct.setCasn(chEvaluation.getCasn());
                        complaintHandlingDAO.updateChProduct(chProduct);
                    }
                }

                if (!canSave) {
                    continue;
                }

                chEvaluationUpdate.setDateModified(now);
                chEvaluationUpdate.setWhoModified(loginId);
                if (isNew) {
                    chEvaluationUpdate.setRevision(1);
                    chEvaluationUpdate.setBusinessUnit(businessUnit);
                    chEvaluationStdUpdate.setRevision(1);
                    chEvaluationStdUpdate.setBusinessUnit(businessUnit);
                    complaintHandlingDAO.saveChEvaluation(chEvaluationUpdate, chEvaluationStdUpdate, chEvaluationUpdate.getCommentsText());
                } else {
                    String[] excludedProperties = {"chEvaluationPk"};
                    BeanUtils.copyProperties(updateChEvaluation, chEvaluationUpdate, excludedProperties);
                    BeanUtils.copyProperties(updateChEvaluationStd, chEvaluationStdUpdate, excludedProperties);
                    chEvaluationUpdate.setRevision(chEvaluationUpdate.getRevision() + 1);
                    chEvaluationStdUpdate.setRevision(chEvaluationStdUpdate.getRevision() + 1);
                    chEvaluationUpdate.setDateModified(now);
                    chEvaluationStdUpdate.setDateModified(now);
                    complaintHandlingDAO.updateChEvaluation(chEvaluationUpdate, chEvaluationStdUpdate, chEvaluationUpdate.getCommentsText());
                }
//                chEvaluationResponse.add(chEvaluationUpdate);
            }
        }
   }
    
   public ChCcaListDTO saveChCca(ChCcaListDTO req) throws Exception {
        Date now = dateUtils.getCurrentUTCDate();
        ChCcaListDTO response = new ChCcaListDTO();
        List<ChCca> chCcaResponse = new ArrayList<>();
        List<ChCca> chCcaList = req.getCauseCorrectiveActions();
        List<ChCca> chCcaListFromDb = complaintHandlingDAO.getChCauseCorrectiveActions(req.getChsn(), req.getBusinessUnit());
        if(!isNull(chCcaListFromDb)){
            chCcaListFromDb.forEach((chCcasFromDb) -> {
                boolean found = false;
                for(int i = 0; i < chCcaList.size() && !found; i++) {
                    found = chCcaList.get(i).getChLetter().equals(chCcasFromDb.getChLetter());
                }
                if (!found) {
                    complaintHandlingDAO.deleteObject(chCcasFromDb);
                }
            });
        }
        this.saveCca(chCcaList, chCcaListFromDb, req.getChsn(), now, req.getLoginId(), req.getBusinessUnit(), chCcaResponse);
        response.setCauseCorrectiveActions(chCcaResponse);
        return response;
    }
    
    private void saveCca(List<ChCca> chCcaList, List<ChCca> chCcaListFromDb, long chsn, Date now, String loginId, String businessUnit, List<ChCca> chCcaResponse) throws IllegalAccessException, InvocationTargetException {
       if(chCcaList != null){
            for(ChCca chCca: chCcaList){
                ChCca chCcaUpdate = null;
                ChCca fetchedChCca = null;
                chCca.setChsn(chsn);
                //Ncline fetchedChCca = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
                boolean found = false;
                for(int i = 0; i < chCcaListFromDb.size() && !found; i++) {
                    if (chCcaListFromDb.get(i).getChLetter().equals(chCca.getChLetter())) {
                        fetchedChCca = chCcaListFromDb.get(i);
                        found = true;
                    }
                }

                boolean isNew = isNull(fetchedChCca);
                boolean canSave = false;

                ChCca updateChCca = new ChCca();
                BeanUtils.copyProperties(chCca, updateChCca,PropertyHelper.getNullPropertyNames(chCca));

                if (isNew) {
                    canSave = true;
                    chCcaUpdate = updateChCca;
                    //SET DEFAULT PEOPERTIES
                    setDeafultChCcaFields(chCcaUpdate);
                } else {
                    updateChCca.setRevision(fetchedChCca.getRevision());
                    String[] excludedProperties = {"isCauseAttachmentRevised", "isPaAttachmentRevised", "isCaAttachmentRevised", "isCaTextRevised", "isCauseTextRevised", "isPaTextRevised", "chCcaPk", "causeDescription", "correctiveActionDescription", "preventiveActionDescription", "dateModified", "whoModified"};
                    canSave = (PropertyHelper.isModified(fetchedChCca, updateChCca, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(chCca.getIsCauseTextRevised()))  ||
                            ("T".equalsIgnoreCase(chCca.getIsCaTextRevised()))  ||
                            ("T".equalsIgnoreCase(chCca.getIsPaTextRevised()))  ||
                            ("T".equalsIgnoreCase(chCca.getIsCauseAttachmentRevised()))  ||
                            ("T".equalsIgnoreCase(chCca.getIsPaAttachmentRevised()))  ||
                            ("T".equalsIgnoreCase(chCca.getIsCaAttachmentRevised())));
                    chCcaUpdate = fetchedChCca;
                }
                if (!canSave) {
                    chCcaResponse.add(chCcaUpdate);
                }
                if (!canSave) {
                    continue;
                }

                chCcaUpdate.setDateModified(now);
                chCcaUpdate.setWhoModified(loginId);
                if (isNew) {
                    chCcaUpdate.setRevision(1);
                    chCcaUpdate.setBusinessUnit(businessUnit);
                    complaintHandlingDAO.saveChCca(chCcaUpdate, chCcaUpdate.getCauseDescription(), chCcaUpdate.getCorrectiveActionDescription(), chCcaUpdate.getPreventiveActionDescription());
                } else {
                    String[] excludedProperties = {"chCcaPk"};
                    BeanUtils.copyProperties(updateChCca, chCcaUpdate, excludedProperties);
                    chCcaUpdate.setRevision(chCcaUpdate.getRevision() + 1);
                    chCcaUpdate.setDateModified(now);
                    complaintHandlingDAO.updateChCca(chCcaUpdate, chCcaUpdate.getCauseDescription(), chCcaUpdate.getCorrectiveActionDescription(), chCcaUpdate.getPreventiveActionDescription());
                }
                chCcaResponse.add(chCcaUpdate);
            }
        }
    }
    
    public ChClosureListDTO saveChClosure(ChClosureListDTO req) throws Exception {
        Date now = dateUtils.getCurrentUTCDate();
        ChClosureListDTO response = new ChClosureListDTO();
        List<ChClosure> chClosureResponse = new ArrayList<>();
        List<ChClosure> chClosureList = req.getChClosures();
        List<ChClosure> chClosureListFromDb = complaintHandlingDAO.getChClosures(req.getChsn(), req.getBusinessUnit());
        if(!isNull(chClosureListFromDb)){
            chClosureListFromDb.forEach((chClosuresFromDb) -> {
                boolean found = false;
                for(int i = 0; i < chClosureList.size() && !found; i++) {
                    found = chClosureList.get(i).getChLetter().equals(chClosuresFromDb.getChLetter());
                }
                if (!found) {
                    complaintHandlingDAO.deleteObject(chClosuresFromDb);
                }
            });
        }
        this.saveChClosure(chClosureList, chClosureListFromDb, req.getChsn(), now, req.getLoginId(), req.getBusinessUnit(), chClosureResponse);
        response.setChClosures(chClosureResponse);
        return response;
    }
    
    private void saveChClosure(List<ChClosure> chClosureList, List<ChClosure> chClosureListFromDb, long chsn, Date now, String loginId, String businessUnit, List<ChClosure> chClosureResponse) throws IllegalAccessException, InvocationTargetException {
       if(chClosureList != null){
            for(ChClosure chClosure: chClosureList){
                ChClosure chClosureUpdate = null;
                ChClosure fetchedChClosure = null;
                chClosure.setChsn(chsn);
                //Ncline fetchedChClosure = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
                boolean found = false;
                for(int i = 0; i < chClosureListFromDb.size() && !found; i++) {
                    if (chClosureListFromDb.get(i).getChLetter().equals(chClosure.getChLetter())) {
                        fetchedChClosure = chClosureListFromDb.get(i);
                        found = true;
                    }
                }

                boolean isNew = isNull(fetchedChClosure);
                boolean canSave = false;

                ChClosure updateChClosure = new ChClosure();
                BeanUtils.copyProperties(chClosure, updateChClosure,PropertyHelper.getNullPropertyNames(chClosure));

                if (isNew) {
                    canSave = true;
                    chClosureUpdate = updateChClosure;
                    //SET DEFAULT PEOPERTIES
                    setDeafultChClosureFields(chClosureUpdate);
                } else {
                    updateChClosure.setRevision(fetchedChClosure.getRevision());
                    String[] excludedProperties = {"isTextRevised", "isAttachmentRevised", "chClosurePk", "clsCommentsText", "dateModified", "whoModified"};
                    canSave = (PropertyHelper.isModified(fetchedChClosure, updateChClosure, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(chClosure.getIsTextRevised()))  ||
                            ("T".equalsIgnoreCase(chClosure.getIsAttachmentRevised())));
                    chClosureUpdate = fetchedChClosure;
                }
                if (!canSave) {
                    chClosureResponse.add(chClosureUpdate);
                }
                if (!canSave) {
                    continue;
                }

                chClosureUpdate.setDateModified(now);
                chClosureUpdate.setWhoModified(loginId);
                if (isNew) {
                    chClosureUpdate.setRevision(1);
                    chClosureUpdate.setBusinessUnit(businessUnit);
                    complaintHandlingDAO.saveChClosure(chClosureUpdate, chClosureUpdate.getClsCommentsText());
                } else {
                    String[] excludedProperties = {"chClosurePk"};
                    BeanUtils.copyProperties(updateChClosure, chClosureUpdate, excludedProperties);
                    chClosureUpdate.setDateModified(now);
                    chClosureUpdate.setRevision(chClosureUpdate.getRevision() + 1);
                    complaintHandlingDAO.updateChClosure(chClosureUpdate, chClosureUpdate.getClsCommentsText());
                }
                chClosureResponse.add(chClosureUpdate);
            }
        }
    }
    
    private void addDetailJoins(List<String> joins) {
        
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_IDENTIFICATION_MED ")) {
            joins.add("LEFT JOIN CH_IDENTIFICATION_MED ON CH_IDENTIFICATION_MED.CHSN = CH_IDENTIFICATION.CHSN AND CH_IDENTIFICATION_MED.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT");
        }
        addProjectJoin(joins);
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_PRODUCT_MED ")) {
            joins.add("LEFT JOIN CH_PRODUCT_MED ON CH_PRODUCT_MED.CHSN = CH_PRODUCT.CHSN AND CH_PRODUCT_MED.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_PRODUCT_MED.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_COMPLAINT ")) {
            joins.add("LEFT JOIN CH_COMPLAINT ON CH_COMPLAINT.CHSN = CH_PRODUCT.CHSN AND CH_COMPLAINT.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_COMPLAINT.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_COMPLAINT_STD ")) {
            joins.add("LEFT JOIN CH_COMPLAINT_STD ON CH_COMPLAINT_STD.CHSN = CH_PRODUCT.CHSN AND CH_COMPLAINT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_COMPLAINT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_COMPLAINT_MED ")) {
            joins.add("LEFT JOIN CH_COMPLAINT_MED ON CH_COMPLAINT_MED.CHSN = CH_PRODUCT.CHSN AND CH_COMPLAINT_MED.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_COMPLAINT_MED.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_EVALUATION ")) {
            joins.add("LEFT JOIN CH_EVALUATION ON CH_EVALUATION.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_EVALUATION_STD ")) {
            joins.add("LEFT JOIN CH_EVALUATION_STD ON CH_EVALUATION_STD.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_EVALUATION_MED ")) {
            joins.add("LEFT JOIN CH_EVALUATION_MED ON CH_EVALUATION_MED.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION_MED.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION_MED.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_CCA ")) {
            joins.add("LEFT JOIN CH_CCA ON CH_CCA.CHSN = CH_PRODUCT.CHSN AND CH_CCA.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_CCA.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT");
        }
    }
    
    private void addProjectJoin(List<String> joins) {
        if(!StringHelper.stringListHasSubstring(joins, "JOIN CH_PRODUCT_STD ")) {
            joins.add("LEFT JOIN CH_PRODUCT_STD ON CH_PRODUCT_STD.CHSN = CH_PRODUCT.CHSN " +
                    "AND CH_PRODUCT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER " +
                    "AND CH_PRODUCT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT \n");
        }
        if(!StringHelper.stringListHasSubstring(joins, "JOIN G_PROJECT ")) {
            joins.add("LEFT JOIN G_PROJECT ON CH_PRODUCT_STD.CHSN = CH_PRODUCT.CHSN " +
                    "AND CH_PRODUCT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER " +
                    "AND CH_PRODUCT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT " +
                    "AND CH_PRODUCT_STD.PROJECT = G_PROJECT.PROJECT " +
                    "AND CH_PRODUCT_STD.BUSINESS_UNIT = G_PROJECT.BUSINESS_UNIT");
        }
    }
    
    private void addDetail(QueryOptionsDTO qOptions) {
        List<SelectDTO> selects = qOptions.getSelects();
        SelectDTO dto;
        
        // add fields to select
        // We'll be inserting starting at the beginning
        int i = 0;
        dto = new SelectDTO();
        dto.setDbField("CH_IDENTIFICATION_MED.RPT_BY_HEALTH_PROF");
        dto.setSelectAs("RPT_BY_HEALTH_PROF");
        dto.setDisplayKey("HEALTH_PROFESSIONAL");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.CH_LETTER");
        dto.setSelectAs("NEW_CH_LETTER");
        dto.setDisplayKey("SLD_NEW_CH_LETTER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.LINE_QTY");
        dto.setSelectAs("NEW_LINE_QTY");
        dto.setDisplayKey("SLD_NEW_LINE_QUANTITY");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.WORK_ORDER");
        dto.setSelectAs("NEW_WORK_ORDER");
        dto.setDisplayKey("SLD_NEW_WORK_ORDER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.PART_NUMBER");
        dto.setSelectAs("NEW_PART_NUM");
        dto.setDisplayKey("SLD_NEW_PART_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.MANUFACTURE_SITE");
        dto.setSelectAs("NEW_MANUFACTURE_SITE");
        dto.setDisplayKey("SLD_NEW_MANUFACTURER_SITE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.LOCATE_CODE");
        dto.setSelectAs("NEW_LOCATE_CODE");
        dto.setDisplayKey("SLD_NEW_LOCATION_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.WORK_SUPERVISOR");
        dto.setSelectAs("NEW_WORK_SUPERVISOR");
        dto.setDisplayKey("SLD_NEW_WORK_SUPERVISOR");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.DEVICE_TYPE");
        dto.setSelectAs("NEW_DEVICE_TYPE");
        dto.setDisplayKey("SLD_NEW_DEVICE_TYPE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.PRODUCT_MODEL_NUM");
        dto.setSelectAs("NEW_PRODUCT_MODEL_NUM");
        dto.setDisplayKey("SLD_NEW_MODEL_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.LOT_NUMBER");
        dto.setSelectAs("NEW_LOT_NUM");
        dto.setDisplayKey("SLD_NEW_LOT_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.OTHER");
        dto.setSelectAs("NEW_OTHER");
        dto.setDisplayKey("OTHER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.TO_BE_RETURNED");
        dto.setSelectAs("NEW_TO_BE_RETURNED");
        dto.setDisplayKey("SLD_NEW_TO_BE_RETURNED");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.DATE_EXPECT_RETURN");
        dto.setSelectAs("NEW_DATE_EXPECT_RETURN");
        dto.setDisplayKey("SLD_NEW_DATE_OF_EXPECTED_RETURN");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.DATE_ACTUAL_RETURN");
        dto.setSelectAs("NEW_DATE_ACTUAL_RETURN");
        dto.setDisplayKey("SLD_NEW_DATE_OF_ACTUAL_RETURN");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.CONTRACT");
        dto.setSelectAs("NEW_CONTRACT");
        dto.setDisplayKey("SLD_NEW_CONTRACT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.PROJECT");
        dto.setSelectAs("NEW_PROJECT");
        dto.setDisplayKey("SLD_NEW_PROJECT");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("G_PROJECT.PROJECT_DESC");
        dto.setSelectAs("NEW_PROJECT_DESC");
        dto.setDisplayKey("SLD_NEW_PROJECT_DESC");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.RETURN_AUTH_NUMBER");
        dto.setSelectAs("NEW_RETURN_AUTH_NUM");
        dto.setDisplayKey("SLD_NEW_RMA_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.ORG_SALES_ORDER_NUMBER");
        dto.setSelectAs("NEW_ORG_SALES_ORDER_NUM");
        dto.setDisplayKey("SLD_NEW_SALES_ORDER_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.ORG_SALES_LINE_ITEM_NUMBER");
        dto.setSelectAs("NEW_ORG_SALES_LINE_ITEM_NUM");
        dto.setDisplayKey("SLD_NEW_SALES_ORDER_LINE_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.INVOICE_DOC_NUMBER");
        dto.setSelectAs("NEW_INVOICE_DOC_NUM");
        dto.setDisplayKey("SLD_NEW_INVOICE_DOCUMENT_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.CUSTOMER_QAR_NUMBER");
        dto.setSelectAs("NEW_CUSTOMER_QAR_NUM");
        dto.setDisplayKey("SLD_NEW_CUSTOMER_QAR_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.VALUE");
        dto.setSelectAs("NEW_VALUE");
        dto.setDisplayKey("SLD_NEW_VALUE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_STD.QUANTITY_SHIPPED");
        dto.setSelectAs("NEW_QUANTITY_SHIPPED");
        dto.setDisplayKey("SLD_NEW_QUANTITY_SHIPPED");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT_MED.OPERATOR_OF_DEVICE");
        dto.setSelectAs("NEW_OPERATOR_OF_DEVICE");
        dto.setDisplayKey("NEW_OPERATOR_OF_DEVICE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_PRODUCT.CASN");
        dto.setSelectAs("NEW_CASN");
        dto.setDisplayKey("SLD_NEW_CASN");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT.CH_LETTER");
        dto.setSelectAs("WC_CH_LETTER");
        dto.setDisplayKey("SLD_WC_CH_LETTER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT.COMPLAINT_CODE");
        dto.setSelectAs("WC_COMPLAINT_CODE");
        dto.setDisplayKey("SLD_WC_COMPLAINT_CODER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT.DEVICE_SITE_LOC");
        dto.setSelectAs("WC_DEVICE_SITE_LOC");
        dto.setDisplayKey("SLD_WC_DEVICE_SITE_LOCATION");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT.DATE_OF_INCIDENT");
        dto.setSelectAs("WC_DATE_OF_INCIDENT");
        dto.setDisplayKey("SLD_WC_DATE_OF_INCIDENT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_STD.DATE_SHIPPED");
        dto.setSelectAs("WC_DATE_SHIPPED");
        dto.setDisplayKey("SLD_WC_DATE_SHIPPED");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_STD.DATE_WARRANTY_EXP");
        dto.setSelectAs("WC_DATE_WARRANTY_EXP");
        dto.setDisplayKey("SLD_WC_DATE_WARRANTY_EXPIRES");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT.EVENT_LOCATION");
        dto.setSelectAs("WC_EVENT_LOCATION");
        dto.setDisplayKey("SLD_WC_EVENT_LOCATION");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_STD.ELAPSED_TIME_INDICATOR");
        dto.setSelectAs("WC_ELAPSED_TIME_INDICATOR");
        dto.setDisplayKey("SLD_WC_ELAPSED_TIME_INDICATOR");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_STD.PRODUCT_GROUP");
        dto.setSelectAs("WC_PRODUCT_GROUP");
        dto.setDisplayKey("SLD_WC_PRODUCT_GROUP");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_STD.PRODUCT_SUB_GROUP");
        dto.setSelectAs("WC_PRODUCT_SUB_GROUP");
        dto.setDisplayKey("SLD_WC_PRODUCT_SUB_GROUP");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_STD.ENVIRONMENT");
        dto.setSelectAs("WC_ENVIRONMENT");
        dto.setDisplayKey("SLD_WC_ENVIRONMENT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_STD.PROGRAM_CODE");
        dto.setSelectAs("WC_PROGRAM_CODE");
        dto.setDisplayKey("SLD_WC_PROGRAM_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.PATIENT");
        dto.setSelectAs("WC_PATIENT");
        dto.setDisplayKey("WC_PATIENT_ID");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.DATE_OF_IMPLANT");
        dto.setSelectAs("WC_DATE_OF_IMPLANT");
        dto.setDisplayKey("WC_DATE_OF_IMPLANT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.DATE_OF_EXPLANT");
        dto.setSelectAs("WC_DATE_OF_EXPLANT");
        dto.setDisplayKey("WC_DATE_OF_EXPLANT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.PATIENT_REL_CODE1");
        dto.setSelectAs("WC_PATIENT_REL_CODE1");
        dto.setDisplayKey("WC_PATIENT_REL_CODE1");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.PATIENT_REL_CODE2");
        dto.setSelectAs("WC_PATIENT_REL_CODE2");
        dto.setDisplayKey("WC_PATIENT_REL_CODE2");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.PATIENT_REL_CODE3");
        dto.setSelectAs("WC_PATIENT_REL_CODE3");
        dto.setDisplayKey("WC_PATIENT_REL_CODE3");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.DEVICE_REL_CODE1");
        dto.setSelectAs("WC_DEVICE_REL_CODE1");
        dto.setDisplayKey("WC_DEVICE_REL_CODE1");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.DEVICE_REL_CODE2");
        dto.setSelectAs("WC_DEVICE_REL_CODE2");
        dto.setDisplayKey("WC_DEVICE_REL_CODE2");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.DEVICE_REL_CODE3");
        dto.setSelectAs("WC_DEVICE_REL_CODE3");
        dto.setDisplayKey("WC_DEVICE_REL_CODE3");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.AGE");
        dto.setSelectAs("WC_AGE");
        dto.setDisplayKey("WC_AGE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.AGE_UNITS");
        dto.setSelectAs("WC_AGE_UNITS");
        dto.setDisplayKey("WC_AGE_UNIT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.GENDER");
        dto.setSelectAs("WC_GENDER");
        dto.setDisplayKey("WC_GENDER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.WEIGHT");
        dto.setSelectAs("WC_WEIGHT");
        dto.setDisplayKey("WC_WEIGHT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.WEIGHT_UNITS");
        dto.setSelectAs("WC_WEIGHT_UNITS");
        dto.setDisplayKey("WC_WEIGHT_UNIT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.COMPLAINT_IDENTIFICATION");
        dto.setSelectAs("WC_COMPLAINT_IDENTIFICATION");
        dto.setDisplayKey("WC_COMPLAINT_ID");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.OC_DEATH");
        dto.setSelectAs("WC_OC_DEATH");
        dto.setDisplayKey("WC_OC_DEATH");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.OC_LIFE_THREAT");
        dto.setSelectAs("WC_OC_LIFE_THREAT");
        dto.setDisplayKey("WC_OC_LIFE_THREAT");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.OC_HOSPITAL");
        dto.setSelectAs("WC_OC_HOSPITAL");
        dto.setDisplayKey("WC_OC_HOSPITAL");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.OC_DISABILITY");
        dto.setSelectAs("WC_OC_DISABILITY");
        dto.setDisplayKey("WC_OC_DISABILITY");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.OC_CONGENITAL");
        dto.setSelectAs("WC_OC_CONGENITAL");
        dto.setDisplayKey("WC_OC_CONGENITAL");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.OC_REQ_INTERVENE");
        dto.setSelectAs("WC_OC_REQ_INTERVENE");
        dto.setDisplayKey("WC_OC_INTERVENE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_COMPLAINT_MED.OC_OTHER");
        dto.setSelectAs("WC_OC_OTHER");
        dto.setDisplayKey("WC_OC_OTHER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.CH_LETTER");
        dto.setSelectAs("WE_CH_LETTER");
        dto.setDisplayKey("SLD_WE_CH_LETTER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.DATE_ACTUAL_RETURN");
        dto.setSelectAs("WE_DATE_ACTUAL_RETURN");
        dto.setDisplayKey("SLD_WE_DATE_OF_ACTUAL_RETURN");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.NCSN");
        dto.setSelectAs("WE_NCSN");
        dto.setDisplayKey("SLD_WE_NCSN");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION_STD.COST_WORK_TYPE");
        dto.setSelectAs("WE_COST_WORK_TYPE");
        dto.setDisplayKey("SLD_WE_COST_WORK_TYPE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION_MED.CH_LOCATION");
        dto.setSelectAs("WE_CH_LOCATION");
        dto.setDisplayKey("WE_LOC_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION_MED.MFG_LOT_NUMBER");
        dto.setSelectAs("WE_MFG_LOT_NUM");
        dto.setDisplayKey("WE_MFG_LOT_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.COMPLAINT_VALID");
        dto.setSelectAs("WE_COMPLAINT_VALID");
        dto.setDisplayKey("SLD_WE_COMPLAINT_VERIFIED");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.COMPLAINT_CODE");
        dto.setSelectAs("WE_COMPLAINT_CODE");
        dto.setDisplayKey("SLD_WE_COMPLAINT_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.DEFECT_CODE");
        dto.setSelectAs("WE_DEFECT_CODE");
        dto.setDisplayKey("SLD_WE_DEFECT_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.RETURN_AUTH_NUMBER");
        dto.setSelectAs("WE_RETURN_AUTH_NUM");
        dto.setDisplayKey("SLD_WE_RMA_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_EVALUATION.RPL_SALES_ORDER_NUMBER");
        dto.setSelectAs("WE_RPL_SALES_ORDER_NUM");
        dto.setDisplayKey("SLD_WE_REPLACEMENT_SALES_ORDER_NUMBER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_CCA.CH_LETTER");
        dto.setSelectAs("CCA_CH_LETTER");
        dto.setDisplayKey("SLD_CCA_CH_LETTER");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_CCA.CAUSE_CODE");
        dto.setSelectAs("CCA_CAUSE_CODE");
        dto.setDisplayKey("SLD_CCA_CAUSE_CODE");
        selects.add(i, dto);
        
        i++;
        dto = new SelectDTO();
        dto.setDbField("CH_CCA.CORRECT_CODE");
        dto.setSelectAs("CCA_CORRECT_CODE");
        dto.setDisplayKey("SLD_CCA_CORRECTIVE_ACTION_CODE");
        selects.add(i, dto);
        
    }
       
    private void appToFracas(StringBuilder sql) {
        sql.append("((EXISTS (SELECT CH_CCA.CHSN FROM CH_CCA \n");
        sql.append("INNER JOIN G_CAUSE_CODES ON G_CAUSE_CODES.CAUSE_CODE = CH_CCA.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("INNER JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_CCA.CHSN AND CH_PRODUCT.CH_LETTER = CH_CCA.CH_LETTER AND CH_PRODUCT.BUSINESS_UNIT = CH_CCA.BUSINESS_UNIT \n");
        sql.append("WHERE CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_CAUSE_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CH_CCA.CHSN FROM CH_CCA \n");
        sql.append("INNER JOIN G_CA_CODE ON G_CA_CODE.CORRECT_CODE = CH_CCA.CORRECT_CODE AND G_CA_CODE.BUSINESS_UNIT IN (:buList) \n");
        sql.append("INNER JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_CCA.CHSN AND CH_PRODUCT.CH_LETTER = CH_CCA.CH_LETTER AND CH_PRODUCT.BUSINESS_UNIT = CH_CCA.BUSINESS_UNIT \n");
        sql.append("WHERE CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_CA_CODE.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CH_PRODUCT_STD.CHSN FROM CH_PRODUCT_STD \n");
        sql.append("INNER JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_PRODUCT_STD.CHSN AND CH_PRODUCT.CH_LETTER = CH_PRODUCT_STD.CH_LETTER AND CH_PRODUCT.BUSINESS_UNIT = CH_PRODUCT_STD.BUSINESS_UNIT \n");
        sql.append("INNER JOIN G_PROJECT ON (G_PROJECT.CONTRACT = CH_PRODUCT_STD.CONTRACT OR G_PROJECT.PROJECT = CH_PRODUCT_STD.PROJECT) AND G_PROJECT.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE CH_PRODUCT_STD.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_PROJECT.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CUSTOMER_NUMBER FROM G_CUSTOMER \n");
        sql.append("WHERE G_CUSTOMER.CUSTOMER_NUMBER = CH_IDENTIFICATION.CUSTOMER_NUMBER AND G_CUSTOMER.BUSINESS_UNIT IN (:buList) AND G_CUSTOMER.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("OR (EXISTS (SELECT CH_PRODUCT.CHSN FROM CH_PRODUCT \n");
        sql.append("INNER JOIN G_ITEM_MASTER ON CH_PRODUCT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_ITEM_MASTER.APPLIES_TO_FRACAS = 'T'))) ");
    }

    private void notAppToFracas(StringBuilder sql) {
        sql.append("((NOT EXISTS (SELECT CH_CCA.CHSN FROM CH_CCA \n");
        sql.append("INNER JOIN G_CAUSE_CODES ON G_CAUSE_CODES.CAUSE_CODE = CH_CCA.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT IN (:buList) \n");
        sql.append("INNER JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_CCA.CHSN AND CH_PRODUCT.CH_LETTER = CH_CCA.CH_LETTER AND CH_PRODUCT.BUSINESS_UNIT = CH_CCA.BUSINESS_UNIT \n");
        sql.append("WHERE CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_CAUSE_CODES.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT CH_CCA.CHSN FROM CH_CCA \n");
        sql.append("INNER JOIN G_CA_CODE ON G_CA_CODE.CORRECT_CODE = CH_CCA.CORRECT_CODE AND G_CA_CODE.BUSINESS_UNIT IN (:buList) \n");
        sql.append("INNER JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_CCA.CHSN AND CH_PRODUCT.CH_LETTER = CH_CCA.CH_LETTER AND CH_PRODUCT.BUSINESS_UNIT = CH_CCA.BUSINESS_UNIT \n");
        sql.append("WHERE CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_CA_CODE.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT CH_PRODUCT_STD.CHSN FROM CH_PRODUCT_STD \n");
        sql.append("INNER JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_PRODUCT_STD.CHSN AND CH_PRODUCT.CH_LETTER = CH_PRODUCT_STD.CH_LETTER AND CH_PRODUCT.BUSINESS_UNIT = CH_PRODUCT_STD.BUSINESS_UNIT \n");
        sql.append("INNER JOIN G_PROJECT ON (G_PROJECT.CONTRACT = CH_PRODUCT_STD.CONTRACT OR G_PROJECT.PROJECT = CH_PRODUCT_STD.PROJECT) AND G_PROJECT.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE  CH_PRODUCT_STD.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_PROJECT.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT CUSTOMER_NUMBER FROM G_CUSTOMER \n");
        sql.append("WHERE G_CUSTOMER.CUSTOMER_NUMBER = CH_IDENTIFICATION.CUSTOMER_NUMBER AND G_CUSTOMER.BUSINESS_UNIT IN (:buList) AND G_CUSTOMER.APPLIES_TO_FRACAS = 'T')) \n");
        sql.append("AND (NOT EXISTS (SELECT CH_PRODUCT.CHSN FROM CH_PRODUCT \n");
        sql.append("INNER JOIN G_ITEM_MASTER ON CH_PRODUCT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND G_ITEM_MASTER.APPLIES_TO_FRACAS = 'T'))) ");
    }
    
    private void custAddress(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("CH_IDENTIFICATION.CUSTOMER_ADDR1");
        columns.add("CH_IDENTIFICATION.CUSTOMER_ADDR2");
        columns.add("CH_IDENTIFICATION.CUSTOMER_ADDR3");
        columns.add("CH_IDENTIFICATION.CUSTOMER_ADDR4");
        String key = "QBCHcustAddress";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }
    
    private void reportByAddress(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("CH_IDENTIFICATION.REPORTED_BY_ADDR1");
        columns.add("CH_IDENTIFICATION.REPORTED_BY_ADDR2");
        columns.add("CH_IDENTIFICATION.REPORTED_BY_ADDR3");
        String key = "QBCHreportByAddress";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }
    
    private void chIdent(StringBuilder sql, QuerySpecificDTO curr) {
        boolean first = true;
        for(Object obj : curr.getValues()) {
            String val = (String)obj;
            if("SYSTEMIC".equals(val)) {
                if(!first) {
                    sql.append("AND ");
                }
                sql.append("CH_IDENTIFICATION.SYSTEMIC = 'T' \n");
                first = false;
            }
            if("PRODUCT".equals(val)) {
                if(!first) {
                    sql.append("AND ");
                }
                sql.append("CH_IDENTIFICATION.PRODUCT = 'T' \n");
                first = false;
            }
        }
    }
    
    private void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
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
            switch(crit) {
                case "SHAND_APP_TO_FRACAS":
                    if (!"E".equals(curr.getValues().get(0).toString())) {
                        if ("T".equals(curr.getValues().get(0).toString())) {
                            appToFracas(sql);
                        } else {
                            notAppToFracas(sql);
                        }
                        criteria.set(critIdx, sql.toString());
                    } else {
                        sql.append("(1 = 1)");
                        criteria.set(critIdx, sql.toString());
                    }
                    break;
                case "SHAND_CH_IDENT":
                    sql.append("(");
                    chIdent(sql, curr);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_CUSTOMER_ADDRESS":
                    sql.append("(");
                    custAddress(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_REPORTBY_ADDRESS":
                    sql.append("(");
                    reportByAddress(sql, curr, qOptions.getLists());
                    sql.append(")");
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
    }

    public ChListResponseDTO queryListCh(QueryRequestDTO request) throws Throwable {
        ChListResponseDTO response = new ChListResponseDTO();
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> chTypesToView = allowDenyMap.get("CHTypesView");
        List<String> chTypesToEdit = allowDenyMap.get("CHTypesEdit");
        if(chTypesToView.isEmpty()) {
            response.setMessage("NO_CH_TYPE_VIEWABLE");
            return response;
        }
        
        // handle showLine
        if("DET".equals(request.getRadioChoice())) {
            addDetailJoins(qOptions.getJoins());
            addDetail(qOptions);
        } else {
            // TODO: For "Summary" type queries, JOIN strings related to the PROJECT_DESCRIPTION field can be added to the Q_JOIN table
            //  so that they are used only when needed. Currently, they are always included in the query.
            addProjectJoin(qOptions.getJoins());
        }
        
        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }

        Pair<Long, List<ChListDTO>> resultPair = complaintHandlingDAO.queryChList(buList, userInfo.getRestrictCustomer(),
                chTypesToView, qOptions, request, userInfo.getBusinessUnit(), request.getRadioChoice(), userInfo.getLoginId());

        List<ChListDTO> chRecords = resultPair.getRight();
        HashMap<String, String> chTypesAvailableToViewOnly = new HashMap<>();

        //NcTypes which are available to view and/or edit
        for(String key: chTypesToView){
            chTypesAvailableToViewOnly.put(key, key);    //Key and value both are same
        }

        //Keep NcTypes which are available to view only(not available for edit)
        for(String key: chTypesToEdit){
            chTypesAvailableToViewOnly.remove(key);    //Key and value both are same
        }

        //Mark flag in read only CAs.
        for(ChListDTO chRecord : chRecords){
            if (chTypesAvailableToViewOnly.containsKey(chRecord.getChType())) {
                chRecord.setIsChViewOnly(Boolean.TRUE); 
            } else if(userInfo.getBusinessUnit().equals(chRecord.getBusinessUnit())) {
                chRecord.setIsChViewOnly(Boolean.FALSE);
            }else{
                chRecord.setIsChViewOnly(Boolean.TRUE);
            }
        }

        response.setChList(chRecords);
        response.setTotalCount(resultPair.getLeft());
        
        ChPwadmin chPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), ChPwadmin.class);
        response.setChPwadmin(chPwAdmin);
        
        return response;
    }
    
    public ChSerialMasterListResponseDTO getChSerialMasterFromChSerialProduct(ChSerialProductDTO req){
        ChSerialMasterListResponseDTO response = new ChSerialMasterListResponseDTO();
        List<ChSerialMaster> chSerialMasterList  = complaintHandlingDAO.getChSerialMasterFromChSerialProduct(req.getChsn(), req.getChLetter(), req.getBusinessUnit(), true);
        List<ChSerialMaster> chSerialMasterListForUnassigned = complaintHandlingDAO.getChSerialMasterFromChSerialProduct(req.getChsn(), req.getChLetter(), req.getBusinessUnit(), false);
        response.setChSerialMasterList(chSerialMasterList);
        response.setChSerialMasterForUnassigned(chSerialMasterListForUnassigned);
        return response;
    }
    
    public ChSerialEvaluationListResponseDTO getChSerialMasterFromChSerialEvaluation(ChSerialProductDTO req){
        ChSerialEvaluationListResponseDTO response = new ChSerialEvaluationListResponseDTO();
        List<ChSerialEvaluation> chSerialEvaluationList  = complaintHandlingDAO.getChSerialEvaluation(req.getChsn(), req.getChLetter(), req.getBusinessUnit());
        for (ChSerialEvaluation chEvaluationSerial : chSerialEvaluationList) {
            if(chEvaluationSerial.getNcsn() != null && chEvaluationSerial.getNcsn() != 0) {
                Nonconform ncRecord = nonconformanceDAO.getNonconformance(chEvaluationSerial.getNcsn(), chEvaluationSerial.getBusinessUnit());
                chEvaluationSerial.setNcStatus(ncRecord.getNcStatus());
            }
        }
        response.setChSerialEvaluationList(chSerialEvaluationList);
        return response;
    }
    
    public ChSerialProductListResponseDTO getChSerialProduct(ChSerialProductDTO req) {
        ChSerialProductListResponseDTO chSerialProductListResponse = new ChSerialProductListResponseDTO();
        List<ChSerialProductDTO> serialCreates = getChSerialProduct(req.getChsn(), req.getBusinessUnit());
        List<ChSerialMaster> chSerialMasterList = complaintHandlingDAO.getChSerialMaster(req.getChsn(), req.getBusinessUnit());
        
        chSerialProductListResponse.setChSerialMasterList(chSerialMasterList);
        chSerialProductListResponse.setChSerialProductList(serialCreates);
        return chSerialProductListResponse;
    }
    
    private List<ChSerialProductDTO> getChSerialProduct(long chsn, String businessUnit) {
        List<ChSerialProduct> chSerialCreates = complaintHandlingDAO.getChSerialProduct(chsn, businessUnit);
        List<ChSerialProductDTO> traceableElements = new ArrayList();
        for (ChSerialProduct master : chSerialCreates) {
            ChSerialProductDTO element = new ChSerialProductDTO();
            BeanUtils.copyProperties(master, element, PropertyHelper.getNullPropertyNames(master));

            traceableElements.add(element);
        }
        
        return traceableElements;
    }

    private void deleteSerialEvaluation(ChSerialProductDTO chSerialProductDTO) {
        ChSerialEvaluation record = complaintHandlingDAO.getChSerialEvaluation(chSerialProductDTO.getChsn(), chSerialProductDTO.getChLetter(), chSerialProductDTO.getSn(), chSerialProductDTO.getBusinessUnit());
        if(record != null) {
            complaintHandlingDAO.deleteChSerialEvalution(record);
        }
    }
    
    public BaseDTO deleteChSerialProductPerLetterPerTracebility(ChSerialProductListDTO req){
        BaseDTO response = new BaseDTO();
        for(ChSerialProductDTO tempObj : req.getChSerialProductList()){
            ChSerialProduct record = complaintHandlingDAO.getChSerialProduct(tempObj.getChsn(), tempObj.getChLetter(), tempObj.getSn(), tempObj.getBusinessUnit());
            complaintHandlingDAO.deleteChSerialProduct(record);
            deleteSerialEvaluation(tempObj);
        }
        return response;
    }

    private void saveChSerialEvaluation(ChSerialProduct chSerialProduct) throws IllegalAccessException, InvocationTargetException{
        ChSerialEvaluation chSerialEvaluation = new ChSerialEvaluation();
        BeanUtils.copyProperties(chSerialProduct, chSerialEvaluation);
        complaintHandlingDAO.updateChSerialEvaluation(chSerialEvaluation);
    }
    
    public BaseDTO saveChSerialProductPerLetterPerTracebility(ChSerialProductListDTO req) throws IllegalAccessException, InvocationTargetException{
        boolean evaluationRecordExist = false;
        if(req.getChSerialProductList().size() > 0) {
            List<ChSerialEvaluation> chSerialEvaluationList = complaintHandlingDAO.getChSerialEvaluation(req.getChSerialProductList().get(0).getChsn(), null, req.getChSerialProductList().get(0).getBusinessUnit());
            evaluationRecordExist = !(chSerialEvaluationList == null || chSerialEvaluationList.size() == 0);
        }
        for(ChSerialProductDTO tempObj: req.getChSerialProductList()){
            ChSerialProduct record = complaintHandlingDAO.getChSerialProduct(tempObj.getChsn(), tempObj.getChLetter(), tempObj.getSn(), tempObj.getBusinessUnit());
            boolean isNew = false;
            if (isNull(record)) {
                record = new ChSerialProduct();
                isNew = true;
            }
            record.setBusinessUnit(tempObj.getBusinessUnit());
            record.setChLetter(tempObj.getChLetter());
            record.setChsn(tempObj.getChsn());
            record.setSn(tempObj.getSn());
            record.setSn(tempObj.getSn());
            record.setSn(tempObj.getSn());
            record.setStoredUid(tempObj.getStoredUid());
            record.setConcatenatedUid(tempObj.getConcatenatedUid());
            record.setRawUid(tempObj.getRawUid());
            if(isNew){
                complaintHandlingDAO.saveChSerialProduct(record);
            }else{
                complaintHandlingDAO.updateChSerialProduct(record);
            }
            if(evaluationRecordExist) {
                saveChSerialEvaluation(record);
            }
        }
        BaseDTO response = new BaseDTO();
        return response;
    }
    
    public BaseDTO saveChSerialEvaluation(ChSerialEvaluationListResponseDTO req) throws IllegalAccessException, InvocationTargetException{
        for(ChSerialEvaluation tempObj: req.getChSerialEvaluationList()){
            ChSerialEvaluation record = complaintHandlingDAO.getChSerialEvaluation(tempObj.getChsn(), tempObj.getChLetter(), tempObj.getSn(), tempObj.getBusinessUnit());
            if (!isNull(record)) {
                record.setNcsn(tempObj.getNcsn());
                complaintHandlingDAO.updateChSerialEvaluation(record);
            }
        }
        BaseDTO response = new BaseDTO();
        return response;
    }
    
    public ComplaintCodeListResponseDTO getComplaintCodeBasedOnChType(ComplaintCodeForChTypeRequestDTO req){
        ComplaintCodeListResponseDTO response = new ComplaintCodeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GComplaintCode> complaintCodeList = complaintCodeDao.getComplaintCodeBasedOnChType(businessUnitList, req.getChType());
        response.setComplaintRecordList(complaintCodeList);
        return response;
    }
    
    public FindFormProductGroupResponseDTO getProductGroupBasedOnChType(ComplaintCodeForChTypeRequestDTO req){
        FindFormProductGroupResponseDTO response = new FindFormProductGroupResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<ChProductGroup> productGroupList = productGroupDao.getProductGroupBasedOnChType(businessUnitList, req.getChType());
        response.setProductGroup(productGroupList);
        return response;
    }
    
    public FindFormProductSubGroupResponseDTO getProductSubGroupBasedOnChType(ComplaintCodeForChTypeRequestDTO req){
        FindFormProductSubGroupResponseDTO response = new FindFormProductSubGroupResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<ChProductSubgroup> productSubGroupList = productGroupDao.getProductSubGroupBasedOnChType(businessUnitList, req.getChType());
        response.setProductSubGroup(productSubGroupList);
        return response;
    }
    
    public ChLetterListResp getChLetterList (ChLetterListRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ChLetterListResp response = new ChLetterListResp();        
        List<ChLetterListResponseDTO> letterList = complaintHandlingDAO.getChLetterList(request.getChsn(), request.getStatus(), request.getBusinessUnit(), businessUnitList);
        response.setChLetterList(letterList);
        return response;
    }
    
    public GetChLetterTypeListResponseDTO getChLetterTypeList(BaseRequestDTO request){
        GetChLetterTypeListResponseDTO response = new GetChLetterTypeListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setChLetterTypeList(complaintHandlingDAO.getChLetterTypeList(businessUnitList));
        return response;
    }
    
    public SaveOrUpdateChLetterTypeResponseDTO updateSaveChLetterType(SaveOrUpdateChLetterTypeRequestDTO request) {
       SaveOrUpdateChLetterTypeResponseDTO response = new SaveOrUpdateChLetterTypeResponseDTO();
       List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
       ChStandardLetter chLetterTpye = complaintHandlingDAO.getChLetterType(request.getChLetterType().getChLetterType(), businessUnitList);

       if(chLetterTpye != null && request.isIsNew()) {
           response.setMessage("DUPLICATE_CH_LETTER_TYPE");
       } else if(chLetterTpye == null && !request.isIsNew()) {
           response.setMessage("RECORD_NOT_FOUND");
       } else {
           if(request.isIsDeleting()) {
               complaintHandlingDAO.deleteObject(chLetterTpye);
           } else {
               chLetterTpye = request.getChLetterType();
               if(request.isIntroductionUpdated()) {
                   chLetterTpye.setIntroductionMtsn(memoService.saveMemo("CH", request.getBusinessUnit(), request.getIntroductionText(), request.getChLetterType().getIntroductionMtsn()));
               }
               if(request.isClosingUpdated()) {
                   chLetterTpye.setClosingMtsn(memoService.saveMemo("CH", request.getBusinessUnit(), request.getClosingText(), request.getChLetterType().getClosingMtsn()));
               }

               complaintHandlingDAO.saveOrUpdate(chLetterTpye);
               response.setChLetterType(complaintHandlingDAO.getChLetterType(chLetterTpye.getChLetterType(), businessUnitList));
           }
       }

       return response;
   }
    
    public ChProcessReportListResponseDTO getChProcessReportList(ChProcessReportListRequestDTO request) {
        ChProcessReportListResponseDTO response = new ChProcessReportListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setChProcessReportList(complaintHandlingDAO.getChProcessReportList(null, businessUnitList));
        return response;
    }
    
    public ChProcessReportUpdateSaveResponseDTO updateSaveChProcessReport(ChProcessReportUpdateSaveRequestDTO request) {
        ChProcessReportUpdateSaveResponseDTO response = new ChProcessReportUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        ChProcessReport chProcessReport = complaintHandlingDAO.getChProcessReport(request.getChProcessReport().getChRptType(), businessUnitList);
        
        if(chProcessReport != null && request.isIsNew()) {
            response.setMessage("DUPLICATE_CH_PROCESS_REPORT_TYPE");
        } else if(chProcessReport == null && !request.isIsNew()) {
            response.setMessage("RECORD_NOT_FOUND");
        } else {
            if(request.isIsDeleting()) {
                deleteChTypeReportTypeRelRecords(chProcessReport.getChRptType(), businessUnitList);
                complaintHandlingDAO.deleteObject(chProcessReport);
            } else {
                chProcessReport = new ChProcessReport();
                String[] excluded = {"introductionText", "introductionTextUpdated", "closingText", "closingTextUpdated", "pageHeaderText", "pageHeaderTextUpdated", "pageFooterText", "pageFooterTextUpdated"};
                BeanUtils.copyProperties(request.getChProcessReport(), chProcessReport, excluded);
                if(request.getChProcessReport().isIntroductionTextUpdated()) {
                    chProcessReport.setIntroductionMtsn(memoService.saveMemo("CH", chProcessReport.getBusinessUnit(), request.getChProcessReport().getIntroductionText(), chProcessReport.getIntroductionMtsn()));
                }
                if(request.getChProcessReport().isClosingTextUpdated()) {
                    chProcessReport.setClosingMtsn(memoService.saveMemo("CH", chProcessReport.getBusinessUnit(), request.getChProcessReport().getClosingText(), chProcessReport.getClosingMtsn()));
                }
                if(request.getChProcessReport().isPageFooterTextUpdated()) {
                    chProcessReport.setPageFooterMtsn(memoService.saveMemo("CH", chProcessReport.getBusinessUnit(), request.getChProcessReport().getPageFooterText(), chProcessReport.getPageFooterMtsn()));
                }
                if(request.getChProcessReport().isPageHeaderTextUpdated()) {
                    chProcessReport.setPageHeaderMtsn(memoService.saveMemo("CH", chProcessReport.getBusinessUnit(), request.getChProcessReport().getPageHeaderText(), chProcessReport.getPageHeaderMtsn()));
                }
                
                complaintHandlingDAO.saveOrUpdate(chProcessReport);
                chProcessReport = complaintHandlingDAO.getChProcessReport(chProcessReport.getChRptType(), businessUnitList);
                ChProcessReportFullDTO chProcessReportFullDTO = new ChProcessReportFullDTO();
                BeanUtils.copyProperties(chProcessReport, chProcessReportFullDTO);
                response.setChProcessReport(chProcessReportFullDTO);
            }
        }
        
        return response;
    }
    public ApprovalGroupResponseDTO getNextStatusAssignTo(ChProcessToNextStatusRequestDTO req) throws Exception{
        ApprovalGroupResponseDTO response = new ApprovalGroupResponseDTO();
        ChIdentification chRecordObj = complaintHandlingDAO.getChRecord(req.getChsn(), req.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        ChType chType = chTypeDAO.getChType(chRecordObj.getChType(), chRecordObj.getChTypeRev(), businessUnitList);
        ComplaintHandlingStatus originalStatus = ComplaintHandlingStatus.valueOf(chRecordObj.getChStatus().toUpperCase());
        ComplaintHandlingStatus finalStatus = getNextConfiguredStatus(chType, originalStatus);
//        ChProcessToNextStatusResponseDTO approvalGroupCheck = new ChProcessToNextStatusResponseDTO();
//        AcIdsBum acIdsBumObj = businessUnitDao.getAcIdsBum(req.getLoginId(), req.getBusinessUnit());

//        if(finalStatus == ComplaintHandlingStatus.WA){
//            approvalGroupCheck = checkForApprovalGrp(chRecordObj, acIdsBumObj, approvalGroupCheck, chType, req);
//            if(chType.getBypassStatusWa().equals("T") && (isNull(approvalGroupCheck.getApprovalGroups())|| approvalGroupCheck.getApprovalGroups().isEmpty())){
//                finalStatus = getNextConfiguredStatus(null, chType, finalStatus, ncPwadmin);
//            }
//        }
        ChProcessToNextStatusResponseDTO approvalGroupCheck = new ChProcessToNextStatusResponseDTO();
        if(finalStatus == ComplaintHandlingStatus.WA){
            approvalGroupCheck = checkForApprovalGrp(chRecordObj, approvalGroupCheck, req);
        }

        String approvalGroup = "";
        switch (finalStatus) {
            case WE:
                approvalGroup = getConditionalAssignTo(chRecordObj, chType.getAutoAssignAuthorWe(), chType.getDfltApprGrpWe());
                break;
            case WCA:
                approvalGroup = getConditionalAssignTo(chRecordObj, chType.getAutoAssignAuthorWca(), chType.getDfltApprGrpWca());
                break;
            case WA:
                approvalGroup = getConditionalAssignTo(chRecordObj, chType.getAutoAssignAuthorWa(), null);
                if (isNullorEmpty(approvalGroup)) {
                    approvalGroup = "";
                    if(approvalGroupCheck != null
                            && approvalGroupCheck.getApprovalGroups() != null
                            && approvalGroupCheck.getApprovalGroups().size() > 0) {
                        approvalGroup = approvalGroupCheck.getApprovalGroups().get(0).getGroupId();
                    }
                }
                break;
            case WCL:
                approvalGroup = getConditionalAssignTo(chRecordObj, chType.getAutoAssignAuthorWcl(), chType.getDfltApprGrpWcl());
                break;
            default:
                approvalGroup = "";
        }

        response.setApprovalGroup(approvalGroup);

        return response;
    }
    
    public String getConditionalAssignTo(ChIdentification chRecord, String assignAuthor, String assignee) {
        String response = "";

        if("T".equals(assignAuthor) && !isNullorEmpty(chRecord.getChAuthor())) {
            response = chRecord.getChAuthor();
        } else if (!isNullorEmpty(assignee)){
            response = assignee;
        }

        return response;
    }
    
    private ComplaintHandlingStatus getNextConfiguredStatus(ChType chType, ComplaintHandlingStatus currentStatus) {
        //TODO get status order from NC_STATUS table. Using standard order for now. Also hard coded, have to check NC_TYPE for allowed next status.
        ComplaintHandlingStatus result = currentStatus;
        boolean isStatusFound = false;        
        while (!isStatusFound) {
            if (result == ComplaintHandlingStatus.NEW) {
                //Skip the status WC since it's not required
                result = result.getNext();   
            }
            result = result.getNext();
            isStatusFound = statusIsConfigured(chType, result);
        }

        return result;
    }

    private Boolean statusIsConfigured(ChType chType, ComplaintHandlingStatus aStatus) {
        Boolean isStatusFound;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");

        switch (aStatus) {
            case WE:
                String[] menuAccessMapValues = {"CHtsEvaluation503"};
                isStatusFound = "T".equals(chType.getActivateWe()) && StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap);
                break;
            case WCA:
                isStatusFound = "T".equals(chType.getActivateWca());
                break;
            case WA:
                isStatusFound = "T".equals(chType.getActivateWa());
                break;
            case WCL:
                isStatusFound = "T".equals(chType.getActivateWcl());
                break;
            case CLS:
                isStatusFound = true;
                break;
            default:
                isStatusFound = false;
                break;
        }
        return isStatusFound;
    }
    
    private ChProcessToNextStatusResponseDTO checkForApprovalGrp(ChIdentification chRecord, ChProcessToNextStatusResponseDTO response, ChProcessToNextStatusRequestDTO req) throws Exception {    //NOPMD
        ChProcessToNextStatusResponseDTO chProcessToNextStatusResponseDTO = new ChProcessToNextStatusResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(chRecord.getBusinessUnit());
        List<ChApprovals> approvalGroups = complaintHandlingDAO.getChApprovalGroups(businessUnitList, chRecord.getChType());
        if((isNull(approvalGroups)|| approvalGroups.isEmpty()) && !req.isIsCreateApprovalGroup()){
             chProcessToNextStatusResponseDTO.setIsCreateApprovalGroup(true);
        }else{
            chProcessToNextStatusResponseDTO.setApprovalGroups(approvalGroups);
        }
       return chProcessToNextStatusResponseDTO;
    }
    
    public ChProcessToNextStatusResponseDTO processToNextState(ChProcessToNextStatusRequestDTO req) throws Exception {
        logger.info("[CH Process] Starting processToNextState for CHSN: {}, BusinessUnit: {}", req.getChsn(), req.getBusinessUnit());

        ChProcessToNextStatusResponseDTO response = new ChProcessToNextStatusResponseDTO();
//        NonconformanceDTO responseDTO = new NonconformanceDTO();
//        BeanUtils.copyProperties(aRequest, responseDTO);
        ChIdentification chRecordObj = complaintHandlingDAO.getChRecord(req.getChsn(), req.getBusinessUnit());
        logger.info("[CH Process] Fetched CH record - Current Status: {}, CH Type: {}", chRecordObj.getChStatus(), chRecordObj.getChType());

        if(!isNullorEmpty(req.getChWhoResp())){
          chRecordObj.setChWhoResp(req.getChWhoResp());
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        ChType chTypeObj = chTypeDAO.getChType(chRecordObj.getChType(), chRecordObj.getChTypeRev(), businessUnitList);
        ComplaintHandlingStatus originalStatus = ComplaintHandlingStatus.valueOf(chRecordObj.getChStatus().toUpperCase());
        ComplaintHandlingStatus finalStatus = getNextConfiguredStatus(chTypeObj, originalStatus);
        logger.info("[CH Process] Current status: {}, Next configured status: {}", originalStatus, finalStatus);

        List<ChProduct> chLineList = complaintHandlingDAO.getChProducts(chRecordObj.getChsn(), chRecordObj.getBusinessUnit());
        int chLetterCnt = chLineList.stream()
                .filter(chLine -> chLine.getChLetter().length() == 1).toList().size();
        if (checkPopupDataNeeded(chTypeObj, originalStatus, chRecordObj.getChsn(), req.getBusinessUnit(), chLetterCnt)) {
            response.setMessage("THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES");
            return response;
        }
        List<ChProductComplaintDTO> chProductComplaintList = this.getChProductComplaintList(chRecordObj.getChsn(),
                chRecordObj.getBusinessUnit(), false);
        if (chProductComplaintList.isEmpty()) {
            response.setMessage("PRODUCT_COMPLAINT_LETTER_NOT_FOUND");
            return response;
        }
        if (ComplaintHandlingStatus.NEW.equals(originalStatus)) {
            String resp = validateChProductComplaintData(chProductComplaintList, chTypeObj, req.isUserAcceptedAllWarnings());
            if (!resp.isEmpty()) {
                response.setMessage(resp);
                return response;
            }
        }
//        NonconformanceStatus tempStatus = originalStatus;
        boolean doSave= true;
        logger.info("[CH Process] Processing status transition from {} to {}", originalStatus, finalStatus);
        switch (finalStatus) {
            case WE:
                logger.info("[CH Process] Processing to WE status");
                chRecordObj = processChToWE(chRecordObj, chTypeObj, req, chProductComplaintList);
                break;
            case WCA:
                logger.info("[CH Process] Processing to WCA status");
                chRecordObj = processChToWCA(chRecordObj, response, chTypeObj, req, chProductComplaintList);
                break;
            case WA:
                logger.info("[CH Process] Processing to WA status");
                response = checkForApprovalGrp(chRecordObj, response, req);
                if(response.getApprovalGroups() != null || req.isIsCreateApprovalGroup()){
                    chRecordObj = processChToWA(chRecordObj, response, chTypeObj, response.getApprovalGroups(), req);
                }else{
                    logger.warn("[CH Process] No approval groups found, skipping save");
                    doSave = false;
                }
                break;
            case WCL:
                logger.info("[CH Process] Processing to WCL status");
                chRecordObj = processChToWCL(chRecordObj, response, chTypeObj, req, chProductComplaintList);
                break;
            case CLS:
                logger.info("[CH Process] Processing to CLS status");
                chRecordObj = processChToCLS(chRecordObj, response, chTypeObj, req, chProductComplaintList);
                break;
            default:
                logger.error("[CH Process] Unknown target status: {}", finalStatus);
                doSave = false;
                response.setMessage("Could not process to next status!");
                return response;
        }

//        if (ComplaintHandlingStatus.NEW.equals(originalStatus) && chTypeObj.getEnableNcHold().equals("T")) { // rjw 4/30/18: WR-II-35481-0169.07
//            chRecordObj.setHoldOperationCode(chRecordObj.getOperationCode());
//            chRecordObj.setHoldStepOrder(chRecordObj.getStepOrder());
//            chRecordObj.setHoldStepOrderSub(chRecordObj.getStepOrderSub());
//        }

        if(isNullorEmpty(response.getMessage()) && doSave){
            logger.info("[CH Process] Saving status change from {} to {} for CHSN: {}", originalStatus, finalStatus, chRecordObj.getChsn());

            ChIdentification chResp;
            try {
                chResp = updateCh(chRecordObj , null, true, "PROCESS");

                if (chResp == null) {
                    logger.error("[CH Process] updateCh returned null for CHSN: {}", req.getChsn());
                    response.setMessage("UPDATE_FAILED_NULL_RESPONSE");
                    return response;
                }

                logger.info("[CH Process] Status change saved successfully for CHSN: {}", chResp.getChsn());

                // Verify the update was persisted by re-fetching from database
                ChIdentification verifyRecord = complaintHandlingDAO.getChRecord(chResp.getChsn(), chResp.getBusinessUnit());
                if (!finalStatus.name().equals(verifyRecord.getChStatus())) {
                    logger.error("[CH Process] Status verification failed. Expected: {}, Database has: {}",
                        finalStatus.name(), verifyRecord.getChStatus());
                    response.setMessage("STATUS_UPDATE_NOT_PERSISTED");
                    return response;
                }

                logger.info("[CH Process] Status update verified in database: {}", verifyRecord.getChStatus());

            } catch (Exception e) {
                logger.error("[CH Process] Exception during updateCh for CHSN: {}", req.getChsn(), e);
                response.setMessage("DATABASE_ERROR_DURING_PROCESS: " + e.getMessage());
                return response;
            }

//            if (ComplaintHandlingStatus.NEW.equals(originalStatus)) { // rjw 4/30/18: WR-II-35481-0169.07
//                doMrbUploadHold(nonconformRes);   //JPC 12/27/15
//            }
//
//            if (ComplaintHandlingStatus.WD.equals(originalStatus)) { // rjw 4/30/18: WR-II-35481-0169.16
//                doMrbUploadRepair(nonconformRes);
//            }
//
//            if (ComplaintHandlingStatus.CLS.equals(finalStatus)) { // rjw 4/30/18: WR-II-35481-0169.16
//                doMrbUploadClose(nonconformRes);
//                //Close ip if ModLink is ip
//                if(("IP").equals(nonconformRes.getModLinkFrom())){
//                    String canCompleteIP = doIpModLinkClose(nonconformRes);
//                    response.setMessage(canCompleteIP);
//                }
//            }

            response.setChRecord(chResp);
        }
        return response;
    }
    
    public ChIdentification updateCh(ChIdentification updates, String agingMemo, boolean updateEscalation, String subscriptionNotificationType) throws Exception {
        logger.info("[CH Process] updateCh called for CHSN: {}, New Status: {}", updates.getChsn(), updates.getChStatus());

        ChIdentification fetched = complaintHandlingDAO.getChRecord(updates.getChsn(), updates.getBusinessUnit());
        updates.setRevision(fetched.getRevision());
        long revision = fetched.getRevision() + 1;
        logger.info("[CH Process] Current revision: {}, New revision: {}", fetched.getRevision(), revision);
        updates.setChIdentificationPk(fetched.getChIdentificationPk());

        String previousResp = fetched.getChWhoResp();
        String previousStatus = fetched.getChStatus();
        String[] ignorePropertiesArr = PropertyHelper.getNullPropertyNames(updates);
        //mob 4/5/16 #32246: Exclude ncDateCreat during updateRelation; it doesn't need to be updated and causes data loss.

        if (fetched.getRevision() > 0) {
            ignorePropertiesArr = (String[])ArrayUtils.addAll(PropertyHelper.getNullPropertyNames(updates), new String[]{"chDateCreat", "chDateAware", "processDateNew","processDateWc","processDateWe","processDateWa", "processDateWca", "processDateWcl"});
        }


        BeanUtils.copyProperties(updates, fetched, ignorePropertiesArr);

        fetched.setProcessDateNew(updates.getProcessDateNew());
        fetched.setProcessDateWc(updates.getProcessDateWc());
        fetched.setProcessDateWe(updates.getProcessDateWe());
        fetched.setProcessDateWa(updates.getProcessDateWa());
        fetched.setProcessDateWca(updates.getProcessDateWca());
        fetched.setProcessDateWcl(updates.getProcessDateWcl());

        fetched.setRevision(revision);
        fetched.setDateModified(dateUtils.getCurrentUTCDate());
        fetched.setWhoModified(userInfo.getLoginId());
        fetched.setChDeptResp(updates.getChDeptResp());
        if (updateEscalation) {
            if (isNull(updates.getNextEscDate())) {
                fetched.setNextEscDate(null);
            }
            if (isNullorEmpty(updates.getLastEscLoginid())) {
                fetched.setLastEscLoginid("");
            }
        }

        logger.info("[CH Process] Updating CH record in database - CHSN: {}, Status: {}", fetched.getChsn(), fetched.getChStatus());
        complaintHandlingDAO.updateChRecord(fetched);
        logger.info("[CH Process] CH record updated in database successfully");

        if (!previousStatus.equals(fetched.getChStatus()) || !previousResp.equals(fetched.getChWhoResp())) {
            logger.info("[CH Process] Status or responsibility changed. Previous Status: {}, New Status: {}, Previous Resp: {}, New Resp: {}",
                previousStatus, fetched.getChStatus(), previousResp, fetched.getChWhoResp());
            agingService.saveAgingInfo("CH", fetched.getChsn(), previousStatus, fetched.getChStatus(),
                                    fetched.getChWhoResp(), fetched.getChDeptResp(), fetched.getChRev(),
                                    agingMemo, userInfo.getLoginId(), fetched.getBusinessUnit());
        }

        /*if (!"CLS".equals(fetched.getChStatus()) /*&& !previousResp.equals(fetched.getChWhoResp())*) {
            this.createChEmail(fetched, previousStatus, subscriptionNotificationType);
        }*/
        return fetched;
    }
    
//    private void createChEmail(ChIdentification chRecord, String previousStatus, String subscriptionNotificationType) throws Exception{
//        String customEmailValue = "";
//
//        if (!isNullorEmpty(chRecord.getCustomerNumber())) {
//            customEmailValue = " Customer: " + chRecord.getCustomerNumber();
//        }
//
//        emailService.createEmailRecord(null, chRecord.getChnumber(), "CH", chRecord.getChWhoResp(), chRecord.getChStatus(),
//                                        userInfo.getLoginId(), chRecord.getBusinessUnit(), null, null, customEmailValue, chRecord.getChsn(),
//                                        0, chRecord.getChQtyCh(), null, null, null, false, false, "", "", "", chRecord.getChSummary(), previousStatus, subscriptionNotificationType);
//    }

    private ChIdentification processChToWE(ChIdentification chRecord, ChType chTypeObj, ChProcessToNextStatusRequestDTO req,
                                           List<ChProductComplaintDTO> chProductComplaintList) throws Exception {
        deleteOrphanedEvaluationRecords(chRecord.getChsn(), chRecord.getBusinessUnit());
        insertIntoChEvaluationFromChProductComplaint(chRecord, chProductComplaintList);
        chRecord.setChStatus("WE");
        chRecord.setLastEscLoginid(null);
        //Set next escalation date
        if(chRecord.getChDateCreat() != null && chTypeObj.getEscNotifyWe()!= null){
            chRecord.setNextEscDate(nextDateInRange.calculateNextDate(chRecord.getChDateCreat(), chTypeObj.getEscNotifyWe(), chRecord.getBusinessUnit()));
        }
        Date now = dateUtils.getCurrentUTCDate();
        chRecord.setProcessDateNew(now);
        if(chRecord.getProcessDateWc() == null) {
            chRecord.setProcessDateWc(now);
        }
        //chRecord.setNcWhoResp(acIdsBumObj.getSupervisor());
        sendReassignmentEmailForCH(chRecord, chTypeObj, req, true);
        return chRecord;
    }

    private ChIdentification processChToWCA(ChIdentification chRecord, ChProcessToNextStatusResponseDTO response, ChType chTypeObj,
                                            ChProcessToNextStatusRequestDTO req, List<ChProductComplaintDTO> chProductComplaintList) throws Exception {
        if(hasRequiredNc(chRecord, chTypeObj)){
            deleteOrphanedCcaRecords(chRecord.getChsn(), chRecord.getBusinessUnit());
            insertIntoChCcaFromChProductComplaint(chRecord, chProductComplaintList);
            chRecord.setChStatus("WCA");
            chRecord.setLastEscLoginid(null);
            //Set next escalation date
            if(chRecord.getChDateCreat() != null && chTypeObj.getEscNotifyWca()!= null){
                chRecord.setNextEscDate(nextDateInRange.calculateNextDate(chRecord.getChDateCreat(), chTypeObj.getEscNotifyWca(), chRecord.getBusinessUnit()));
            }
            Date now = dateUtils.getCurrentUTCDate();
            chRecord.setProcessDateWe(now);
            if(chRecord.getProcessDateWc() == null) {
                chRecord.setProcessDateWc(now);
            }
            if(chRecord.getProcessDateNew() == null) {
                chRecord.setProcessDateNew(now);
            }
            //chRecord.setNcWhoResp(acIdsBumObj.getSupervisor());
            sendReassignmentEmailForCH(chRecord, chTypeObj, req, true);
        }
        else{
            response.setMessage(PropertyUtil.getString("NC_NOT_CREATED_FOR_CH_LETTER"));
        }
        return chRecord;
    }

    private ChIdentification processChToWA(ChIdentification chRecord, ChProcessToNextStatusResponseDTO response, ChType chTypeObj, List<ChApprovals> approvalGroups, ChProcessToNextStatusRequestDTO req) throws Exception {
        if(hasRequiredNc(chRecord, chTypeObj)){
            chRecord.setChStatus("WA");
            if (!isNull(approvalGroups) && !approvalGroups.isEmpty()) {
                boolean found = false;
                long lastAsmntOrder = 1;
                if(!isNullorEmpty(req.getChWhoResp()) && !isNullorEmpty(req.getApprGroup())) {
                    reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, req.getChWhoResp(), "", true);
                    found = true;
                }
                if (!isNull(approvalGroups)) {
                    for (int i = 0; i < approvalGroups.size(); i++) {
                        //Reassign to fist approval group in list
                        if (!found) {
                            reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj,isNullorEmpty(req.getChWhoResp()) ? approvalGroups.get(i).getGroupId() : req.getChWhoResp(), "", true);
                            found = true;
                        }
                        ChAppr chAppr = new ChAppr();
                        chAppr.setChsn(chRecord.getChsn());
                        chAppr.setPresp(approvalGroups.get(i).getGroupId());
                        chAppr.setRevision(chRecord.getChRev());
                        chAppr.setBusinessUnit(chRecord.getBusinessUnit());
                        chAppr.setAsmntOrder(approvalGroups.get(i).getAsmntOrder());
                        if(!isNull(approvalGroups.get(i).getAsmntOrder()) && approvalGroups.get(i).getAsmntOrder() > lastAsmntOrder){
                            lastAsmntOrder = approvalGroups.get(i).getAsmntOrder();
                        }
                        complaintHandlingDAO.saveChAppr(chAppr);
                        if(isParallelEmailAllowed(chTypeObj)) {
                            String template = chTypeObj.getChTypeExt().getNotiTempltReassigned();
                            notificationTemplateService.writeEmailRecordForCh(chRecord, template, "", false,
                                    chAppr.getPresp(), businessUnitDAO.getAcIds(chAppr.getPresp()), "", true, true);
                        }
                    }
                }
            } else {
                if (isNull(approvalGroups) || approvalGroups.isEmpty()) {
                    ChAppr chAppr = new ChAppr();
                    chAppr.setChsn(req.getChsn());
                    if (req.isIsCreateApprovalGroup()) {
                        chAppr.setPresp(req.getGroupId());
                    } else {
                        chAppr.setPresp(chRecord.getChAuthor());
                    }
                    chAppr.setRevision(chRecord.getChRev());
                    chAppr.setBusinessUnit(chRecord.getBusinessUnit());
                    chAppr.setAsmntOrder(new Long(0));
                    complaintHandlingDAO.saveChAppr(chAppr);
                }
                String autoAssignTo = getConditionalAssignTo(chRecord, chTypeObj.getAutoAssignAuthorWa(), "");
                if (!isNullorEmpty(autoAssignTo)) {
                    //reasign to auto assign loginId
                    reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, autoAssignTo, "", true);
                } else {
                    //If no auto assign is enabled then reassign NC to first row of approval list
                    if (req.isIsCreateApprovalGroup()) {
                        reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, isNullorEmpty(req.getChWhoResp()) ? req.getGroupId() : req.getChWhoResp(), "", true);
                    } else {
                        reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, chRecord.getChAuthor(), "", true);
                    }
                }
            }
            Date now = dateUtils.getCurrentUTCDate();
            chRecord.setProcessDateWca(now);
            if(chRecord.getProcessDateWc() == null) {
                chRecord.setProcessDateWc(now);
            }
            if(chRecord.getProcessDateWe() == null) {
                chRecord.setProcessDateWe(now);
            }
            if(chRecord.getProcessDateNew() == null) {
                chRecord.setProcessDateNew(now);
            }
        } else {
            response.setMessage("NC_NOT_CREATED_FOR_CH_LETTER");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return chRecord;
    }

    public boolean isParallelEmailAllowed(ChType chTypeObj) {
        return "T".equals(chTypeObj.getActivateParallelEmails()) && chTypeObj.getChTypeExt() != null && "T".equals(chTypeObj.getChTypeExt().getUseEmailForCh());
    }

    public void reassignCh(Session session, ChIdentification chRecord, String businessUnit,
                           ChType chTypeObj, String assignedTo, String comments) throws Exception {
        reassignCh(session, chRecord, businessUnit, chTypeObj, assignedTo, comments, false);
    }

    public void reassignCh(Session session, ChIdentification chRecord, String businessUnit, ChType chTypeObj, String assignedTo, String comments, boolean isProcessing) throws Exception {
        /**
         * if isProcessing is true, notificationTemplateService.writeEmailRecordForCh(...) will send email to subscribers
         */
        reassignCh(session, chRecord, businessUnit, chTypeObj, assignedTo, comments, null, isProcessing);
    }

    public void reassignCh(Session session, ChIdentification chRecord, String businessUnit, ChType chTypeObj, String assignedTo, String comments, String ccLoginId, boolean isProcessing) throws Exception{
        if(isNullorEmpty(assignedTo)){
            //Do Nothing
        }else{
            chRecord.setChWhoResp(assignedTo);
        }
        if(!"CLS".equals(chRecord.getChStatus()) && "T".equals(chTypeObj.getResetEscIfReassign())){
            // no need to set escalation info for CLS status
            setCHEscalationInfo(session, chTypeObj, chRecord);
        }
        ChTypeExt chTypeExtObj = chTypeObj.getChTypeExt();
        if(chTypeExtObj != null && !isNullorEmpty(chTypeExtObj.getNotiTempltReassigned())) {
            notificationTemplateService.writeEmailRecordForCh(chRecord, chTypeExtObj.getNotiTempltReassigned(),
                    comments,false, false, ccLoginId, isProcessing);
        }

//        notificationTemplateService.writeEmailRecordForCh(chRecord, "", );
//        emailService.createEmailRecord(session, chRecord.getChnumber(), "CH", chRecord.getChWhoResp(), chRecord.getChStatus(),
//                                  userInfo.getLoginId(), businessUnit, null, null,
//                                  null, chRecord.getChsn(), 0, chRecord.getChQtyCh(),  null,
//                                  null, null,  false,
//                                  false,"", "", "", chRecord.getChSummary(), null, "REASSIGN");
    }
    
    public void setCHEscalationInfo(Session session, ChType chType, ChIdentification chRecord) throws SQLException {
        chRecord.setLastEscLoginid("");
        chRecord.setEscsn(null);

        Integer escDelay = null;

        ComplaintHandlingStatus currStatus = ComplaintHandlingStatus.valueOf(chRecord.getChStatus().toUpperCase());

        switch (currStatus) {
            case NEW:
                if (chType.getEscNotifyNew() != null && chType.getEscNotifyNew() > 0) {
                    escDelay = chType.getEscNotifyNew();
                }
                break;
            case WC:
                if (chType.getEscNotifyWc() != null && chType.getEscNotifyWc()> 0) {
                    escDelay = chType.getEscNotifyWc();
                }
                break;
            case WE:
                if (chType.getEscNotifyWe() != null && chType.getEscNotifyWe()> 0) {
                    escDelay = chType.getEscNotifyWe();
                }
                break;
            case WCA:
                if (chType.getEscNotifyWca() != null && chType.getEscNotifyWca()> 0) {
                    escDelay = chType.getEscNotifyWca();
                }
                break;
            case WA:
                if (chType.getEscNotifyWa() != null && chType.getEscNotifyWa()> 0) {
                    escDelay = chType.getEscNotifyWa();
                }
                break;
            case WCL:
                if (chType.getEscNotifyWcl() != null && chType.getEscNotifyWcl()> 0) {
                    escDelay = chType.getEscNotifyWcl();
                }
                break;
            default:
                escDelay = 0;
                break;
        }

        if (escDelay != null) {
            Date escDate = dateUtils.getCurrentUTCDate();
            chRecord.setNextEscDate(nextDateInRange.calculateNextDate(escDate, escDelay, chRecord.getBusinessUnit()));
        } else {
            chRecord.setNextEscDate(null);
        }
    }

    private ChIdentification processChToWCL(ChIdentification chRecord, ChProcessToNextStatusResponseDTO response, ChType chTypeObj,
                                            ChProcessToNextStatusRequestDTO req, List<ChProductComplaintDTO> chProductComplaintList) throws Exception {
        if(hasRequiredNc(chRecord, chTypeObj)){
//          if(chRecord.getNcStatus().equals("NEW") || chRecord.getNcStatus().equals("SPR") || chRecord.getNcStatus().equals("WPD") || chRecord.getNcStatus().equals("WCA")){
            deleteOrphanedClosureRecords(chRecord.getChsn(), chRecord.getBusinessUnit());
            insertIntoChClosureFromChProductComplaint(chRecord, chProductComplaintList);
//          }
        }else{
            response.setMessage("NC_NOT_CREATED_FOR_CH_LETTER");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            return chRecord;
        }

        chRecord.setChStatus("WCL");
        //Set next escalation date
        if(chRecord.getChDateCreat() != null && chTypeObj.getEscNotifyWcl()!= null){
            chRecord.setNextEscDate(nextDateInRange.calculateNextDate(chRecord.getChDateCreat(), chTypeObj.getEscNotifyWcl(), chRecord.getBusinessUnit()));
        }
        Date now = dateUtils.getCurrentUTCDate();
        chRecord.setProcessDateWa(now);
        if(chRecord.getProcessDateWca() == null) {
            chRecord.setProcessDateWca(now);
        }
        if(chRecord.getProcessDateWc() == null) {
            chRecord.setProcessDateWc(now);
        }
        if(chRecord.getProcessDateWe() == null) {
            chRecord.setProcessDateWe(now);
        }
        if(chRecord.getProcessDateNew() == null) {
            chRecord.setProcessDateNew(now);
        }
        //chRecord.setNcWhoResp(acIdsBumObj.getSupervisor());
        sendReassignmentEmailForCH(chRecord, chTypeObj, req, true);
        return chRecord;
    }

    private ChIdentification processChToCLS(ChIdentification chRecord, ChProcessToNextStatusResponseDTO response, ChType chTypeObj,
                                            ChProcessToNextStatusRequestDTO req, List<ChProductComplaintDTO> chProductComplaintList) throws Exception { //NOPMD
        // rjw 5/2/18: Changes here need to be reviewed for changes also in
        //  nonconformanceTaskService.performActionBasedOnSetup
        if(hasRequiredNc(chRecord, chTypeObj)){
            List<Long> openLinkedItems = new ArrayList<>();
            if(!hasOpenLinkedNc(chRecord, chTypeObj, openLinkedItems)){
                if(!hasOpenLinkedCa(chRecord, chTypeObj, openLinkedItems)) {
                    insertIntoChClosureFromChProductComplaint(chRecord, chProductComplaintList);
                    chRecord.setChStatus("CLS");
                    chRecord.setNextEscDate(null);
                    Date now = dateUtils.getCurrentUTCDate();
                    chRecord.setProcessDateWcl(now);
                    if(chRecord.getProcessDateWa() == null) {
                        chRecord.setProcessDateWa(now);
                    }
                    if(chRecord.getProcessDateWca() == null) {
                        chRecord.setProcessDateWca(now);
                    }
                    if(chRecord.getProcessDateWc() == null) {
                        chRecord.setProcessDateWc(now);
                    }
                    if(chRecord.getProcessDateWe() == null) {
                        chRecord.setProcessDateWe(now);
                    }
                    if(chRecord.getProcessDateNew() == null) {
                        chRecord.setProcessDateNew(now);
                    }
                    reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, req.getChWhoResp(), "", true);
                } else {
                    response.setMessage("LINKED_CA_MUST_BE_CLOSED_PRIOR_TO_CH_CLOSE");
                    response.setOpenLinkedItems(openLinkedItems);
                }
            }
            else{
                response.setMessage("LINKED_NC_MUST_BE_CLOSED_PRIOR_TO_CH_CLOSE");
                response.setOpenLinkedItems(openLinkedItems);
            }
        }
        else{
            response.setMessage("NC_NOT_CREATED_FOR_CH_LETTER");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return chRecord;
    }
    
    private boolean hasRequiredNc(ChIdentification chRecord, ChType chTypeObj) {
        boolean hasRequiredNc = true;
        if( "T".equals(chTypeObj.getReqNcIfValid())) {
            List<ChEvaluation> chEvaluations = complaintHandlingDAO.getChEvaluations(chRecord.getChsn(), chRecord.getBusinessUnit());
            if("T".equals(chRecord.getChSerials())) {
                Map<String, ChEvaluation> chEvaluationMap = chEvaluations.stream().collect(Collectors.toMap(ChEvaluation::getChLetter, item -> item));
                List<ChSerialEvaluation> chEvaluationSerial = complaintHandlingDAO.getChSerialEvaluation(chRecord.getChsn(), null, chRecord.getBusinessUnit());
                for(ChSerialEvaluation evaluationSerial : chEvaluationSerial) {
                    if("T".equals(chEvaluationMap.get(evaluationSerial.getChLetter()).getComplaintValid()) && evaluationSerial.getNcsn() == null) { //Valid complaint and no NC generated
                        hasRequiredNc = false;
                    }
                    if(!hasRequiredNc) {
                        break;
                    }
                }
            } else {
                for(ChEvaluation evaluationRecord : chEvaluations) {
                    if("T".equals(evaluationRecord.getComplaintValid()) && evaluationRecord.getNcsn() == null) { //Valid complaint and no NC generated
                        hasRequiredNc = false;
                    }
                    if(!hasRequiredNc) {
                        break;
                    }
                }
            }
            
        }
        return hasRequiredNc;
    }
    
    public boolean hasOpenLinkedNc(ChIdentification chRecord, ChType chTypeObj, List<Long> openLinkedNc) {
        if(chTypeObj.getPventClsWOpnNc().equals("T")){
            boolean isSerialized = "T".equals(chRecord.getChSerials());
            List<Long> allLinkedNc = new ArrayList<>();
            boolean hasOpenLinkedNc = false;
            if(!isSerialized) {
                List<ChEvaluation> chLines = complaintHandlingDAO.getChEvaluations(chRecord.getChsn(), chRecord.getBusinessUnit());
                for(ChEvaluation evaluationRecord : chLines) {
                    if(evaluationRecord.getNcsn() != null && evaluationRecord.getNcsn() != 0) {
                        allLinkedNc.add(evaluationRecord.getNcsn());
                    }
                }
            } else {
                List<ChSerialEvaluation> chEvaluationSerials =  complaintHandlingDAO.getChSerialEvaluation(chRecord.getChsn(), null, chRecord.getBusinessUnit());
                for(ChSerialEvaluation serialRecord : chEvaluationSerials) {
                    if(serialRecord.getNcsn() != null && serialRecord.getNcsn() != 0) {
                        allLinkedNc.add(serialRecord.getNcsn());
                    }
                }
            }
            for(Long ncsn : allLinkedNc) {
                if(!isNcClosed(ncsn, chRecord.getBusinessUnit())) {
                    openLinkedNc.add(ncsn);
                    hasOpenLinkedNc = true;
                }
            }
            return hasOpenLinkedNc;
        } else {
            return false;
        }
    }

    public boolean isNcClosed(Long ncsn, String businessUnit){
        boolean isClosed = true;
        if(ncsn != 0){
            isClosed = false;
            Nonconform ncRecord = nonconformanceDAO.getNonconformance(ncsn, businessUnit);
            if(ncRecord.getNcStatus().equals("CLS") || ncRecord.getNcStatus().equals("VD")){
                isClosed = true;
            }
            else{
                return isClosed;
            }
        }
        return isClosed;
    }
    
    public boolean hasOpenLinkedCa(ChIdentification chRecord, ChType chTypeObj, List<Long> openLinkedItems) {
        if(chTypeObj.getPventClsWOpnCa().equals("F")) {
            return false;
        } else {
            return !isCaClosed(chRecord, openLinkedItems);
        }
    }

    public boolean isCaClosed(ChIdentification chRecord, List<Long> openLinkedItems){
        boolean isClosed = true;
        List<ChProduct> chLineList = complaintHandlingDAO.getChProducts(chRecord.getChsn(), chRecord.getBusinessUnit());
        for(ChProduct chProdcut: chLineList){
            if(chProdcut.getCasn() != null && chProdcut.getCasn() != 0){
                Correct caRecord = correctiveActionDAO.getCaRecords(chRecord.getBusinessUnit(), chProdcut.getCasn());
                if(caRecord.getCaStatus().equals("CLS") || caRecord.getCaStatus().equals("VD")){
                    //Closed
                } else {
                    //Not closed
                    isClosed = false;
                    openLinkedItems.add(caRecord.getCasn());
                }
            }
        }
        return isClosed;
    }
    
    private void insertIntoChEvaluationFromChProductComplaint(ChIdentification chRecord, List<ChProductComplaintDTO> chProductComplaints) throws SQLException, IllegalAccessException, InvocationTargetException{
        for(ChProductComplaintDTO chProductComplaint: chProductComplaints){
            ChLetterRequestDTO req = new ChLetterRequestDTO();
            req.setChsn(chProductComplaint.getProduct().getChsn());
            req.setBusinessUnit(chProductComplaint.getProduct().getBusinessUnit());
            req.setChLetter(chProductComplaint.getProduct().getChLetter());
            if(checkModifyChEvaluationOnly(req).isModifiable()) {
                ChEvaluation chEvaluation = new ChEvaluation();
                ChEvaluationStd chEvaluationStd = new ChEvaluationStd();
                setFildsInChEvaluation(chEvaluation, chEvaluationStd, chProductComplaint);
                complaintHandlingDAO.saveChEvaluation(chEvaluation, chEvaluationStd, "");
            }
        }
        if(chRecord.getChSerials().equals("T")){    //If serialized
            List<ChSerialProduct> chSerialProductList = complaintHandlingDAO.getChSerialProduct(chRecord.getChsn(), chRecord.getBusinessUnit());
            List<ChSerialEvaluation> chSerialEvaluationList = complaintHandlingDAO.getChSerialEvaluation(chRecord.getChsn(), null, chRecord.getBusinessUnit());
            if(!chSerialProductList.isEmpty() && chSerialEvaluationList.isEmpty()) {
                for(ChSerialProduct chSerailProduct : chSerialProductList) {
                    ChSerialEvaluation chSerialEvaluation = new ChSerialEvaluation();
                    BeanUtils.copyProperties(chSerailProduct, chSerialEvaluation); 
                    complaintHandlingDAO.saveObject(chSerialEvaluation);
                }
            }
        }
    }

    private void deleteOrphanedEvaluationRecords(long chsn, String businessUnit) {
        // Open our own session for all operations
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();

            // Query CH_PRODUCT records using DAO
            List<ChProduct> chProducts = complaintHandlingDAO.getChProducts(session, chsn, businessUnit);
            Set<String> existingLetters = chProducts.stream()
                    .map(ChProduct::getChLetter)
                    .collect(Collectors.toSet());

            // Query CH_EVALUATION records using DAO
            List<ChEvaluation> chEvaluations = complaintHandlingDAO.getChEvaluations(session, chsn, businessUnit);

            // Delete CH_EVALUATION records that don't have a corresponding CH_PRODUCT
            for (ChEvaluation evaluation : chEvaluations) {
                if (!existingLetters.contains(evaluation.getChLetter())) {
                    logger.info("[CH Process] Deleting orphaned CH_EVALUATION for CHSN: {}, Letter: {}",
                        chsn, evaluation.getChLetter());

                    session.delete(evaluation);

                    // Also delete corresponding ChEvaluationStd record
                    ChEvaluationStd evaluationStd = complaintHandlingDAO.getChEvaluationStd(
                        session, chsn, evaluation.getChLetter(), businessUnit);
                    if (evaluationStd != null) {
                        session.delete(evaluationStd);
                    }

                    // Also delete corresponding ChSerialEvaluation records for this letter
                    List<ChSerialEvaluation> serialEvaluations = complaintHandlingDAO.getChSerialEvaluation(
                        session, chsn, evaluation.getChLetter(), businessUnit);

                    if (serialEvaluations != null && !serialEvaluations.isEmpty()) {
                        for (ChSerialEvaluation serialEval : serialEvaluations) {
                            logger.info("[CH Process] Deleting orphaned CH_SERIAL_EVALUATION for CHSN: {}, Letter: {}, SN: {}",
                                chsn, serialEval.getChLetter(), serialEval.getSn());
                            session.delete(serialEval);
                        }
                    }
                }
            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error("[CH Process] Error deleting orphaned evaluation records for CHSN: {}", chsn, e);
            throw new RuntimeException("Failed to delete orphaned evaluation records", e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }

    private void deleteOrphanedCcaRecords(long chsn, String businessUnit) {
        // Open our own session for all operations
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();

            // Query CH_PRODUCT records using DAO
            List<ChProduct> chProducts = complaintHandlingDAO.getChProducts(session, chsn, businessUnit);
            Set<String> existingLetters = chProducts.stream()
                    .map(ChProduct::getChLetter)
                    .collect(Collectors.toSet());

            // Query CH_CCA records using DAO
            List<ChCca> chCcas = complaintHandlingDAO.getChCauseCorrectiveActions(session, chsn, businessUnit);

            for (ChCca cca : chCcas) {
                if (!existingLetters.contains(cca.getChLetter())) {
                    logger.info("[CH Process] Deleting orphaned CH_CCA for CHSN: {}, Letter: {}",
                        chsn, cca.getChLetter());
                    session.delete(cca);
                }
            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error("[CH Process] Error deleting orphaned CCA records for CHSN: {}", chsn, e);
            throw new RuntimeException("Failed to delete orphaned CCA records", e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }

    private void deleteOrphanedClosureRecords(long chsn, String businessUnit) {
        // Open our own session for all operations
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();

            // Query CH_PRODUCT records using DAO
            List<ChProduct> chProducts = complaintHandlingDAO.getChProducts(session, chsn, businessUnit);
            Set<String> existingLetters = chProducts.stream()
                    .map(ChProduct::getChLetter)
                    .collect(Collectors.toSet());

            // Query CH_CLOSURE records using DAO
            List<ChClosure> chClosures = complaintHandlingDAO.getChClosures(session, chsn, businessUnit);

            for (ChClosure closure : chClosures) {
                if (!existingLetters.contains(closure.getChLetter())) {
                    logger.info("[CH Process] Deleting orphaned CH_CLOSURE for CHSN: {}, Letter: {}",
                        chsn, closure.getChLetter());
                    session.delete(closure);
                }
            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error("[CH Process] Error deleting orphaned closure records for CHSN: {}", chsn, e);
            throw new RuntimeException("Failed to delete orphaned closure records", e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }

    private void insertIntoChCcaFromChProductComplaint(ChIdentification chRecord, List<ChProductComplaintDTO> chProductComplaints) throws SQLException, IllegalAccessException, InvocationTargetException{
        List<ChEvaluation> chEvaluations = complaintHandlingDAO.getChEvaluations(chRecord.getChsn(), chRecord.getBusinessUnit());
        //Insert data in intermidiate tab
        if(chEvaluations.isEmpty()) {
            insertIntoChEvaluationFromChProductComplaint(chRecord, chProductComplaints);
        }
        //Insert into ChCca
        for(ChProductComplaintDTO chProductComplaint: chProductComplaints){
            ChLetterRequestDTO req = new ChLetterRequestDTO();
            req.setChsn(chProductComplaint.getProduct().getChsn());
            req.setBusinessUnit(chProductComplaint.getProduct().getBusinessUnit());
            req.setChLetter(chProductComplaint.getProduct().getChLetter());
            if(checkModifyChCcaOnly(req).isModifiable()) {
                ChCca chCca = new ChCca();
                setFildsInChCca(chCca, chProductComplaint);
                complaintHandlingDAO.saveChCca(chCca, "", "", "");
            }
        }
    }
    
    private void insertIntoChClosureFromChProductComplaint(ChIdentification chRecord, List<ChProductComplaintDTO> chProductComplaints) throws SQLException, IllegalAccessException, InvocationTargetException{
        List<ChCca> chCca = complaintHandlingDAO.getChCauseCorrectiveActions(chRecord.getChsn(), chRecord.getBusinessUnit());
        //Insert data in intermidiate tab
        if(chCca.isEmpty()) {
            insertIntoChCcaFromChProductComplaint(chRecord, chProductComplaints);
        }
        //Insert into ChClosure
        for(ChProductComplaintDTO chProductComplaint: chProductComplaints){
            ChLetterRequestDTO req = new ChLetterRequestDTO();
            req.setChsn(chProductComplaint.getProduct().getChsn());
            req.setBusinessUnit(chProductComplaint.getProduct().getBusinessUnit());
            req.setChLetter(chProductComplaint.getProduct().getChLetter());
            if(checkModifyChClosureOnly(req).isModifiable()) {
                ChClosure chClosure = new ChClosure();
                setFildsInChClosure(chClosure, chProductComplaint);
                complaintHandlingDAO.saveChClosure(chClosure, "");
            }
        }
    }
     
    private void setFildsInChEvaluation(ChEvaluation chEvaluation, ChEvaluationStd chEvaluationStd, ChProductComplaintDTO chProductComplaint) throws SQLException{
        //ChEvaluation
        chEvaluation.setChsn(chProductComplaint.getProduct().getChsn());
        chEvaluation.setChLetter(chProductComplaint.getProduct().getChLetter());
        chEvaluation.setBusinessUnit(chProductComplaint.getProduct().getBusinessUnit());
        chEvaluation.setComplaintValid("F");
        chEvaluation.setComplaintCode(chProductComplaint.getComplaint().getComplaintCode());
        chEvaluation.setDateActualReturn(chProductComplaint.getProduct().getDateActualReturn());
        chEvaluation.setEvaluationMtsn(Long.valueOf(0));
        chEvaluation.setWhoModified(userInfo.getLoginId());
        Date now = dateUtils.getCurrentUTCDate();
        chEvaluation.setDateModified(now);
        chEvaluation.setAttachmentGrp(0);
        chEvaluation.setPopupComplete("F");
        chEvaluation.setRevision(1);
        chEvaluation.setIsTextRevised("F");
        chEvaluation.setIsPopupRevised("F");
        chEvaluation.setIsAttachmentRevised("F");
        chEvaluation.setLineQty(chProductComplaint.getProduct().getLineQty());
        chEvaluation.setReturnAuthNumber(chProductComplaint.getProduct().getReturnAuthNumber());
        chEvaluation.setIsLetterDeleted("F");
        //ChEvaluationStd
        chEvaluationStd.setChsn(chProductComplaint.getProduct().getChsn());
        chEvaluationStd.setChLetter(chProductComplaint.getProduct().getChLetter());
        chEvaluationStd.setBusinessUnit(chProductComplaint.getProduct().getBusinessUnit());
        chEvaluationStd.setWhoModified(userInfo.getLoginId());
        chEvaluationStd.setDateModified(now);
        chEvaluationStd.setRevision(1);
    }
    
    private void setFildsInChCca(ChCca chCca, ChProductComplaintDTO chProductComplaint) throws SQLException{
        //ChEvaluation
        chCca.setChsn(chProductComplaint.getProduct().getChsn());
        chCca.setChLetter(chProductComplaint.getProduct().getChLetter());
        chCca.setBusinessUnit(chProductComplaint.getProduct().getBusinessUnit());
        chCca.setAttachGrpCause(0);
        chCca.setAttachGrpCorr(0);
        chCca.setAttachGrpPrev(0);
        chCca.setCauseMtsn(new Long(0));
        chCca.setCorrectMtsn(new Long(0));
        chCca.setPreventMtsn(new Long(0));
        chCca.setPopupComplete("F");
        chCca.setIsPopupRevised("F");
        chCca.setIsCaTextRevised("F");
        chCca.setIsPaTextRevised("F");
        chCca.setIsCauseTextRevised("F");
        chCca.setIsCaAttachmentRevised("F");
        chCca.setIsPaAttachmentRevised("F");
        chCca.setIsCauseAttachmentRevised("F");
        chCca.setRevision(1);
        chCca.setIsLetterDeleted("F");
        chCca.setWhoModified(userInfo.getLoginId());
        Date now = dateUtils.getCurrentUTCDate();
        chCca.setDateModified(now);
    }
    
    private void setFildsInChClosure(ChClosure chClosure, ChProductComplaintDTO chProductComplaint) throws SQLException{
        //ChEvaluation
        chClosure.setChsn(chProductComplaint.getProduct().getChsn());
        chClosure.setChLetter(chProductComplaint.getProduct().getChLetter());
        chClosure.setBusinessUnit(chProductComplaint.getProduct().getBusinessUnit());
        chClosure.setLineQty(chProductComplaint.getProduct().getLineQty());
        chClosure.setAttachmentGrp(0);
        chClosure.setCloseMtsn(new Long(0));
        chClosure.setPopupComplete("F");
        chClosure.setIsPopupRevised("F");
        chClosure.setIsTextRevised("F");
        chClosure.setIsAttachmentRevised("F");
        chClosure.setRevision(1);
        chClosure.setIsLetterDeleted("F");
        chClosure.setCustomerNotified("F");
        chClosure.setWhoModified(userInfo.getLoginId());
        Date now = dateUtils.getCurrentUTCDate();
        chClosure.setDateModified(now);
    }
    
    public CheckModifyDTO checkModifyChEvaluationOnly(ChLetterRequestDTO req) throws SQLException {
        CheckModifyDTO response = new CheckModifyDTO();
        boolean found = false;
        ChEvaluation chEvaluations = complaintHandlingDAO.getChEvaluationLetter(req.getChsn(), req.getBusinessUnit(), req.getChLetter());
        if(chEvaluations != null && (chEvaluations.getIsLetterDeleted() == null || "F".equals(chEvaluations.getIsLetterDeleted()))) {
            found = true;
        }
        response.setModifiable(!found);
        return response;
    }
    
    public CheckModifyDTO checkModifyChCcaOnly(ChLetterRequestDTO req) throws SQLException {
        CheckModifyDTO response = new CheckModifyDTO();
        boolean found = false;
        ChCca chCca = complaintHandlingDAO.getChCcaLetter(req.getChsn(), req.getBusinessUnit(), req.getChLetter());
        if(chCca != null && (chCca.getIsLetterDeleted() == null || "F".equals(chCca.getIsLetterDeleted()))) {
            found = true;
        }
        response.setModifiable(!found);
        return response;
    }
    
    public CheckModifyDTO checkModifyChClosureOnly(ChLetterRequestDTO req) throws SQLException {
        CheckModifyDTO response = new CheckModifyDTO();
        boolean found = false;
        ChClosure chClosure = complaintHandlingDAO.getChClosureLetter(req.getChsn(), req.getBusinessUnit(), req.getChLetter());
        if(chClosure != null && (chClosure.getIsLetterDeleted() == null || "F".equals(chClosure.getIsLetterDeleted()))) {
            found = true;
        }
        response.setModifiable(!found);
        return response;
    }
    
    private String validateChProductComplaintData(List<ChProductComplaintDTO> chProductComplaints, ChType chType, boolean userAcceptedWarnings) throws Exception {

        ResultAndMessage resultPair;
        List<ValidationResponse> fails = new ArrayList<>();
        List<String> businessUnitList = new ArrayList<>();
        for(int i=0; i<chProductComplaints.size(); i++) {
            String businessUnit = chProductComplaints.get(i).getProduct().getBusinessUnit();
            businessUnitList = businessUnitList.isEmpty()? businessUnitService.getBusinessUnitList(businessUnit) : businessUnitList;
            ValidationType validation = ValidationType.Off;

            validation = ValidationType.fromString(chType.getWoValidate());
            resultPair = validationService.validateWorkOrder(chProductComplaints.get(i).getProduct().getWorkOrder(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("workOrder", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }

            validation = ValidationType.fromString(chType.getPnValidate());
            resultPair = validationService.validatePart(chProductComplaints.get(i).getProduct().getPartNumber(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("partNumber", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }
            
            validation = ValidationType.fromString(chType.getLocationValidate());
            resultPair = validationService.validateLocation(chProductComplaints.get(i).getProduct().getLocateCode(), businessUnit, validation, EnumTypes.MODULE_NAME.CH, "F", "");
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("locateCode", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }
            
            validation = ValidationType.fromString(chType.getContractValidate());
            resultPair = validationService.validateContract(chProductComplaints.get(i).getProduct().getContract(), businessUnit, businessUnitList, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("contract", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }
            
            validation = ValidationType.fromString(chType.getProjectValidate());
            resultPair = validationService.validateProject(chProductComplaints.get(i).getProduct().getProject(), businessUnit, validation, "F", "");
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("project", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }
            
            validation = ValidationType.fromString(chType.getWorkSupervisorValidate());
            resultPair = validationService.validateLoginidBum(chProductComplaints.get(i).getProduct().getWorkSupervisor(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("workSupervisor", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }
            
            validation = ValidationType.fromString(chType.getManSiteValidate());
            resultPair = validationService.validateManufacturer(chProductComplaints.get(i).getProduct().getManufactureSite(), businessUnitList, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("manufactureSite", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }
            
            validation = ValidationType.fromString(chType.getProgramValidate());
            resultPair = validationService.validateProgram(chProductComplaints.get(i).getComplaint().getProgramCode(), businessUnit, validation, "F", "", "F", "");
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("programCode", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }

            validation = ValidationType.fromString(chType.getComplaintValidate());
            resultPair = validationService.validateComplaintCode(chProductComplaints.get(i).getComplaint().getComplaintCode(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("complaintCode", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }

            validation = ValidationType.fromString(chType.getEnvironmentCodeValidate());
            resultPair = validationService.validateEnvironmentCode(chProductComplaints.get(i).getComplaint().getEnvironment(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("environment", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }

            validation = ValidationType.fromString(chType.getProductGroupValidate());
            resultPair = validationService.validateProductGroup(chProductComplaints.get(i).getComplaint().getProductGroup(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("productGroup", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }

            validation = ValidationType.fromString(chType.getProductSubGroupValidate());
            resultPair = validationService.validateProductSubGroup(chProductComplaints.get(i).getComplaint().getProductSubGroup(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("productSubGroup", validation.getText(), chProductComplaints.get(i).getProduct().getChLetter()));
            }
        }
        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }
    
    public ReassignChResponseDTO reassignComplaint(ReassignChRequestDTO req) throws Exception{
        ReassignChResponseDTO response = new ReassignChResponseDTO();
        ChIdentification chRecord = complaintHandlingDAO.getChRecord(req.getChsn(), req.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getChildBusinessUnits(req.getBusinessUnit());
        ChType chTypeObj = chTypeDAO.getChType(chRecord.getChType(), chRecord.getChTypeRev(), businessUnitList);
        /*reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, req.getNewChWhoResp(),
                req.getReassignComntText(), req.getCcLoginId());*/
        if(req.getNewChWhoResp() != null && req.getNewChWhoResp().length() > 0) {
            chRecord.setChWhoResp(req.getNewChWhoResp());
            if("T".equals(chTypeObj.getResetEscIfReassign())){
                setCHEscalationInfo(null, chTypeObj, chRecord);
            }
            AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(req.getNewChWhoResp(), chRecord.getBusinessUnit());
            chRecord.setChDeptResp(acIdsBum != null ? acIdsBum.getDeptNum(): null);
        }
        updateCh(chRecord, req.getReassignComntText(), true, "REASSIGN");
        
        ChIdentification chRecordResp = complaintHandlingDAO.getChRecord(req.getChsn(), req.getBusinessUnit());

        response.setChRecord(chRecordResp);

        ChTypeExt chTypeExtObj = null;
        if(chTypeObj != null){
             chTypeExtObj = chTypeObj.getChTypeExt();
        }

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(chRecordResp.getBusinessUnit());

        if(chTypeExtObj == null) {           
            chTypeExtObj = new ChTypeExt();
        } 
       
        if(chTypeExtObj.getUseEmailForCh() == null || chTypeExtObj.getUseEmailForCh().isEmpty()) {           
            chTypeExtObj.setUseEmailForCh(gBusinessUnit.getUseEmailForCh());
        }
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        if("T".equals(chTypeExtObj.getUseEmailForCh()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
            notificationTemplateService.writeEmailRecordForCh(chRecord, chTypeExtObj.getNotiTempltReassigned(),
                    req.getReassignComntText(),false, false, req.getCcLoginId(), false);
        }
        
        return response;
    }
    
    public BaseDTO reverseCh(ChReverseRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        String newChStatus = req.getNewChStatus();
        String businessUnit = req.getBusinessUnit();
        ChIdentification fetched = complaintHandlingDAO.getChRecord(req.getChsn(), businessUnit);
        if(fetched == null) {
            response.setMessage(PropertyUtil.getString("COMPLAINT_NOT_FOUND"));
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        // Clear evaluation data if requested (optimized bulk delete)
        if(req.getClearEvaluationData() != null && req.getClearEvaluationData()) {
            try {
                // Use bulk delete queries - much more efficient than fetching and deleting individually
                int deletedEvaluations = complaintHandlingDAO.deleteAllChEvaluations(req.getChsn(), businessUnit);
                int deletedEvaluationsStd = complaintHandlingDAO.deleteAllChEvaluationsStd(req.getChsn(), businessUnit);
                int deletedSerialEvaluations = complaintHandlingDAO.deleteAllChSerialEvaluations(req.getChsn(), businessUnit);

                logger.info("Cleared evaluation data for CH #{}: {} evaluations, {} evaluation std, {} serial evaluations",
                    req.getChsn(), deletedEvaluations, deletedEvaluationsStd, deletedSerialEvaluations);
            } catch (Exception e) {
                logger.error("Error clearing evaluation data for CH #{}: {}", req.getChsn(), e.getMessage(), e);
                throw new Exception("Failed to clear evaluation data: " + e.getMessage(), e);
            }
        }

        String previousStatus = fetched.getChStatus();
        String newChRev = StringHelper.IncRevLetter(fetched.getChRev());
        fetched.setChStatus(newChStatus);
        fetched.setChRev(newChRev);
        fetched.setChWhoResp(userInfo.getLoginId());
        fetched.setChDeptResp(userDAO.getDeptForUser(businessUnit, userInfo.getLoginId()));
        
        if("WCL".equals(newChStatus) || "WA".equals(newChStatus) || "WCA".equals(newChStatus) || "WE".equals(newChStatus) || "NEW".equals(newChStatus)) {
            fetched.setProcessDateWcl(null);
        }
        if("WA".equals(newChStatus) || "WCA".equals(newChStatus) || "WE".equals(newChStatus) || "NEW".equals(newChStatus)) {
            fetched.setProcessDateWa(null);
        }
        if("WCA".equals(newChStatus) || "WE".equals(newChStatus) || "NEW".equals(newChStatus)) {
            fetched.setProcessDateWca(null);
        }
        if("WE".equals(newChStatus) || "NEW".equals(newChStatus)) {
            fetched.setProcessDateWe(null);
        }
        if("NEW".equals(newChStatus)) {
            fetched.setProcessDateNew(null);
            fetched.setProcessDateWc(null);
        }
        complaintHandlingDAO.updateChRecord(fetched);
        agingService.saveAgingInfo("CH", fetched.getChsn(), previousStatus, fetched.getChStatus(),
                                fetched.getChWhoResp(), fetched.getChDeptResp(), fetched.getChRev(),
                                req.getComments(), userInfo.getLoginId(), fetched.getBusinessUnit());
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(fetched.getBusinessUnit());
        ChType chType = chTypeDAO.getChType(fetched.getChType(), fetched.getChTypeRev(), businessUnitList);
        setCHEscalationInfo(null, chType, fetched);

        return response;
    }

    public ChTypeListResponseDTO getChTypeList(ChTypeListRequestDTO request) {
        ChTypeListResponseDTO response = new ChTypeListResponseDTO();
        List<String> businessUnitList;

        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        //response.setChTypeList(chTypeDAO.getChTypeList(request.getChType(), "A", businessUnitList));
        List<ChType> chTypeList = chTypeDAO.getChTypeList(request.getChType(), "A", businessUnitList);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        if(chTypeList != null) {
            for (ChType chType : chTypeList) {
                if (chType.getChTypeExt() == null) {
                    ChTypeExt chTypeExt = new ChTypeExt();
                    chTypeExt.setUseEmailForCh(gBusinessUnit.getUseEmailForCh());
                    chTypeExt.setNotiTempltEscalation("Default CH Escalation Template");
                    chTypeExt.setNotiTempltReassigned("Default CH Notification Template");
                    chTypeExt.setNotiTempltWarnUser("Default CH Escalation Template");
                    chType.setChTypeExt(chTypeExt);
                } else {
                    chType.getChTypeExt().setChType(null);
                    if (chType.getChTypeExt().getUseEmailForCh() == null) {
                        chType.getChTypeExt().setUseEmailForCh(gBusinessUnit.getUseEmailForCh());
                    }
                }
            }
        }
        response.setChTypeList(chTypeList);
        return response;
    }

    public ChTypeListResponseDTO getAllChTypeList(ChTypeListRequestDTO request) {
        ChTypeListResponseDTO response = new ChTypeListResponseDTO();
        List<String> buList;

        if ("T".equals(request.getAllowQueryLbu())) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            buList = new ArrayList<>(1);
            buList.add(request.getBusinessUnit());
        }
        //response.setChTypeList(chTypeDAO.getChTypeList(request.getChType(), "A", businessUnitList));
        List<ChType> chTypeList = chTypeDAO.getAllChTypeList(buList);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        if(chTypeList != null) {
            for (ChType chType : chTypeList) {
                if (chType.getChTypeExt() == null) {
                    ChTypeExt chTypeExt = new ChTypeExt();
                    chTypeExt.setUseEmailForCh(gBusinessUnit.getUseEmailForCh());
                    chTypeExt.setNotiTempltEscalation("Default CH Escalation Template");
                    chTypeExt.setNotiTempltReassigned("Default CH Notification Template");
                    chTypeExt.setNotiTempltWarnUser("Default CH Escalation Template");
                    chType.setChTypeExt(chTypeExt);
                } else {
                    chType.getChTypeExt().setChType(null);
                    if (chType.getChTypeExt().getUseEmailForCh() == null) {
                        chType.getChTypeExt().setUseEmailForCh(gBusinessUnit.getUseEmailForCh());
                    }
                }
            }
        }
        response.setChTypeList(chTypeList);
        return response;
    }
    
    public ChEscalationListResponseDTO getChEscalationList(ChEscalationListRequestDTO request) {
        ChEscalationListResponseDTO response = new ChEscalationListResponseDTO();
        List<String> businessUnitList = new ArrayList<String>(1);
        businessUnitList.add(request.getBusinessUnit());
        response.setEscalationList(complaintHandlingDAO.getChEscalationList(request.getChType(), request.getChnumber(), request.getNextEscDateFrom(), request.getNextEscDateTo(), request.getSelectedChStatus(), businessUnitList));
        return response;
    }
    
    public ChEscalationUpdateResponseDTO chEscalationUpdate(ChEscalationUpdateRequestDTO request) throws IllegalAccessException, InvocationTargetException, SQLException {
        ChEscalationUpdateResponseDTO response = new ChEscalationUpdateResponseDTO();
        request.getEscalation().setDateModified(dateUtils.getCurrentUTCDate());
        request.getEscalation().setWhoModified(userInfo.getLoginId());
        request.getEscalation().setRevision(request.getEscalation().getRevision() + 1);
        complaintHandlingDAO.updateChRecord(request.getEscalation());
        response.setEscalation(complaintHandlingDAO.getChRecord(request.getEscalation().getChsn(), request.getEscalation().getBusinessUnit()));
        return response;
    }


    public ChPersonListResp getChPersonList(ChPersonListRequestDTO request) {
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        ChPersonListResp response = new ChPersonListResp();
        List<ChPersonListResponseDTO> personList = complaintHandlingDAO.getChPersonList(
                request.getLoginid(), request.getFirstname(), request.getLastname(),
                request.getDeptNum(), request.getOrderBy(), request.getBusinessUnit(), businessUnitList);

        response.setChPersonList(personList);
        return response;
    }

    public ChApprovalGroupListResp getChApprovalGroupList(ChApprovalGroupListRequestDTO request) {
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        ChApprovalGroupListResp response = new ChApprovalGroupListResp();

        List<ChApprovalGroupListResponseDTO> approvalGroupList = complaintHandlingDAO.getChApprovalGroupList(
                request.getApprovalGroup(), request.getDescription(), businessUnitList);

        response.setApprovalGroupList(approvalGroupList);
        return response;
    }

    public GetChVoidComplaintResponsetDTO getVoidComplaintList(GetChVoidComplaintRequestDTO request){
        List<String> businessUnitList = new ArrayList<>(1);
        businessUnitList.add(request.getBusinessUnit());
        GetChVoidComplaintResponsetDTO response = new GetChVoidComplaintResponsetDTO();
        if(!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomerNumber(userInfo.getRestrictCustomer());
        }
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> chTypesToView = allowDenyMap.get("CHTypesView");
        response.setComplaintList(complaintHandlingDAO.getChVoidComplaintList(request, businessUnitList, chTypesToView));
        return response;
    }

    public BaseDTO voidChIdentificationStatus(VoidChIdentificationStatusRequestDTO request) throws SQLException, IllegalAccessException, InvocationTargetException, Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = new ArrayList<>(1);
        businessUnitList.add(request.getBusinessUnit());
        ChIdentification chRecord = complaintHandlingDAO.getChRecord(request.getChsn(), request.getBusinessUnit());
        ChType chType = chTypeDAO.getChType(chRecord.getChType(), chRecord.getChTypeRev(), businessUnitList);
        boolean isValid = true;
        String previousStatus = chRecord.getChStatus();
        if(chType != null){
            if("NEW".equals(chRecord.getChStatus()) && "F".equals(chType.getAlwVdFromNew())){
                isValid = false;
            } else if("WC".equals(chRecord.getChStatus()) && "F".equals(chType.getAlwVdFromWc())){
                 isValid = false;
            } else if("WE".equals(chRecord.getChStatus()) && "F".equals(chType.getAlwVdFromWe())){
                 isValid = false;
            } else if("WCA".equals(chRecord.getChStatus()) && "F".equals(chType.getAlwVdFromWca())){
                 isValid = false;
            } else if("WA".equals(chRecord.getChStatus()) && "F".equals(chType.getAlwVdFromWa())){
                 isValid = false;
            } else if("WCL".equals(chRecord.getChStatus()) && "F".equals(chType.getAlwVdFromWcl())){
                 isValid = false;
            } else if("CLS".equals(chRecord.getChStatus()) && "F".equals(chType.getAlwVdFromCls())){
                 isValid = false;
            }
        }
        
        if (isValid == false) {
            response.setMessage("THIS_CH_TYPE_DOES_NOT_ALLOW_YOU_TO_VOID_A_COMPLAINT_RECORD_WHEN_THE_STATUS");
        } else {
            chRecord.setRevision(chRecord.getRevision() + 1);
            chRecord.setWhoModified(userInfo.getLoginId());
            chRecord.setDateModified(dateUtils.getCurrentUTCDate());
            chRecord.setChStatus("VD");
            complaintHandlingDAO.updateChRecord(chRecord);
            agingService.saveAgingInfo("CH", chRecord.getChsn(), previousStatus, chRecord.getChStatus(),
                    chRecord.getChWhoResp(), chRecord.getChDeptResp(), chRecord.getChRev(),
                    request.getCommentText(), userInfo.getLoginId(), chRecord.getBusinessUnit(), request.getAttachmentGrp());
        }
        return response;
    }

    public ChTypeSaveUpdateResponseDTO saveUpdateChType(ChTypeSaveUpdateRequestDTO request) throws Exception {
        ChTypeSaveUpdateResponseDTO response = new ChTypeSaveUpdateResponseDTO();
        List<ChType> chTypeListToSave = new ArrayList<>();
        ChType chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        if (request.isHistReactivate()) {
            ChType chTypeFromHistory = complaintHandlingDAO.getChType(null, chType.getChType(), businessUnitList, "I");
            if(request.isUseDefaultForReactivate()) {
                chType.setTypeRev(chTypeFromHistory.getTypeRev());
                chType.setChTypeKey(chTypeFromHistory.getChTypeKey());
            } else {
                chType = chTypeFromHistory;
            }
            chType.setRStatus("A");
        } else {
            if(chType.getChTypePk() != 0) {
                ChType oldChType = complaintHandlingDAO.getChType(null, chType.getChType(), businessUnitList, "A");
                oldChType.setRStatus("I");
                chType.setChTypeKey(oldChType.getChTypeKey());
                chType.setWhoModified(userInfo.getLoginId());
                chType.setDateRevised(dateUtils.getCurrentUTCDate());
                chTypeListToSave.add(oldChType);
            } else {
                ChType histCheck = complaintHandlingDAO.getChType(null, chType.getChType(), businessUnitList, "A");
                if(histCheck != null) {
                    response.setMessage("DUPLICATE_CH_TYPE_EXISTS");
                    return response;
                }
            }
            validateChTypeAndAssignee(chType, businessUnit);
            String message = validateChTypeNotificationTemplate(chType.getChTypeExt(), businessUnit);
            if(!isNullorEmpty(message)) {
                response.setMessage(message);
                return response;
            }
            if (request.isMemoTextEdited()) {
                chType.setCommentsMtsn(memoService
                        .saveMemoHtml("CH", businessUnit, request.getMemoText(), chType.getCommentsMtsn()));
            }
        }
        chType.setWhoModified(userInfo.getLoginId());
        chType.setDateRevised(dateUtils.getCurrentUTCDate());
        chType.setTypeRev(chType.getTypeRev() + 1);
        chType.setChTypePk(0);
        ChTypeExt chTypeExt = new ChTypeExt();
        chTypeExt.setTypeCode(chType.getChType());
        chTypeExt.setBusinessUnit(chType.getBusinessUnit());
        chTypeExt.setTypeRev(chType.getTypeRev());
        chTypeExt.setUseEmailForCh(chType.getChTypeExt().getUseEmailForCh());
        chTypeExt.setNotiTempltEscalation(chType.getChTypeExt().getNotiTempltEscalation());
        chTypeExt.setNotiTempltReassigned(chType.getChTypeExt().getNotiTempltReassigned());
        chTypeExt.setNotiTempltWarnUser(chType.getChTypeExt().getNotiTempltWarnUser());
        chTypeExt.setAllowAssociationExistingCa(chType.getChTypeExt().getAllowAssociationExistingCa());
        chTypeExt.setReqApprRejectReason(chType.getChTypeExt().getReqApprRejectReason());
        chTypeExt.setReqApprRejectComment(chType.getChTypeExt().getReqApprRejectComment());
        chType.setChTypeExt(chTypeExt);
        chTypeExt.setChType(chType);
        if (chType.getChTypeKey() == null || chType.getChTypeKey() == 0) {
            long res = zGlobalIdDAO.getNextId("CH_TYPE_KEY");
            chType.setChTypeKey(res);
        }
        chTypeListToSave.add(chType);
        complaintHandlingDAO.saveOrUpdateObjects(chTypeListToSave);
        ChType updatedChType = complaintHandlingDAO.getChType(null, chType.getChType(), businessUnitList, "A");
        updatedChType.getChTypeExt().setChType(null);
        response.setChType(updatedChType);
        return response;
    }

    public String validateChTypeNotificationTemplate(ChTypeExt chTypeExt, String businessUnit) {
        String message = validationService.validateNotificationTemplate(chTypeExt.getNotiTempltWarnUser(), "CH", businessUnit, ValidationType.NullAllow);
        if(!isNullorEmpty(message)) {
            return message;
        }
        message = validationService.validateNotificationTemplate(chTypeExt.getNotiTempltEscalation(), "CH", businessUnit, ValidationType.NullAllow);
        if(!isNullorEmpty(message)) {
            return message;
        }
        message = validationService.validateNotificationTemplate(chTypeExt.getNotiTempltReassigned(), "CH", businessUnit, ValidationType.NullAllow);
        if(!isNullorEmpty(message)) {
            return message;
        }
        return "";
    }
    
    public BaseDTO deleteChType(ChTypeSaveUpdateRequestDTO request) throws SQLException {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ChType chType = complaintHandlingDAO.getChType(null, request.getChType().getChType(), businessUnitList, "A");
        if(chType != null) {
            chType.setWhoModified(userInfo.getLoginId());
            chType.setDateRevised(dateUtils.getCurrentUTCDate());
            chType.setRStatus("I");
            complaintHandlingDAO.saveOrUpdate(chType);
        } else {
            response.setMessage("RECORD_NOT_FOUND");
        }
        
        return response;
    }

    private void validateChTypeAndAssignee(ChType chType, String businessUnit) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        if (chType.getChTypePk() == 0 && complaintHandlingDAO.getChType(null, chType.getChType(), businessUnitList, "I") != null) {
            throw new Exception("CH_HISTORY_RECORD_ACTIVATION_CONFIRMATION");
        }

        List<String> assigneePersonOrApprGroups = Arrays
                .asList(
                        chType.getDfltApprGrpWc(),
                        chType.getDfltApprGrpWe(),
                        chType.getDfltApprGrpWca(),
                        chType.getDfltApprGrpWcl()
                )
                .stream()
                .filter(s -> !isNullorEmpty(s))
                .collect(Collectors.toList());
        
        if(assigneePersonOrApprGroups.size() > 0) {
            Set<String> apprGroupOrPersonSet = complaintHandlingDAO.getPersonOrApprGroupSet(assigneePersonOrApprGroups, businessUnit);

            if(!apprGroupOrPersonSet.containsAll(assigneePersonOrApprGroups)) {
                throw new Exception("ENTER_VALID_LOGINID_OR_APPROVAL_GROUP");
            }    
        }

        List<String> assigneeCc = Arrays
                .asList(
                        chType.getDfltApprGrpWcCc(),
                        chType.getDfltApprGrpWeCc(),
                        chType.getDfltApprGrpWcaCc(),
                        chType.getDfltApprGrpWclCc()
                )
                .stream()
                .filter(s -> !isNullorEmpty(s))
                .collect(Collectors.toList());

        if(assigneeCc.size() > 0) {
            Set<String> ccPersonSet = complaintHandlingDAO.getLoginidSet(assigneeCc, businessUnit);

            if(!ccPersonSet.containsAll(assigneeCc)) {
                throw new Exception("ENTER_VALID_LOGIN_ID");
            }
        }
    }

    public ChTypeToCaTypeListResponseDTO getChTypeToCaTypeList(ChTypeToCaTypeListRequestDTO request) {
        ChTypeToCaTypeListResponseDTO response = new ChTypeToCaTypeListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeCaTypeRel> caTypeRelList = complaintHandlingDAO.getChTypeToCaTypeList(chType, businessUnitList);
        List<String> caTypeList = caTypeRelList
                .stream()
                .map(rel -> rel.getCaType())
                .collect(Collectors.toList());

        Map<String, CaType> caTypeMap = caTypeDAO.getCaTypeMap(caTypeList, businessUnitList);

        List<ChTypeCaTypeDTO> chTypeCaTypeList = caTypeRelList
                .stream()
                .map(caTypeRel -> new ChTypeCaTypeDTO(caTypeRel, caTypeMap.get(caTypeRel.getCaType()).getTypeDesc()))
                .collect(Collectors.toList());

        response.setCaTypeRelList(chTypeCaTypeList);
        return response;
    }

    public ChTypeToCaTypeSaveUpdateResponseDTO saveUpdateChTypeToCaType(ChTypeToCaTypeSaveUpdateRequestDTO request) throws Exception {
        ChTypeToCaTypeSaveUpdateResponseDTO response = new ChTypeToCaTypeSaveUpdateResponseDTO();
        ChTypeCaTypeRel chTypeCaTypeRel = request.getChTypeCaTypeRel();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(chTypeCaTypeRel.getBusinessUnit());
        CaType caType = caTypeDAO.getCaType(businessUnitList, chTypeCaTypeRel.getCaType());

        if(isNull(caType)) {
            response.setMessage("PLEASE_ENTER_A_VALID_CA_TYPE_BEFORE_CONTINUING");
            return response;
        }

        chTypeCaTypeRel.setBusinessUnit(request.getBusinessUnit());
        chTypeCaTypeRel.setOrigBusinessUnit(caType.getBusinessUnit());
        complaintHandlingDAO.saveUpdateChTypeToCaType(chTypeCaTypeRel);
        ChTypeCaTypeRel updatedChTypeCaTypeRel = complaintHandlingDAO.getChTypeCaTypeRel(
                chTypeCaTypeRel.getChType(), chTypeCaTypeRel.getCaType(), request.getBusinessUnit());
        ChTypeCaTypeDTO resp = new ChTypeCaTypeDTO(updatedChTypeCaTypeRel, caType.getTypeDesc());
        response.setChTypeCaTypeRelWithDesc(resp);
        response.setChTypeCaTypeRel(updatedChTypeCaTypeRel);
        return response;
    }

    public BaseDTO deleteChTypeToCaType(ChTypeToCaTypeSaveUpdateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();

        ChTypeCaTypeRel chTypeCaTypeRel = request.getChTypeCaTypeRel();
        complaintHandlingDAO.deleteChTypeToCaType(chTypeCaTypeRel);

        return response;
    }

    public ChTypeToCauseCodeListResponseDTO getChTypeToCauseCodeList(ChTypeToCauseCodeListRequestDTO request) {
        ChTypeToCauseCodeListResponseDTO response = new ChTypeToCauseCodeListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeToCauseDTO> chTypeToCauseList = complaintHandlingDAO.getChTypeToCauseCodeList(
                chType, businessUnitList);
        response.setChTypeToCauseList(chTypeToCauseList);

        return response;
    }

    public ChTypeToCauseCodeListResponseDTO saveUpdateChTypeToCauseCode(ChTypeToCauseCodeSaveRequestDTO request) {
        ChTypeToCauseCodeListResponseDTO response = new ChTypeToCauseCodeListResponseDTO();
        List<ChTypeToCause> chTypeToCauseList = request.getChTypeToCauseList();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        List<String> causeCodeList = chTypeToCauseList
                .stream()
                .map(c -> c.getCauseCode())
                .collect(Collectors.toList());

        List<String> validCauseCodeKeyList = complaintHandlingDAO.getChToRelations(GCauseCodes.class, "causeCode", causeCodeList, businessUnitList)
                .stream()
                .map(causeCode -> causeCode.getCauseCode())
                .collect(Collectors.toList());
        
        if(validCauseCodeKeyList.containsAll(causeCodeList)) {
            for (ChTypeToCause chTypeToCause: chTypeToCauseList) {
                //this is needed for manually entered records which will be saved 1 at a time.  The client side already
                // correctly populates the originating business unit when using Insert Multiple
                if (chTypeToCauseList.size() == 1) {
                    GCauseCodes causeCodeRecord = gCauseCodesDAO.getCauseCodeByModuleName(chTypeToCause.getCauseCode(), businessUnitList, "CH");
                    if (!isNull(causeCodeRecord)) {
                        chTypeToCause.setOrigBusinessUnit(causeCodeRecord.getBusinessUnit());
                    }
                }
                chTypeToCause.setBusinessUnit(businessUnit);
            }
            complaintHandlingDAO.saveUpdateChTypeToCauseCode(chTypeToCauseList);
            response.setChTypeToCauseList(complaintHandlingDAO.getChTypeToCauseCodeList(
                    chTypeToCauseList.get(0).getChType(), causeCodeList, businessUnitList));
        } else {
            response.setMessage("PLEASE_ENTER_VALID_CAUSE_CODE_BEFORE_CONTINUING");
        }
        
        return response;
    }

    public BaseDTO deleteChTypeToCauseCode(ChTypeToCauseCodeDeleteDTO request) {
        BaseDTO response = new BaseDTO();

        ChTypeToCause chTypeToCause = request.getChTypeToCause();
        complaintHandlingDAO.deleteChTypeToCauseCode(chTypeToCause);

        return response;
    }

    public ChTypeToApprovalGroupListResponseDTO getChTypeToApprovalGroupList(ChTypeToApprovalGroupListRequestDTO request) {
        ChTypeToApprovalGroupListResponseDTO response = new ChTypeToApprovalGroupListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeToApprovalGroupDTO> chTypeToApprovalGroupList = complaintHandlingDAO.getChTypeToApprovalGroupList(
                chType, businessUnitList);
        response.setChTypeToApprovalGroupList(chTypeToApprovalGroupList);

        return response;
    }

    public ChTypeToApprovalGroupListResponseDTO saveUpdateChTypeToApprovalGroup(ChTypeToApprovalGroupSaveUpdateRequestDTO request) {
        ChTypeToApprovalGroupListResponseDTO response = new ChTypeToApprovalGroupListResponseDTO();
        List<ChApprovals> chTypeToApprovalList = request.getChTypeToApprovalGroupList();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        List<String> approvalGroupList = chTypeToApprovalList
                .stream()
                .map(chTypeToApproval -> chTypeToApproval.getGroupId())
                .collect(Collectors.toList());
        
        List<String> validApprovalGroupKeyList = complaintHandlingDAO.getChToRelations(GApprGroups.class, "approvalGroup", approvalGroupList, businessUnitList)
                .stream()
                .map(approvalGroup -> approvalGroup.getApprovalGroup())
                .collect(Collectors.toList());
        
        if(validApprovalGroupKeyList.containsAll(approvalGroupList)) {
            for (ChApprovals chTypeToApproval: chTypeToApprovalList) {
                //this is needed for manually entered records which will be saved 1 at a time.  The client side already
                // correctly populates the originating business unit when using Insert Multiple
                if (chTypeToApprovalList.size() == 1) {
                    GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, chTypeToApproval.getGroupId());
                    if (!isNull(gApprGroups)) {
                        chTypeToApproval.setOrigBusinessUnit(gApprGroups.getBusinessUnit());
                    }
                }
                chTypeToApproval.setBusinessUnit(businessUnit);
            }
            complaintHandlingDAO.saveUpdateChTypeToApprovalGroup(chTypeToApprovalList);
            List<ChTypeToApprovalGroupDTO> chTypeToApprovalGroupList = complaintHandlingDAO.getChTypeToApprovalGroupList(
                    chTypeToApprovalList.get(0).getChType(), approvalGroupList, businessUnitList);
            response.setChTypeToApprovalGroupList(chTypeToApprovalGroupList);
        } else {
            response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP_BEFORE_CONTINUING");
        }

        return response;
    }

    public BaseDTO deleteChTypeToApprovalGroup(ChTypeToApprovalGroupDeleteRequestDTO request) {
        BaseDTO response = new BaseDTO();

        complaintHandlingDAO.deleteChTypeToApprovalGroup(request.getChTypeToApproval());

        return response;
    }

    public ChTypeToComplaintListResponseDTO getChTypeToComplaintList(ChTypeToComplaintListRequestDTO request) {
        ChTypeToComplaintListResponseDTO response = new ChTypeToComplaintListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeToComplaintDTO> chTypeToComplaintList = complaintHandlingDAO.getChTypeToComplaintList(
                chType, businessUnitList);
        response.setChTypeToComplaintList(chTypeToComplaintList);

        return response;
    }

    public ChTypeToComplaintListResponseDTO saveUpdateChTypeToComplaint(ChTypeToComplaintSaveUpdateRequestDTO request) {
        ChTypeToComplaintListResponseDTO response = new ChTypeToComplaintListResponseDTO();
        List<ChTypeToComplaint> chTypeToComplaintList = request.getChTypeToComplaintList();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        List<String> complaintCodeList = chTypeToComplaintList
                .stream()
                .map(chTypeToComplaint -> chTypeToComplaint.getComplaintCode())
                .collect(Collectors.toList());

        List<String> validComplaintCodeKeyList = complaintHandlingDAO.getChToRelations(GComplaintCode.class, "complaintCode", complaintCodeList, businessUnitList)
                .stream()
                .map(complaintCode -> complaintCode.getComplaintCode())
                .collect(Collectors.toList());

        if(validComplaintCodeKeyList.containsAll(complaintCodeList)) {
            for (ChTypeToComplaint chTypeToComplaint: chTypeToComplaintList) {
                //this is needed for manually entered records which will be saved 1 at a time.  The client side already
                // correctly populates the originating business unit when using Insert Multiple
                if (chTypeToComplaintList.size() == 1) {
                    GComplaintCode gComplaintCode = complaintCodeDao.getActiveComplaintCode(chTypeToComplaint.getComplaintCode(), businessUnitList);
                    if (!isNull(gComplaintCode)) {
                        chTypeToComplaint.setOrigBusinessUnit(gComplaintCode.getBusinessUnit());
                    }
                }
                chTypeToComplaint.setBusinessUnit(businessUnit);
            }
            complaintHandlingDAO.saveUpdateChTypeToComplaint(chTypeToComplaintList);
        List<ChTypeToComplaintDTO> updatedChTypeToComplaintList = complaintHandlingDAO.getChTypeToComplaintList(
                chTypeToComplaintList.get(0).getChType(), complaintCodeList, businessUnitList);
            response.setChTypeToComplaintList(updatedChTypeToComplaintList);
        } else {
            response.setMessage("PLEASE_ENTER_VALID_COMPLAINT_CODE_BEFORE_CONTINUING");
        }

        return response;
    }

    public BaseDTO deleteChTypeToComplaint(ChTypeToComplaintDeleteRequestDTO request) {
        complaintHandlingDAO.deleteChTypeToComplaint(request.getChTypeToComplaint());
        return new BaseDTO();
    }

    public ChTypeToSourceListResponseDTO getChTypeToSourceList(ChTypeToSourceListRequestDTO request) {
        ChTypeToSourceListResponseDTO response = new ChTypeToSourceListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeToSourceDTO> chTypeToSourceList = complaintHandlingDAO.getChTypeToSourceList(
                chType, businessUnitList);
        response.setChTypeToSourceList(chTypeToSourceList);

        return response;
    }

    public ChTypeToSourceListResponseDTO saveUpdateChTypeToSource(ChTypeToSourceSaveUpdateRequestDTO request) {
        ChTypeToSourceListResponseDTO response = new ChTypeToSourceListResponseDTO();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        List<ChTypeToSource> chTypeToSourceList = request.getChTypeToSourceList();

        List<String> sourceCodeList = chTypeToSourceList
                .stream()
                .map(chTypeToSource -> chTypeToSource.getSourceCode())
                .collect(Collectors.toList());

        List<String> validSourceCodeKeyList = complaintHandlingDAO.getChToRelations(ChSource.class, "sourceCode", sourceCodeList, businessUnitList)
                .stream()
                .map(sourceCode -> sourceCode.getSourceCode())
                .collect(Collectors.toList());

        if(validSourceCodeKeyList.containsAll(sourceCodeList)) {
            for (ChTypeToSource chTypeToSource: chTypeToSourceList) {
                //this is needed for manually entered records which will be saved 1 at a time.  The client side already
                // correctly populates the originating business unit when using Insert Multiple
                if (chTypeToSourceList.size() == 1) {
                    ChSource chSource = chSourceDao.getActiveChSource(chTypeToSource.getSourceCode(), businessUnitList);
                    if (!isNull(chSource)) {
                        chTypeToSource.setOrigBusinessUnit(chSource.getBusinessUnit());
                    }
                }
                chTypeToSource.setBusinessUnit(businessUnit);
            }
            complaintHandlingDAO.saveUpdateChTypeToSource(chTypeToSourceList);
        List<ChTypeToSourceDTO> updatedChTypeToSourceList = complaintHandlingDAO.getChTypeToSourceList(
                chTypeToSourceList.get(0).getChType(), sourceCodeList, businessUnitList);
            response.setChTypeToSourceList(updatedChTypeToSourceList);
        } else {
            response.setMessage("PLEASE_ENTER_VALID_SOURCE_CODE_BEFORE_CONTINUING");
        }

        return response;
    }

    public BaseDTO deleteChTypeToSource(ChTypeToSourceDeleteRequestDTO request) {
        complaintHandlingDAO.deleteChTypeToSource(request.getChTypeToSource());
        return new BaseDTO();
    }

    public ChTypeToProgramListResponseDTO getChTypeToProgramList(ChTypeToProgramListRequestDTO request) {
        ChTypeToProgramListResponseDTO response = new ChTypeToProgramListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeToProgramCodeDTO> chTypeToProgramList = complaintHandlingDAO.getChTypeToProgramList(
                chType, businessUnitList);
        response.setChTypeToProgramList(chTypeToProgramList);

        return response;
    }

    public ChTypeToProgramListResponseDTO saveUpdateChTypeToProgram(ChTypeToProgramSaveUpdateRequestDTO request) {
        ChTypeToProgramListResponseDTO response = new ChTypeToProgramListResponseDTO();
        List<ChTypeToProgramCode> chTypeToProgramList = request.getChTypeToProgramList();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        List<String> programCodeList = chTypeToProgramList
                .stream()
                .map(chTypeToProgram -> chTypeToProgram.getProgramCode())
                .collect(Collectors.toList());

        List<String> validProgramCodeKeyList = complaintHandlingDAO.getChToRelations(GProgramCode.class, "programCode", programCodeList, businessUnitList)
                .stream()
                .map(programCode -> programCode.getProgramCode())
                .collect(Collectors.toList());
        
        if(validProgramCodeKeyList.containsAll(programCodeList)) {
            for (ChTypeToProgramCode chTypeToProgram: chTypeToProgramList) {
                //this is needed for manually entered records which will be saved 1 at a time.  The client side already
                // correctly populates the originating business unit when using Insert Multiple
                if (chTypeToProgramList.size() == 1) {
                    GProgramCode gProgramCode = programDAO.getProgram(chTypeToProgram.getProgramCode(), businessUnitList);
                    if (!isNull(gProgramCode)) {
                        chTypeToProgram.setOrigBusinessUnit(gProgramCode.getBusinessUnit());
                    }
                }
                chTypeToProgram.setBusinessUnit(businessUnit);
            }
            complaintHandlingDAO.saveUpdateChTypeToProgram(chTypeToProgramList);
        List<ChTypeToProgramCodeDTO> updatedChTypeToProgramList = complaintHandlingDAO.getChTypeToProgramList(
                chTypeToProgramList.get(0).getChType(), programCodeList, businessUnitList);
            response.setChTypeToProgramList(updatedChTypeToProgramList);    
        } else {
            response.setMessage("PLEASE_ENTER_VALID_PROGRAM_CODE_BEFORE_CONTINUING");
        }

        return response;
    }

    public BaseDTO deleteChTypeToProgram(ChTypeToProgramDeleteRequestDTO request) {
        complaintHandlingDAO.deleteChTypeToProgram(request.getChTypeToProgram());
        return new BaseDTO();
    }

    public ChTypeToProductGroupListResponseDTO getChTypeToProductGroupList(ChTypeToProductGroupListRequestDTO request) {
        ChTypeToProductGroupListResponseDTO response = new ChTypeToProductGroupListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeToProductGroupDTO> chTypeToProductGroupList = complaintHandlingDAO.getChTypeToProductGroupList(
                chType, businessUnitList);
        response.setChTypeToProductGroupList(chTypeToProductGroupList);

        return response;
    }

    public ChTypeToProductGroupListResponseDTO saveUpdateChTypeToProductGroup(ChTypeToProductGroupSaveUpdateRequestDTO request) {
        ChTypeToProductGroupListResponseDTO response = new ChTypeToProductGroupListResponseDTO();
        List<ChTypeToProductGroup> chTypeToProductGroupList = request.getChTypeToProductGroupList();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        List<String> productGroupList = chTypeToProductGroupList
                .stream()
                .map(chTypeToProductGroup -> chTypeToProductGroup.getProductGroup())
                .collect(Collectors.toList());

        List<String> validProductGroupKeyList = complaintHandlingDAO.getChToRelations(ChProductGroup.class, "productGroup", productGroupList, businessUnitList)
                .stream()
                .map(productGroup -> productGroup.getProductGroup())
                .collect(Collectors.toList());
        
        if(validProductGroupKeyList.containsAll(productGroupList)) {
            for (ChTypeToProductGroup chTypeToProductGroup: chTypeToProductGroupList) {
                //this is needed for manually entered records which will be saved 1 at a time.  The client side already
                // correctly populates the originating business unit when using Insert Multiple
                if (chTypeToProductGroupList.size() == 1) {
                    ChProductGroup chProductGroup = productGroupDAO.getActiveProductGroup(chTypeToProductGroup.getProductGroup(), businessUnitList);
                    if (!isNull(chProductGroup)) {
                        chTypeToProductGroup.setOrigBusinessUnit(chProductGroup.getBusinessUnit());
                    }
                }
                chTypeToProductGroup.setBusinessUnit(businessUnit);
            }
            complaintHandlingDAO.saveUpdateChTypeToProductGroup(chTypeToProductGroupList);
        List<ChTypeToProductGroupDTO> updatedChTypeToProductGroupList = complaintHandlingDAO.getChTypeToProductGroupList(
                chTypeToProductGroupList.get(0).getChType(), productGroupList, businessUnitList);
            response.setChTypeToProductGroupList(updatedChTypeToProductGroupList);
        } else {
            response.setMessage("PLEASE_ENTER_VALID_PRODUCT_GROUP_BEFORE_CONTINUING");
        }

        return response;
    }

    public BaseDTO deleteChTypeToProductGroup(ChTypeToProductGroupDeleteRequestDTO request) {
        complaintHandlingDAO.deleteChTypeToProductGroup(request.getChTypeToProductGroup());
        return new BaseDTO();
    }

    public ChTypeToProductSubgroupListResponseDTO getChTypeToProductSubgroupList(ChTypeToProductSubgroupListRequestDTO request) {
        ChTypeToProductSubgroupListResponseDTO response = new ChTypeToProductSubgroupListResponseDTO();

        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeToProductSubgroupDTO> chTypeToProductSubgroupList = complaintHandlingDAO.getChTypeToProductSubgroupList(
                chType, businessUnitList);
        response.setChTypeToProductSubgroupList(chTypeToProductSubgroupList);

        return response;
    }

    public ChTypeToProductSubgroupListResponseDTO saveUpdateChTypeToProductSubgroup(ChTypeToProductSubgroupSaveUpdateRequestDTO request) {
        ChTypeToProductSubgroupListResponseDTO response = new ChTypeToProductSubgroupListResponseDTO();
        List<ChTypeToProductSubgroup> chTypeToProductSubgroupList = request.getChTypeToProductSubgroupList();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        List<String> productSubgroupList = chTypeToProductSubgroupList
                .stream()
                .map(chTypeToProductSubgroup -> chTypeToProductSubgroup.getProductSubgroup())
                .collect(Collectors.toList());

        List<String> validProductSubGroupKeyList = complaintHandlingDAO.getChToRelations(ChProductSubgroup.class, "productSubgroup", productSubgroupList, businessUnitList)
                .stream()
                .map(productSubGroup -> productSubGroup.getProductSubgroup())
                .collect(Collectors.toList());
        
        if(validProductSubGroupKeyList.containsAll(productSubgroupList)) {
            for (ChTypeToProductSubgroup chTypeToProductSubgroup: chTypeToProductSubgroupList) {
                //this is needed for manually entered records which will be saved 1 at a time.  The client side already
                // correctly populates the originating business unit when using Insert Multiple
                if (chTypeToProductSubgroupList.size() == 1) {
                    ChProductSubgroup productSubgroup = productGroupDAO.getActiveProductSubgroup(chTypeToProductSubgroup.getProductSubgroup(), businessUnitList);
                    if (!isNull(productSubgroup)) {
                        chTypeToProductSubgroup.setOrigBusinessUnit(productSubgroup.getBusinessUnit());
                    }
                }
                chTypeToProductSubgroup.setBusinessUnit(businessUnit);
            }
            complaintHandlingDAO.saveUpdateChTypeToProductSubgroup(chTypeToProductSubgroupList);
            List<ChTypeToProductSubgroupDTO> updatedChTypeToProductSubgroupList = complaintHandlingDAO.getChTypeToProductSubgroupList(
                chTypeToProductSubgroupList.get(0).getChType(), productSubgroupList, businessUnitList);
            response.setChTypeToProductSubgroupList(updatedChTypeToProductSubgroupList);    
        } else {
            response.setMessage("PLEASE_ENTER_VALID_PRODUCT_SUB_GROUP_BEFORE_CONTINUING");
        }

        return response;
    }

    public BaseDTO deleteChTypeToProductSubgroup(ChTypeToProductSubgroupDeleteRequestDTO request) {
        complaintHandlingDAO.deleteChTypeToProductSubgroup(request.getChTypeToProductSubgroup());
        return new BaseDTO();
    }

    public ChTypeToProcessReportTypeListResponseDTO getChTypeToProcessReportTypeList(
            ChTypeToProcessReportTypeListRequestDTO request) {
        ChTypeToProcessReportTypeListResponseDTO response = new ChTypeToProcessReportTypeListResponseDTO();
        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChTypeRptTypeRel> chTypeRptTypeRelList = complaintHandlingDAO
                .getChTypeToProcessReportTypeList(chType, businessUnitList);
        
        response.setChTypeRptTypeRelList(chTypeRptTypeRelList);
        return response;
    }

    public ChTypeToProcessReportTypeSaveUpdateResponseDTO saveUpdateChTypeToProcessReportType(ChTypeToProcessReportTypeSaveUpdateRequestDTO request) {
        ChTypeToProcessReportTypeSaveUpdateResponseDTO response = new ChTypeToProcessReportTypeSaveUpdateResponseDTO();
        String businessUnit = request.getBusinessUnit();
        ChTypeRptTypeRel chTypeRptTypeRel = request.getChTypeRptTypeRel();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        ChProcessReport chProcessReport = complaintHandlingDAO.getChProcessReport(chTypeRptTypeRel.getChRptType(), businessUnitList);

        if(isNull(chProcessReport)) {
            response.setMessage("PLEASE_ENTER_A_VALID_PROCESS_REPORT_TYPE_BEFORE_CONTINUING");
            return response;
        }

        chTypeRptTypeRel.setBusinessUnit(businessUnit);
        chTypeRptTypeRel.setOrigBusinessUnit(chProcessReport.getBusinessUnit());
        complaintHandlingDAO.saveUpdateChTypeToProcessReportType(chTypeRptTypeRel);
        ChTypeRptTypeRel updatedChTypeRptTypeRel = complaintHandlingDAO.getChTypeRptTypeRel(chTypeRptTypeRel.getChType(), chTypeRptTypeRel.getChRptType(), businessUnit);
        response.setChTypeRptTypeRel(updatedChTypeRptTypeRel);

        return response;
    }

    public BaseDTO deleteChTypeToProcessReportType(ChTypeToProcessReportTypeDeleteRequestDTO request) {
        complaintHandlingDAO.deleteChTypeToProcessReportType(request.getChTypeRptTypeRel());
        return new BaseDTO();
    }

    public ChTypeListResponseDTO getChTypeHistory(ChTypeListRequestDTO request) {
        ChTypeListResponseDTO response = new ChTypeListResponseDTO();
        String chType = request.getChType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<ChType> chTypeList = chTypeDAO.getChTypeHistory(chType, businessUnitList);

        response.setChTypeList(chTypeList);

        return response;
    }
    
    public ChProcessToNextStatusResponseDTO createNewChApproval(ChProcessToNextStatusRequestDTO req) throws Exception{
        ChIdentification chRecord = complaintHandlingDAO.getChRecord(req.getChsn(), req.getBusinessUnit());
        ChProcessToNextStatusResponseDTO response = new ChProcessToNextStatusResponseDTO();
        List<ChAppr> approvalList = complaintHandlingDAO.getChApprovals(req.getChsn(), req.getBusinessUnit());
        boolean isUpdate = false;
        if(isNullorEmpty(req.getGroupId())){
            response.setMessage("SELECT_LOGINID_OR_APPROVAL_GRP");
            return response;
        }
        for(ChAppr chApproval : approvalList){
            if(chApproval.equals(req.getGroupId())){
                response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                return response;
            }
        }
        ChAppr chAppr = new ChAppr();
        chAppr.setChsn(req.getChsn());
        chAppr.setPresp(req.getGroupId());
        chAppr.setRevision(isNullorEmpty(req.getRevision())? chRecord.getChRev(): req.getRevision());
        if(req.getApprovalStatus()!= null){
            chAppr.setDatetimeAppr(dateUtils.getCurrentUTCDate());
            isUpdate = true;
        }
        chAppr.setApprovedby(req.getChWhoResp());
        chAppr.setApprovalStatus(req.getApprovalStatus());
        chAppr.setChApprPk(req.getChApprPk());
        chAppr.setBusinessUnit(chRecord.getBusinessUnit());
        chAppr.setAsmntOrder(req.getAsmntOrder());

        // Save approval rejection reason and comment if provided
        if(!isNullorEmpty(req.getApprRejectReason())){
            chAppr.setApprRejectReason(req.getApprRejectReason());
        }
        if(!isNullorEmpty(req.getApprRejectComment())){
            Long commentMtsn = memoService.saveMemo("CH", req.getBusinessUnit(), req.getApprRejectComment(), 0L);
            chAppr.setApprRejectCommentMtsn(commentMtsn);
        }

        //complaintHandlingDAO.saveChAppr(chAppr);

        if(req.isIsCreateApprovalGroup()){
            complaintHandlingDAO.saveChAppr(chAppr);
        }
        
        if(!isNullorEmpty(req.getApprovalStatus()) && chAppr.getApprovalStatus().equals("REJ")){
            ChAppr chApprNew = new ChAppr();
            chApprNew.setChsn(req.getChsn());
            chApprNew.setPresp(req.getGroupId());
            chApprNew.setRevision(isNullorEmpty(req.getRevision())? chRecord.getChRev() : req.getRevision());
            chApprNew.setBusinessUnit(chRecord.getBusinessUnit());
            chApprNew.setAsmntOrder(req.getAsmntOrder());
            complaintHandlingDAO.saveOrUpdate(chApprNew);
        }
        
        if(isUpdate){
            assignToNextApproval(req, chRecord, req.getBusinessUnit());
            if (isNullorEmpty(req.getApprGroup())) {
                List<String> buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
                GApprGroups gApprGroupsRecord = gApprovalGroupsDAO.getGApprovalGroups(buList, chRecord.getChWhoResp());
                if (gApprGroupsRecord != null && gApprGroupsRecord.getForceLoginidUse().equals("T")) {
                    response.setMessage("CHECK_APPROVAL_FORCE_APPROVAL");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                    response.setChRecord(chRecord);
                    return response;
                } else {
                    complaintHandlingDAO.saveChAppr(chAppr);
                    this.updateCh(chRecord, "", true, "REASSIGN");
                }
            } else if(!isNullorEmpty(req.getApprGroup())) {
                complaintHandlingDAO.saveChAppr(chAppr);
                chRecord.setChWhoResp(req.getApprGroup());
                this.updateCh(chRecord, "", true, "REASSIGN");
            }
        }
        response.setChRecord(chRecord);
        response.setIsCreateApprovalGroup(Boolean.TRUE);
        return response;
    }
    
    private void assignToNextApproval(ChProcessToNextStatusRequestDTO request, ChIdentification chRecord, String businessUnit) throws Exception {
        List<ChAppr> approvalGroups = complaintHandlingDAO.getChApprovals(request.getChsn(), request.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        ChType chTypeObj = chTypeDAO.getChType(chRecord.getChType(), chRecord.getChTypeRev(), businessUnitList);
        for(ChAppr apprList : approvalGroups){
            if(apprList.getDatetimeAppr() == null && request.getChApprPk() != apprList.getChApprPk()){
                reassignCh(null, chRecord, request.getBusinessUnit(), chTypeObj, apprList.getPresp(), "");
                break;
            }
        }
    }
    
    public CHApprovalCommentsResponseDTO saveUpdateApprovalComments (CHApprovalCommentsRequestDTO req) throws Exception {
        CHApprovalCommentsResponseDTO response = new CHApprovalCommentsResponseDTO();
        ChIdentification chRecord = null;
        chRecord = complaintHandlingDAO.getChRecord(req.getChsn(), req.getBusinessUnit());
        //date fields' timestamp gets destroyed by copyproperties
        String[] ignoredProperties = new String[]{"chDateCreat", "chDateAware", "processDateNew","processDateWc","processDateWe","processDateWa", "processDateWca", "processDateWcl"};
        BeanUtils.copyProperties(req.getChRecord(),chRecord, ignoredProperties);
        if(req.getApprovalMtsn() == null){
            Integer zero = 0;
            long mtsn = zero.longValue();
            req.setApprovalMtsn(mtsn);
        }
        chRecord.setApprovalMtsn(memoService.saveMemo("CH", req.getBusinessUnit(), req.getApprovalDescription(), new Long(0)));   //passing third param as 0 otherwise it will delete the old mtsn and legacy will not able to load memo in audit trail
        complaintHandlingDAO.updateChRecord(chRecord);
        response.setChRecord(chRecord);
        return response;
    }
    
    public BaseDTO sortApprovals (ChSortApprovalRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        List<ChAppr> chApprovalsList = req.getChApprList();
        for(ChAppr chApprRecord : chApprovalsList){
            complaintHandlingDAO.saveChAppr(chApprRecord);
        }
        return response;
    }

    private void sendReassignmentEmailForCH(ChIdentification chRecord, ChType chTypeObj, ChProcessToNextStatusRequestDTO req, boolean isProcessing) throws Exception {
        String autoAssignTo = "";
        switch (chRecord.getChStatus()) {
            case "WE":
                autoAssignTo = getConditionalAssignTo(chRecord, chTypeObj.getAutoAssignAuthorWe(), chTypeObj.getDfltApprGrpWe());
                break;
            case "WCA":
                autoAssignTo = getConditionalAssignTo(chRecord, chTypeObj.getAutoAssignAuthorWca(), chTypeObj.getDfltApprGrpWca());
                break;
            case "WCL":
                autoAssignTo = getConditionalAssignTo(chRecord, chTypeObj.getAutoAssignAuthorWcl(), chTypeObj.getDfltApprGrpWcl());
                break;
            default:
                autoAssignTo = "";
        }
        if (!isNullorEmpty(autoAssignTo)) {
            reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, autoAssignTo, "", isProcessing);
        } else {
            if (req.isIsCreateApprovalGroup()) {
                reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, req.getGroupId(), "", isProcessing);
            } else {
                String assignTo = !isNullorEmpty(chRecord.getChWhoResp()) ? 
                                chRecord.getChWhoResp() : chRecord.getChAuthor();
                reassignCh(null, chRecord, chRecord.getBusinessUnit(), chTypeObj, assignTo, "", isProcessing);
            }
        }
    }

    public ValidateSerialAllotmentResponseDTO validateSerialAllotment(ChBaseDTO req){
        ValidateSerialAllotmentResponseDTO res = new ValidateSerialAllotmentResponseDTO();
        List<ChSerialMaster> chSerialMasterList = complaintHandlingDAO.getChSerialMasters(req.getChsn(), req.getBusinessUnit());
        List<String> totalSerialList = new ArrayList<>();
        for(ChSerialMaster obj : chSerialMasterList){
            totalSerialList.add(obj.getSn());
        }

        List<ChSerialProduct> chSerailAssignedList = complaintHandlingDAO.getChSerialProductListForValidation(req.getChsn(), req.getBusinessUnit());
        Set<String> set = new HashSet<String>();
        for(ChSerialProduct obj: chSerailAssignedList){
            set.add(obj.getSn());
        }
        int unassignedNumbers = 0;
        res.setUnassignedSerialNums(0);
        if(totalSerialList.size() > set.size()){
            unassignedNumbers = totalSerialList.size() - set.size();
            res.setUnassignedSerialNums(unassignedNumbers);
            res.setAvaliableSerialNums(totalSerialList.size());
            res.setMessage("Unassigned serial numbers found");
        }
        return res;
    }

    public void deleteChTypeReportTypeRelRecords(String chRptType, List<String> businessUnitList) {
        List<ChTypeRptTypeRel> chTypeRptTypeRelList = utilDAO.getRelationData(businessUnitList, chRptType, "chRptType", ChTypeRptTypeRel.class);
        complaintHandlingDAO.deleteObjects(chTypeRptTypeRelList);
    }

    public boolean checkPopupDataNeeded(ChType chTypeObj, ComplaintHandlingStatus originalStatus, long moduleSn, String businessUnit,
                                        int chLetterCnt) {
        boolean popUpDataNeededToCheck = false;
        switch (originalStatus) {
            case NEW:
                popUpDataNeededToCheck = "T".equals(chTypeObj.getFrcCmpltCompPop()) ? true : false;
                break;
            case WE:
                popUpDataNeededToCheck = "T".equals(chTypeObj.getFrcCmpltEvalPop()) ? true : false;
                break;
            case WCA:
                popUpDataNeededToCheck = "T".equals(chTypeObj.getFrcCmpltCaPop()) ? true : false;
                break;
            case WCL:
                popUpDataNeededToCheck = "T".equals(chTypeObj.getFrcCmpltClsPop()) ? true : false;
                break;
        }
        if (popUpDataNeededToCheck) {
            return !checkAllDataPopulatedForPopup(moduleSn, businessUnit, chLetterCnt);
        } else {
            return false;
        }
    }

    public boolean checkAllDataPopulatedForPopup(long moduleSn, String businessUnit,int chLetterCnt) {
        List<CH5WhyPopup> popUpData = codeMaintenanceUtilDAO.get5WhyPopupData(moduleSn, CH5WhyPopup.class, businessUnit, "chsn");
        List<Long> allMtsns = popUpData.
        stream().map(rec -> rec.getWhy1Mtsn()).collect(Collectors.toList());
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy2Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy3Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy4Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy5Mtsn()).collect(Collectors.toList()));

        if (allMtsns.size() < chLetterCnt * 5) {
            return false;
        }
        return !codeMaintenanceUtilService.checkAnyMemoNullOrEmpty(allMtsns, businessUnit, "CH");
    }
}
