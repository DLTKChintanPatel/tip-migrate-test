// LINT_TAG B75C100A6331D2355EF78E7CF619E6BE07D60398FF1A0D7B8E9F75A81D70C834
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GStandardTextDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemClauseDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineShipmentDAO;
import com.tiptech.tipqadatamodel.dao.RiReceiverClauseDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiResultDAO;
import com.tiptech.tipqadatamodel.dao.RiSerialsDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SrPnCertDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiReceiverClause;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.facade.CriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.RiCommCritIntfc;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordListDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.SupplierStatusDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.DefectCodeDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignSiRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignSiResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.SiInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.SiInitiateResponseDTO;
import com.tiptech.tipqaservices.dto.SiInspectionSaveCritDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import com.tiptech.tipqaservices.dto.SiPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SiRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.SiRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.SiSerialDTO;
import com.tiptech.tipqaservices.dto.SiSerialNumberSaveDTO;
import com.tiptech.tipqaservices.dto.SiStdLinesRequestDTO;
import com.tiptech.tipqaservices.dto.SiStdLinesResponseDTO;
import com.tiptech.tipqaservices.dto.helper.DTOHelper;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.CalculationHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqaservices.util.DebugUtility;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */

@Service(value = "SourceInspectionService")
@Scope("singleton")
public class SourceInspectionService {

    final static Logger logger = LogManager.getLogger(SourceInspectionService.class);
    
    @Autowired
    private RiRecordDAO riRecordDAO;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private RiPoLineItemDAO riPoLineItemDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private UserService userService;
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private EmailService emailService;

    @Autowired
    private CriteriaDAO criteriaDAO;

    @Autowired
    private RiPoLineItemClauseDAO riPoLineItemClauseDAO;

    @Autowired
    private SrPnCertDAO srPnCertDAO;

    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;

    @Autowired
    private TransactionDAO transactionDAO;

    @Autowired
    private RiSerialsDAO riSerialsDAO;

    @Autowired
    private RiReceiverClauseDAO riReceiverClauseDAO;

    @Autowired
    private RiResultDAO riResultDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired 
    private ReceivingDAO receivingDAO;
    
    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private MemoService memoService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private SnProcService snProcService;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private ToolUsageService toolUsageService;

    @Autowired
    private QueryService queryService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ExportLicenseService exportLicenseSvc;    
    
    @Autowired
    private RiPoLineShipmentDAO riPoLineShipmentDAO;
    
    @Autowired
    private GStandardTextDAO gStandardTextDAO;
    
    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDao;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private DMDocumentService dmDocumentService;
    
    private void specialHandlingJoins(QueryOptionsDTO qOptions) {
//        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();

        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
//                case "SHAND_SPECIFIC_CRIT":
//                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN AM_RESULT ")) {
//                        String join = "LEFT JOIN AM_RESULT ON AM_RESULT.AMSN = AM_RECORD.AMSN AND AM_RESULT.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT";
//                        joins.add(join);
//                    }
//                    break;
                default:
                    break;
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
//            List<String> arrList = new ArrayList<>();
//            String key;
            switch(crit) {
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
    
    public SiListResponseDTO querySiList(QueryRequestDTO request) throws Throwable {
        SiListResponseDTO response = new SiListResponseDTO();
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions()); 
        
        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }
        List<RiRecordListDTO> tempSiResults = riRecordDAO.querySiRecords(request.getSupplierSiteCodeMap(), userInfo.getBusinessUnit(), userInfo.getMasterBusinessUnit(), qOptions, userInfo.isActivateSupplierBySiteCode());
        List<RiRecordListDTO> siResults = new ArrayList<>();
                        
        for(RiRecordListDTO results : tempSiResults){
            if (!exportLicenseSvc.exportRestricted(results.getPartNumber(), "", Boolean.TRUE)) {
                siResults.add(results);
            }
        }
        
        //Set RiPwadmin object for SI in response
        RiPwadmin riPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), RiPwadmin.class);
        //get RiSetup 
        RiSetup riSetup = riSetupDAO.getSiConfig(userInfo.getBusinessUnit());
        response.setRiPwadmin(riPwadmin);
        response.setRiSetup(riSetup);
        response.setSiRecords(siResults);
        return response;
    }

    public SiCreateBeginResponseDTO getSiconfig(SiCreateBeginRequestDTO request) throws Exception {
        SiCreateBeginResponseDTO response = new SiCreateBeginResponseDTO();
        response.setRiSetup(riSetupDAO.getSiConfig(request.getBusinessUnit()));
        return response;
    }

    public SiCreateResponseDTO SiCreate(SiCreateRequestDTO request) throws Exception {
        SiCreateResponseDTO response = new SiCreateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        //get RI Setup
        RiSetup siConfig = riSetupDAO.getSiConfig(request.getBusinessUnit());
        //get supplier status
        String supplierStatus = null;
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        if(!"T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
            request.setSiteCode(userInfo.getDefaultSiteCode());
        }
        List<SupplierStatusDTO> status = supplierStatusCodesDao.getStatusBySupplier(request.getSupplier(), request.getSiteCode(), request.getBusinessUnit(), businessUnits);
        if(!isNull(status) && !status.isEmpty()){
            SupplierStatusDTO supplierDetail = status.get(0);
            supplierStatus = supplierDetail.getNewStatus();
        }

        ResultAndMessage resultPair = validationService.validatePart(request.getPartNumber(), request.getBusinessUnit(), ValidationType.Lookup);
        if(resultPair != null && !resultPair.isSuccessful) {
            response.setMessage("ENTER_VALID_PART_NUMBER");
            response.setIsSuccess(false);
            return response;
        }

        if ("T".equals(siConfig.getAppliesToSiPoNumber())) {
            ValidationType validationType = ValidationType.fromString(siConfig.getPoNumberValidate());
            String usePoLine = ("F".equals(siConfig.getReqPoLineNumSi())) ? "F" : "T";
            resultPair = validationService.validatePO(request.getPoNumber(), request.getLineNumber(), request.getReleaseNum(), request.getBusinessUnit(), usePoLine, validationType, false);
            if(resultPair != null && !resultPair.isSuccessful) {
                response.setMessage("PO_SET_VALID_REQUIRED");
                response.setIsSuccess(false);
                return response;
            }
        }

        Set<String> warnSet = new HashSet<>();
        if(org.apache.maven.shared.utils.StringUtils.isNotEmpty(siConfig.getSrStatusNotify())) {
            warnSet.add(siConfig.getSrStatusNotify());
        }
        if(org.apache.maven.shared.utils.StringUtils.isNotEmpty(siConfig.getSrStatusNotify2())) {
            warnSet.add(siConfig.getSrStatusNotify2());
        }
        if(org.apache.maven.shared.utils.StringUtils.isNotEmpty(siConfig.getSrStatusNotify3())) {
            warnSet.add(siConfig.getSrStatusNotify3());
        }

        Set<String> errSet = new HashSet<>();
        if(org.apache.maven.shared.utils.StringUtils.isNotEmpty(siConfig.getSrStatusPrevent())) {
            errSet.add(siConfig.getSrStatusPrevent());
        }
        if(org.apache.maven.shared.utils.StringUtils.isNotEmpty(siConfig.getSrStatusPrevent2())) {
            errSet.add(siConfig.getSrStatusPrevent2());
        }
        if(org.apache.maven.shared.utils.StringUtils.isNotEmpty(siConfig.getSrStatusPrevent3())) {
            errSet.add(siConfig.getSrStatusPrevent3());
        }

        if(!StringHelper.isNullorEmpty(supplierStatus) && (!warnSet.isEmpty() || !errSet.isEmpty())) {
            if (errSet.contains(supplierStatus)) {
                StringBuilder sb = new StringBuilder(121);
                sb.append(PropertyUtil.getString("SUPPLIER_STATUS_IS_CURRENTLY_X").replace("%1%", supplierStatus))
                        .append(" ")
                        .append(PropertyUtil.getString("INSPECTION_IS_NOT_ALLOWED"));
                if(siConfig.getDfltContact1() != null && !siConfig.getDfltContact1().isEmpty()) {
                    sb.append(("\n"));
                    sb.append(siConfig.getDfltContact1());
                }
                if(siConfig.getDfltContact2() != null && !siConfig.getDfltContact2().isEmpty()) {
                    sb.append(("\n"));
                    sb.append(siConfig.getDfltContact2());
                }
                response.setMessage(sb.toString());
                response.setIsSuccess(false);
            } else if (warnSet.contains(supplierStatus) && !request.isOverrideWarn()) {
                response.setMessage("SUPPLIER_STATUS_WARN");
                response.setSupplierStatus(supplierStatus);
                response.setIsSuccess(false);
            } else {
                response.setIsSuccess(true);
            }
        } else {
            response.setIsSuccess(true);
        }

        if(response.isIsSuccess()) {
            RiRecord siRecord = new RiRecord();
            BeanUtils.copyProperties(request, siRecord);
            Date now = dateUtils.getCurrentUTCDate();
            GItemMaster itemMaster = itemDAO.getItemMaster(siRecord.getPartNumber(), businessUnits);
            if(itemMaster != null) {
                siRecord.setPartGroup(itemMaster.getPartGroup());
            }
            siRecord.setRStatus("A");
            siRecord.setFromHost("F");
            siRecord.setInspStatus("W");
            siRecord.setInspOrigin("S");
            siRecord.setAttachmentGrp(0);
            siRecord.setReinspect("F");
            siRecord.setUsedInZ14Samp("F");
            siRecord.setUsedInAutoSamp("F");
            siRecord.setAutoReceiver("F");
            siRecord.setRevision(0);
            siRecord.setIsKeyDataModified("F");
            siRecord.setHasInspectorAttach("F");
            siRecord.setIsLotControlled(isNullorEmpty(siRecord.getIsLotControlled()) ? "F" : siRecord.getIsLotControlled());
            siRecord.setPurchDetailViewed("F");
            siRecord.setPurchAttachmentGrp(0);
            siRecord.setSerializedDateCd("F");
            siRecord.setIsLotSerial("F");
            siRecord.setUsedIn1916Samp("F");
            siRecord.setInspRequired("T");
            siRecord.setQtyOpen(request.getLotQty());
            siRecord.setQtyAccepted(BigDecimal.ZERO);
            siRecord.setQtyRejected(BigDecimal.ZERO);
            siRecord.setQtyScrap(BigDecimal.ZERO);
            siRecord.setQtyMrb(BigDecimal.ZERO);
            siRecord.setIitype("O");
            siRecord.setTimeSpent(0L);
            siRecord.setSrcDateInserted(now);
            siRecord.setSrcTotalQtyRcvd(BigDecimal.ZERO);
            siRecord.setSrcFullyReceived("F");
            siRecord.setDateModified(now);
            siRecord.setDateCreated(now);
            siRecord.setQtyDestroyed(BigDecimal.ZERO);
            siRecord.setOrigLotQty(BigDecimal.ZERO);
            if ( siRecord.getIsSerialized() == null ) {
                siRecord.setIsSerialized("F");
            }

            boolean isSuccess = riRecordDAO.createSIRecord(siRecord);
            if (isSuccess) {
                BeanUtils.copyProperties(siRecord, response);
            }
            response.setIsSuccess(isSuccess);

            emailService.createEmailRecord(null, siRecord.getReceiverNum(), "RI", request.getWhoResp(), "NEW",
                    siRecord.getWhoModified(), siRecord.getBusinessUnit(), siRecord.getPartNumber(), null,
                    null, siRecord.getRisn(), 0, null, siRecord.getDueDate(),
                    null, null, false, false, "", "", "", null, null, null);
        }
        
        return response;
    }

    public SiRecordsResponseDTO getSIRecord(SiRecordsRequestDTO request) throws Exception {
        SiRecordsResponseDTO response = new SiRecordsResponseDTO();
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        RiPoLineItem siRecord = riPoLineItemDAO.getSiRecordsForPO(businessUnits, request.getPoNumber(),
                request.getPoLine(), request.getReqPoLineNumSi(), request.getReleaseNum());
        
        if(siRecord == null){
            response.setMessage("PART_NOT_FOUND");
            return response;
        }
        
        
        if (siRecord != null && siRecord.getPartNumber() != null) {
            GItemMaster siItem = itemDAO.getItemMaster(siRecord.getPartNumber(), businessUnits);
            response.setSiPartRecord(siItem);
        }
        List<RiRecord> SiResults = riRecordDAO.getSiRecordsbyPo(request.getPoNumber(), request.getBusinessUnit());
        
        int createdQty = 0;
        for(RiRecord siRecordList : SiResults){
            createdQty = createdQty + (siRecordList.getLotQty().intValue());
        }
        List<RiPoLineShipment> shipments = riPoLineShipmentDAO.getSiShipmentsForPO(request.getBusinessUnit(), request.getPoNumber(), request.getPoLine(), request.getReleaseNum());

        response.setSiRecord(siRecord);
        response.setShipmentList(shipments);
        response.setCreatedQty(createdQty);
        return response;
    }

    public SiIdentificationResponseDTO getSiIdentification(SiIdentificationRequestDTO request) throws Exception {
        SiIdentificationResponseDTO response = new SiIdentificationResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        GItemMaster siItem = itemDAO.getItemMaster(request.getPartNumber(), businessUnits);
        RiRecord siRecord = riRecordDAO.getSiRecordByRisn(request.getRisn(), request.getBusinessUnit(), request.getSupplier());
        RiSetup siConfig = riSetupDAO.getSiConfig(request.getBusinessUnit());
        RiPwadmin riPwAdmin = securityDAO.getPwadmin(request.getSecurityGroups(), request.getBusinessUnit(), RiPwadmin.class);

        if ("S".equals(request.getInspStatus()) || "C".equals(request.getInspStatus())) {

            //don't try to lock completed inspection.  
//            IpRecord ipRecord = inspectionDAO.getIpRecord(
//                    inspectionListingRequestDTO.getBusinessUnit(),
//                    inspectionListingRequestDTO.getIpsn());
//
//            ipTypeDBObj = inspectionDAO.getIpType(
//                    ipRecord.getTypeCode(),
//                    ipRecord.getTypeRev(),
//                    ipRecord.getBusinessUnit());
            boolean recordLockOk = true;
            String errorMessage = "";

            if (request.isLockRecord() && (!"C".equals(siRecord.getInspStatus())
                    || (riPwAdmin != null && "T".equals(riPwAdmin.getEditClosedInsp()) && "C".equals(siRecord.getInspStatus())))) {
                RecordLockingResponseDTO recordLockingResponseDTO
                        = recordLockingService.lockRecord(
                                request.getRisn(),
                                "RI",
                                request.getWhoModified(),
                                request.getBusinessUnit(), false);

                recordLockOk = recordLockingResponseDTO.isSuccess();
                if (!recordLockOk) {
                    errorMessage = recordLockingResponseDTO.getMessage();
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }

            if (errorMessage != "") {
                response.setMessage(response.getMessage() + ". " + errorMessage);
            }
//            BeanUtils.copyProperties(response, siRecord);
            //    inspectionResponseDTO.setIpType(ipRecord.getIptype()); //ipRecord iptype is all lower case and doesn't copy. 
            //If ipTypeDBObj == null return error. 
            //    inspectionResponseDTO.setIpTypeObj(ipTypeDBObj);

            //    IpSetup ipSetup = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
            //   inspectionResponseDTO.setIpSetup(ipSetup);
            response = getInspectionRecord(response, request, siConfig);
        }

        List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(request.getWhoModified(), request.getBusinessUnit());

        response.setgSkillsToEmpList(gSkillsToEmpList);

        List<GDefectCodes> gDefectCodeList = inspectionDAO.getSiDefectCodeList(businessUnits);

        List<DefectCodeDTO> defectCodeDTOList = new ArrayList();
        for (GDefectCodes dto : gDefectCodeList) {
            DefectCodeDTO defectCodeDTO = new DefectCodeDTO(dto);
//            DefectCodeDTO defectCodeDTO = new DefectCodeDTO();
//            defectCodeDTO.setBusinessUnit(dto.getBusinessUnit());
//            defectCodeDTO.setDefectCode(dto.getDefectCode());
//            defectCodeDTO.setDefLongDesc(dto.getDefLongDesc());
            defectCodeDTOList.add(defectCodeDTO);
        }
        response.setDefectCodeList(defectCodeDTOList);
        
        //get supplier status
        List<SupplierStatusDTO> status = supplierStatusCodesDao.getStatusBySupplier(request.getSupplier(), request.getSiteCode(), request.getBusinessUnit(), businessUnits);
        if(!status.isEmpty()) {
        SupplierStatusDTO supplierStatus = status.get(0);
        response.setSupplierStatus(supplierStatus);
        }
        
        String allowRiUseCriteriaStatus = request.getAllowRiUseCriteriaStatus();
        List<GOperationStatus> gOperationStatusList = inspectionDAO.getGOperationStatusForRI(businessUnits, allowRiUseCriteriaStatus);
        if(siRecord.getRisn() != 0){  
            response.setRisn(siRecord.getRisn());
        }
        response.setgOperationStatusList(gOperationStatusList);
        response.setBusinessUnit(request.getBusinessUnit());
        response.setWhoModified(request.getWhoModified());
        response.setInspStatus(request.getInspStatus());
        response.setSupplier(request.getSupplier());
        response.setRiRecord(siRecord);
        response.setRiSetup(siConfig);
        response.setRiPwadmin(riPwAdmin);
        response.setSiPartRecord(siItem);
        return response;
    }

    public SiIdentificationResponseDTO getInspectionRecord(SiIdentificationResponseDTO response, SiIdentificationRequestDTO request, RiSetup riSetup) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        if (response.getPartGroup() == null || response.getCommRefNum() == null) {
            GItemMaster gItemMaster = itemDAO.getItemMaster(request.getPartNumber(), businessUnits);

            if (StringUtils.isEmpty(response.getPartGroup()) && gItemMaster != null) {
                response.setPartGroup(gItemMaster.getPartGroup());
            }

            if (StringUtils.isEmpty(response.getCommRefNum()) && gItemMaster != null) {
                response.setCommRefNum(gItemMaster.getCommRefNum());
            }
            if (gItemMaster != null) {
                response.setPartDesc(gItemMaster.getPartDesc());
            }
        }

        // loading serial numbers
        List<RiTransact> siTransactionList = transactionDAO.getRiTransactionList(request.getBusinessUnit(), request.getRisn());
        for (RiTransact riTransact : siTransactionList) {
            SiSerialDTO serialDTO = new SiSerialDTO();
            serialDTO.setDateTransact(riTransact.getDateTransact());
            serialDTO.setRiTransactSn(riTransact.getRiTransactSn());
            serialDTO.setMrpStatus(riTransact.getRStatus()); //TODO Need to confirm 
            serialDTO.setSerialNum(riTransact.getBeginningSn());
            serialDTO.setRiNcsn(riTransact.getRiNcsn());
            response.getSerialList().add(serialDTO);
        }

        // load existing ri criteria
        response.setLotQty(request.getLotQty());
        List<RiSrcResult> riResultList = riResultDAO.getRiSrcResultList(request.getBusinessUnit(), request.getRisn());
        response.setRisn(request.getRisn());
        List<SourceInspectionCriteriaDTO> siCriteriaDTOList = transformIpResults(riResultList, riSetup, response);
        response.setSiCriteriaDTO(siCriteriaDTOList);

        return response;
    }

    private List<SourceInspectionCriteriaDTO> transformIpResults(List<RiSrcResult> riResultList, RiSetup riSetup, SiIdentificationResponseDTO response) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaDTOList = new ArrayList();
        Long lotQty = Long.valueOf(response.getLotQty());
        // IpSetup ipSetup = inspectionResponseDTO.getIpSetup();

        for (RiSrcResult riResult : riResultList) {
            SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO = new SourceInspectionCriteriaDTO();

            BeanUtils.copyProperties(riResult, sourceInspectionCriteriaDTO);

            sourceInspectionCriteriaDTO.setPk(riResult.getRiSrcResultPk());
            sourceInspectionCriteriaDTO.setLoginID(riResult.getLoginId());
            sourceInspectionCriteriaDTO.setCritSn(riResult.getCritSn());

            sourceInspectionCriteriaDTO.setAttachmentGrp(riResult.getInstAttachmentGrp());

            // get Memo Text
            if (!isNull(sourceInspectionCriteriaDTO.getResultMtsn()) && sourceInspectionCriteriaDTO.getResultMtsn() != 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("RI");
                memoRequestDTO.setrStatus("A");

                memoRequestDTO.setMtsn(sourceInspectionCriteriaDTO.getResultMtsn());
                sourceInspectionCriteriaDTO.setResult(memoService.getMemoText(memoRequestDTO, sourceInspectionCriteriaDTO.getBusinessUnit(), false).getText());
            } else {
                sourceInspectionCriteriaDTO.setResult("");
            }

            // load existing si criteria
            if ("X".equals(riResult.getCritType())) {
                sourceInspectionCriteriaDTO.setBlankInstructionsMTSN(riResult.getBlankInstMtsn());
                sourceInspectionCriteriaDTO.setMeasurementRequired(false);

                if (StringUtils.isEmpty(riResult.getBlankCritDesc())) {
                    sourceInspectionCriteriaDTO.setCritDesc("INFO");
                } else {
                    sourceInspectionCriteriaDTO.setBlankCritDesc(riResult.getBlankCritDesc());
                    sourceInspectionCriteriaDTO.setCritDesc(riResult.getBlankCritDesc());
                }
                //JPC 3/11/16 Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
                sourceInspectionCriteriaDTO.setToleranceType("T");
                // load existing ip criteria
            } else if ("S".equals(riResult.getCritType()) || "D".equals(riResult.getCritType())) {

                //if (!"T".equalsIgnoreCase(riSetup.getReqCritApproval()) || "D".equals(riResult.getCritType())) {
                CriteriaIntfc riCriteria = inspectionDAO.getSiCriteria(riResult.getCritSn(), riResult.getCritRev(), riResult.getOriginatingBusinessUnit());
                //}

                sourceInspectionCriteriaDTO.setCritDesc(riCriteria.getCritDesc());
                sourceInspectionCriteriaDTO.setInstructionsMTSN(riCriteria.getInstMtsn());
                sourceInspectionCriteriaDTO.setSpecMin(riCriteria.getSpecMin());
                sourceInspectionCriteriaDTO.setTarget(riCriteria.getTarget());
                sourceInspectionCriteriaDTO.setSpecMax(riCriteria.getSpecMax());
                sourceInspectionCriteriaDTO.setMeasurementRequired(riCriteria.getMeasurementReq().equals("T"));
                sourceInspectionCriteriaDTO.setToleranceType(riCriteria.getToleranceType());
                sourceInspectionCriteriaDTO.setMeasurementType(riCriteria.getMeasurementType());
                sourceInspectionCriteriaDTO.setPreloadQtyType(riCriteria.getPreloadQtyType());
                sourceInspectionCriteriaDTO.setNumberRowsPerPiece(riCriteria.getNumberRowsPerPiece());
                sourceInspectionCriteriaDTO.setAttachmentGrpViewable(riCriteria.getAttachmentGrpViewable());
                //sourceInspectionCriteriaDTO.setPrvntIfPriorCritIncmp(riCriteria.getPrvntIfPriorCritIncmp());
                sourceInspectionCriteriaDTO.setToolNumbersRequired(riCriteria.getToolNumbersRequired());
                sourceInspectionCriteriaDTO.setMinimumNumberToolsRequired(riCriteria.getMinimumNumberToolsRequired());
//                sourceInspectionCriteriaDTO.setMinDecimalPrecision(riCriteria.getMinimumDecimalPrecision());
                sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
                sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
                sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
                sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
                //Use sample size from ip_result, don't recalculate.
                //BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), new Long(lotQty.longValue()));
                sourceInspectionCriteriaDTO.setSampleSize((riResult.getSampleSize() != null) ? riResult.getSampleSize().longValue(): 0L);
                if ("S".equals(riResult.getCritType())) {
                    sourceInspectionCriteriaDTO.setPeriodType(riCriteria.getPeriodType());
                }

            } else {  //Common Criteria. 
                RiCommCritIntfc riCommCrit = null;  //JPC 4/4/16 ID#32281 If criteria approval is enabled then pull criteria info from history.
                if (!"T".equalsIgnoreCase(riSetup.getReqCritApproval())) {
                    riCommCrit = inspectionDAO.getSiCommCriteria(riResult.getCritCode(), riResult.getCritRev(), riResult.getOriginatingBusinessUnit(), false);
                }

                if (riCommCrit == null) {
                    riCommCrit = inspectionDAO.getSiCommCriteria(riResult.getCritCode(), riResult.getCritRev(), riResult.getOriginatingBusinessUnit(), true);
                }

                if (riCommCrit != null) {
                    sourceInspectionCriteriaDTO.setCritDesc(riCommCrit.getCritDesc());
                    sourceInspectionCriteriaDTO.setInstructionsMTSN(riCommCrit.getInstMtsn());
                    sourceInspectionCriteriaDTO.setSpecMin(riCommCrit.getSpecMin());
                    sourceInspectionCriteriaDTO.setTarget(riCommCrit.getTarget());
                    sourceInspectionCriteriaDTO.setSpecMax(riCommCrit.getSpecMax());
                    sourceInspectionCriteriaDTO.setMeasurementRequired(riCommCrit.getMeasurementReq().equals("T"));
                    sourceInspectionCriteriaDTO.setToleranceType(riCommCrit.getToleranceType());
                    sourceInspectionCriteriaDTO.setMeasurementType(riCommCrit.getMeasurementType());
                    sourceInspectionCriteriaDTO.setPreloadQtyType(riCommCrit.getPreloadQtyType());
                    sourceInspectionCriteriaDTO.setNumberRowsPerPiece(riCommCrit.getNumberRowsPerPiece());
                    sourceInspectionCriteriaDTO.setAttachmentGrpViewable(riCommCrit.getAttachmentGrpViewable());
                    //sourceInspectionCriteriaDTO.setPrvntIfPriorCritIncmp(riCommCrit.getPrvntIfPriorCritIncmp());
                    sourceInspectionCriteriaDTO.setToolNumbersRequired(riCommCrit.getToolNumbersRequired());
                    sourceInspectionCriteriaDTO.setMinimumNumberToolsRequired(riCommCrit.getMinimumNumberToolsRequired());
                    sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
                    sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
                    sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
                    sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
                    //sourceInspectionCriteriaDTO.setMinimumDecimalPrecision(riCommCrit.getMinDecimalPrecision());
                    //Use sample size from ip_result, don't recalculate.
                    //BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCommCrit.getPlanCode(), ipCommCrit.getPercentQty(), new Long(lotQty.longValue()));
                    sourceInspectionCriteriaDTO.setSampleSize((riResult.getSampleSize() != null) ? riResult.getSampleSize().longValue(): 0L);
                }
            }

            sourceInspectionCriteriaDTOList.add(sourceInspectionCriteriaDTO);
        }
        // remove duplicate entries
        sourceInspectionCriteriaDTOList = removeDuplicates(sourceInspectionCriteriaDTOList);
        //Sort based on sort order. 
        sourceInspectionCriteriaDTOList = sortCriteria(sourceInspectionCriteriaDTOList);

        // Add measurements
        List<RiNumResult> riNumResultList = null;
        if (riResultList.size() > 0) {
            RiSrcResult firstRiResult = riResultList.get(0);
            riNumResultList = inspectionDAO.getRiNumResultByRISN(firstRiResult.getSrcsn(), firstRiResult.getBusinessUnit());
        }
        long rowOrder = 1;
        List<SourceInspectionCriteriaDTO> criteriaAndMeasurementCombinedList = new ArrayList();
        for (SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO : sourceInspectionCriteriaDTOList) {
            boolean measurementWasFound = false;
            for (RiNumResult riNumResult : riNumResultList) {
                if (sourceInspectionCriteriaDTO.getCritCode().equals(riNumResult.getCritCode())
                        && sourceInspectionCriteriaDTO.getCritSn().equals(riNumResult.getCritSn())
                        && sourceInspectionCriteriaDTO.getCritType().equals(riNumResult.getCritType())) {
                    measurementWasFound = true;
                    SourceInspectionCriteriaDTO inspectionCriteriaWithMeasurementDTO = new SourceInspectionCriteriaDTO();
                    PropertyHelper.copyProperties(sourceInspectionCriteriaDTO, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames(sourceInspectionCriteriaDTO));
                    PropertyHelper.copyProperties(riNumResult, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames(riNumResult));
                    inspectionCriteriaWithMeasurementDTO.setSerialNumber(riNumResult.getSerialNum());

//                    inspectionCriteriaWithMeasurementDTO.setRowOrder(ipNumResult.getDisplayNumber() == null ? rowOrder :ipNumResult.getDisplayNumber());
                    inspectionCriteriaWithMeasurementDTO.setRowOrder(rowOrder++);
                    criteriaAndMeasurementCombinedList.add(inspectionCriteriaWithMeasurementDTO);
                }
            }
            if (!measurementWasFound) {
                sourceInspectionCriteriaDTO.setRowOrder(rowOrder++);
                long sampleSize = sourceInspectionCriteriaDTO.getSampleSize() == 0 ? 1 : sourceInspectionCriteriaDTO.getSampleSize();
                List<String> serials = new ArrayList();
                if ("T".equalsIgnoreCase(riSetup.getRequireSerialMeasurements())
                        && (response.getSerialList().size() == 1
                        || ((response.getSerialList().size() > 1) && (lotQty.compareTo(sampleSize) == 0)))) {
                    for (SiSerialDTO sn : response.getSerialList()) {
                        serials.add(sn.getSerialNum());
                    }
                }
                Collections.sort(serials);
                List<SiInspectionSaveCritDTO> inspSaveCritDTO = generateRequiredMeasurementRows(sourceInspectionCriteriaDTO, serials, response.getRisn());
                if (inspSaveCritDTO != null && inspSaveCritDTO.size() > 0) {
                    criteriaAndMeasurementCombinedList.addAll(inspSaveCritDTO);
                } else {
                    //Nothing was added to the list. Decrement rowOrder back to previous value.
                    rowOrder--;
                }
            }
        }
        //  return sourceInspectionCriteriaDTOList;
        return criteriaAndMeasurementCombinedList;
    }

//        private List<InspectionSaveCritDTO> generateRequiredMeasurementRows(
//            SourceInspectionCriteriaDTO inputInspectionCriteriaDTO, 
//            List<String> serialsList, long risn) throws Exception {
//        //Loop based on number of samples. 
//        /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has 
//         one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number   
//         1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
//         2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
//         3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.            
//         4) IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field. 
//         */
//        long numRows = 1;
//        long displayNum = ((inputInspectionCriteriaDTO.getRowOrder() == 0) ? 1 : inputInspectionCriteriaDTO.getRowOrder());
//        long sampleSize = ((inputInspectionCriteriaDTO.getSampleSize() == 0) ? 1 : inputInspectionCriteriaDTO.getSampleSize());
//        
//        boolean fillSerialNumber = ((serialsList != null && serialsList.size() > 0) ? true : false);
//        String serialnum = "";
//
//        List<InspectionSaveCritDTO> critList = new ArrayList();
//        InspectionCriteriaDTO dto = new InspectionCriteriaDTO();
//        BeanUtils.copyProperties(dto, inputInspectionCriteriaDTO);
//        IpNumResult ipNumResult = null;
//        switch (inputInspectionCriteriaDTO.getPreloadQtyType()) {
//            case "1":
//                //Per jmw there "1" can't work in WEB serialized, because we need the correlation between Serials and pass/fail. See above comment. 
//                if (serialsList != null && serialsList.size() > 0) {
//                    //Let case "M" run instead. 
//                } else {
//                    ipNumResult = AppendMeasurement(dto, ipNumResult, serialnum, risn, 0, displayNum++);
//                    critList.add(mergeBackIpNumResult(dto,ipNumResult));
//                    break;
//                }
//            case "M":
//                numRows = sampleSize;
//                for (int i = 1; i <= numRows; i++) {
//                    if (fillSerialNumber) {
//                        if ((i-1) >= serialsList.size()){
//                            serialnum = "";
//                        } else {
//                            serialnum = serialsList.get(i-1);
//                        }
//                    }                        
//                    ipNumResult = AppendMeasurement(dto, ipNumResult, serialnum, risn, i, displayNum++);
//                    critList.add(mergeBackIpNumResult(dto,ipNumResult));
//                }
//                break;
//            case "S":
//                numRows = dto.getNumberRowsPerPiece() == 0 ? 1 : dto.getNumberRowsPerPiece();
//                for (int i = 1; i <= sampleSize; i++) {
//                    if (fillSerialNumber) {
//                        if ((i-1) >= serialsList.size()){
//                            serialnum = "";
//                        } else {
//                            serialnum = serialsList.get(i-1);
//                        }
//                    }                         
//                    for (int j = 1; j <= numRows; j++) {
//                        ipNumResult = AppendMeasurement(dto, ipNumResult, serialnum, risn, i, displayNum++);
//                        critList.add(mergeBackIpNumResult(dto,ipNumResult));
//                    }
//                }
//                break;
//            default:
//                break;
//        }
//        return critList;
//    }
    public SiInitiateResponseDTO SiCritInitiate(SiInitiateRequestDTO request) throws Exception {
        SiInitiateResponseDTO response = new SiInitiateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        RiSetup siConfig = riSetupDAO.getSiConfig(request.getBusinessUnit());
        SrPnCert srPnCert = srPnCertDAO.getRecordByPN(request.getBusinessUnit(), request.getPartNumber(), request.getSupplier(), request.getSiteCode());
        GVendorSurvey supplierRecord = gVendorSurveyDAO.getSupplierRecord(request.getBusinessUnit(), request.getSupplier(), request.getSiteCode());

        if ("F".equals(siConfig.getIgnoreCritCert()) && !isNull(srPnCert)) {
            this.checkSuppPNCert(siConfig, srPnCert, supplierRecord, request);
        }

        if ("W".equals(request.getInspStatus())) {
            performInitialSaveAndUpdateResponse(response, request, siConfig);
        }

        List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(request.getWhoModified(), request.getBusinessUnit());
        response.setgSkillsToEmpList(gSkillsToEmpList);

        //TODO need to updateRelation
        List<GDefectCodes> gDefectCodeList = inspectionDAO.getSiDefectCodeList(businessUnits);

        List<DefectCodeDTO> defectCodeDTOList = new ArrayList();
        for (GDefectCodes dto : gDefectCodeList) {
            DefectCodeDTO defectCodeDTO = new DefectCodeDTO(dto);
//            defectCodeDTO.setBusinessUnit(dto.getBusinessUnit());
//            defectCodeDTO.setDefectCode(dto.getDefectCode());
//            defectCodeDTO.setDefLongDesc(dto.getDefLongDesc());
            defectCodeDTOList.add(defectCodeDTO);
        }
        response.setDefectCodeList(defectCodeDTOList);

        String allowRiUseCriteriaStatus = request.getAllowRiUseCriteriaStatus();
        List<GOperationStatus> gOperationStatusList = inspectionDAO.getGOperationStatusForRI(businessUnits, allowRiUseCriteriaStatus);
        //get supplier status
        List<SupplierStatusDTO> status = supplierStatusCodesDao.getStatusBySupplier(request.getSupplier(), request.getSiteCode(), request.getBusinessUnit(), businessUnits);
        if(!status.isEmpty()) {
        SupplierStatusDTO supplierStatus = status.get(0);
        response.setSupplierStatus(supplierStatus);
        }
        response.setgOperationStatusList(gOperationStatusList);
        response.setBusinessUnit(request.getBusinessUnit());
        response.setWhoModified(request.getWhoModified());
        response.setInspStatus(response.getRiRecord().getInspStatus());
        response.setSupplier(request.getSupplier());
//        
//        //JPC 8/18/16 ID#33332 IP Record Tools. 
//        List<IpToolUsageDTO> toolUsageList = ipToolUsageDAO.getIpToolUsage(inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getIpsn());
//        inspectionResponseDTO.setIpToolUsageData(toolUsageList);
//     
        return response;
    }

    private void checkSuppPNCert(RiSetup siConfig, SrPnCert srPnCert, GVendorSurvey supplierRecord, SiInitiateRequestDTO request) {
        if (siConfig != null) {
            if ("B".equals(siConfig.getUseSupOrPnCert())) {
                if (srPnCert != null && "T".equals(srPnCert.getCertificationFlag())) {
                    request.setIsCriteriaCert("T");
                } else if (supplierRecord != null && "T".equals(supplierRecord.getCertificationFlag())) {
                    request.setIsCriteriaCert("T");
                }
            } else if ("P".equals(siConfig.getUseSupOrPnCert())&& srPnCert != null && "T".equals(srPnCert.getCertificationFlag())) {
                    request.setIsCriteriaCert("T");
            } else if ("S".equals(siConfig.getUseSupOrPnCert()) && supplierRecord != null && "T".equals(supplierRecord.getCertificationFlag())) {
                    request.setIsCriteriaCert("T");
            }
        }
    }

    public class SiCriteriaComparator implements Comparator<SourceInspectionCriteriaDTO> {

        @Override
        public int compare(SourceInspectionCriteriaDTO c1, SourceInspectionCriteriaDTO c2) {
            int result = c1.getSpecGrpOrd().compareTo(c2.getSpecGrpOrd());
            if (result == 0) {
                result = c1.getCommGrpOrd().compareTo(c2.getCommGrpOrd());
                if (result == 0) {
                    result = c1.getPgrpGrpOrd().compareTo(c2.getPgrpGrpOrd());
                }
                if (result == 0) {
                    result = c1.getClauseGrpOrd().compareTo(c2.getClauseGrpOrd());
                }
            }
            return result;
        }
    }

    private void performInitialSaveAndUpdateResponse(SiInitiateResponseDTO siInitiateResponseDTO, SiInitiateRequestDTO siInitiateRequestDTO, RiSetup riSetup) throws Exception {

        BigDecimal quantityCount = new BigDecimal(0L);
        LocalDateTime periodDate = null;
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        LocalDateTime currentDate = LocalDateTime.ofInstant(currentDBDate.toInstant(), ZoneId.systemDefault());

        createInspectionAndUpdateResponse(siInitiateResponseDTO, siInitiateRequestDTO);

        if (!siInitiateResponseDTO.getSiCriteriaDTO().isEmpty()) {

            // Updating SI Record    
            RiRecord siRecord = new RiRecord();
            BeanUtils.copyProperties(siInitiateResponseDTO.getRiRecord(), siRecord);
            siRecord.setInspStatus("S");
            siRecord.setDateModified(dateUtils.getCurrentUTCDate());
            siRecord.setRevision(siRecord.getRevision() + 1);
            siRecord.setRStatus("A");
            siRecord.setQtyRejected(BigDecimal.ZERO);
            siRecord.setQtyScrap(BigDecimal.ZERO);
            siRecord.setAuditCommentsMtsn(0L);
            siRecord.setOrigLotQty(BigDecimal.ZERO);
            siRecord.setIsTextRevised("F");
            siRecord.setCommRefNum(siInitiateResponseDTO.getCommRefNum());
            siRecord.setPartGroup(siInitiateResponseDTO.getPartGroup());
            siRecord.setInspBy(siInitiateResponseDTO.getInspBy());
            siRecord.setDateInsp(dateUtils.getCurrentUTCDate());
            siRecord.setStartedBy(siInitiateResponseDTO.getStartedBy());
            siRecord.setWhoModified(siInitiateResponseDTO.getWhoModified());
            siRecord.setIsAttachmentRevised("F");
            siRecord.setReinspect(siInitiateResponseDTO.getReinspect());
            siRecord.setWhoModified(siInitiateResponseDTO.getLoginId());
            siRecord.setIsSerialized((siInitiateResponseDTO.getIsSerialized()!=null) ? siInitiateResponseDTO.getIsSerialized() : "F");

            riRecordDAO.UpdateSIRecord(siRecord);
            BeanUtils.copyProperties(siRecord, siInitiateResponseDTO.getRiRecord());
            //mwi 6/14/2016 #32816 - lock the inspection when we create it
            String errorMessage = "";

            RecordLockingResponseDTO recordLockingResponseDTO = recordLockingService.lockRecord(
                    siRecord.getRisn(),
                    "RI",
                    siInitiateRequestDTO.getWhoModified(),
                    siInitiateRequestDTO.getBusinessUnit(), false);

            boolean recordLockOk = recordLockingResponseDTO.isSuccess();
            if (!recordLockOk) {
                errorMessage = recordLockingResponseDTO.getMessage();
                siInitiateResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
            siInitiateResponseDTO.setMessage(errorMessage);

            siInitiateResponseDTO.setRisn(siRecord.getRisn());  //Update the response with the newly created RISN. 
            
            //Generate Trace Code
            if("T".equals(riSetup.getAllowAutoGenTraceCode())){
                generateTraceCode(siInitiateResponseDTO, riSetup);
            }
            
            // Save Begin and End SN record
            for (SiSerialDTO serialDTO : siInitiateResponseDTO.getSerialList()) {
                serialDTO.setMrpStatus("O");

                RiTransact riTransact = new RiTransact();
                riTransact.setReceiverNum(siInitiateResponseDTO.getRiRecord().getReceiverNum());
                riTransact.setBusinessUnit(siInitiateResponseDTO.getRiRecord().getBusinessUnit());
                riTransact.setPartNumber(siInitiateResponseDTO.getRiRecord().getPartNumber());
                riTransact.setBeginningSn(serialDTO.getSerialNum());
                riTransact.setEndingSn(serialDTO.getSerialNum());
                riTransact.setDateTransact(dateUtils.getCurrentUTCDate());
                riTransact.setWhoResp(siInitiateRequestDTO.getWhoModified());
                riTransact.setUidConfirmed("F");
                riTransact.setTraceCode(serialDTO.getaTraceCode());
                riTransact.setManufacturer(siInitiateResponseDTO.getRiRecord().getManufacturer());
                riTransact.setRStatus("A");
                riTransact.setQtySn(siInitiateResponseDTO.getRiRecord().getLotQty());
                riTransact.setAction("O");
                riTransact.setRiTransactSn(0L);
                riTransact.setUsedInReceipt("F");
                riTransact.setUidConfirmed("F");
                //riTransact.setLotCode(lotCode); TODO need to updateRelation
                riTransact.setHostTransQty(BigDecimal.ZERO);
                riTransact.setRevision(siInitiateResponseDTO.getRiRecord().getRevision());
                //riTransact.setHostSerialLotSubKey((0));
                transactionDAO.saveSiTransact(riTransact);

                serialDTO.setRiTransactSn(riTransact.getRiTransactSn());

            }

            //Save Serials numbers 
            if ("T".equals(siInitiateResponseDTO.getIsSerialized())) {
                for (String serial : siInitiateRequestDTO.getSerials()) {
                    RiSerial riSerial = new RiSerial();
                    riSerial.setReceiverNum(siInitiateResponseDTO.getRiRecord().getReceiverNum());
                    riSerial.setPartNumber(siInitiateResponseDTO.getRiRecord().getPartNumber());
                    riSerial.setRiSerialSn(serial);
                    riSerial.setRiStatus("O");
                    riSerial.setRStatus("A");
                    riSerial.setBusinessUnit(siInitiateResponseDTO.getRiRecord().getBusinessUnit());
                    riSerialsDAO.saveSISerials(riSerial);
                }
            }

            List<SourceInspectionCriteriaDTO> critList = new ArrayList();
            long rowOrder = 1;
            // Save all criteria codes
            for (SourceInspectionCriteriaDTO dto : siInitiateResponseDTO.getSiCriteriaDTO()) {
                RiSrcResult riResult = new RiSrcResult();
                riResult = DTOHelper.riCriteriaToRiResult(riResult, dto);
                riResult.setSrcsn(siRecord.getRisn());
                riResult.setRevision(1);
                riResult.setLoginId(dto.getWhoModified());
                riResult.setRevisionDate(null);
                riResult.setInstAttachmentGrp(dto.getAttachmentGrp());
                riResult.setResultAttachmentGrp(0L);
                riResult.setRejectQty(BigDecimal.ZERO);
                riResult.setFaiComplete("F");
                riResult.setCp(BigDecimal.ZERO);
                riResult.setCpk(BigDecimal.ZERO);
                riResult.setMean(BigDecimal.ZERO);
                riResult.setStddev(BigDecimal.ZERO);
                riResult.setBlankInstMtsn(0L);
                riResult.setIsTextRevised("F");
                riResult.setResultMtsn(0L);
                riResult.setIntCritType("N");
                if(!"H".equals(riResult.getCritType())){
                    //TIPQA doesn't save hidden criteria in RI_SRC_RESULT
                    riResultDAO.saveRiResult(riResult);
                    insertRecordOnDmWhere(siRecord, riResult.getCritCode(), riResult.getInstAttachmentGrp());
                }

                if (("S".equals(riResult.getCritType()) || "H".equals(riResult.getCritType())) && (!"N".equals(dto.getPeriodType()))) {
                    Map criteriaMap = getInitialCriteria(riResult.getCritSn(), riResult.getBusinessUnit(), riResult.getCritRev());

                    CriteriaIntfc ipCriteriaIntfc = (CriteriaIntfc) criteriaMap.get("ipCriteriaIntfc");
                    if (ipCriteriaIntfc != null) {
                        if ("S".equals(ipCriteriaIntfc.getPeriodType())) {
                            if ("D".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusDays(ipCriteriaIntfc.getFrequency());
                            } else if ("W".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusWeeks(ipCriteriaIntfc.getFrequency());
                            } else if ("M".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusMonths(ipCriteriaIntfc.getFrequency());
                            } else if ("Y".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusYears(ipCriteriaIntfc.getFrequency());
                            }
                        } else if ("Q".equals(ipCriteriaIntfc.getPeriodType())) {
                            if ("P".equals(ipCriteriaIntfc.getQuantityType())) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add(siRecord.getLotQty());
                            } else if ("L".equals(ipCriteriaIntfc.getQuantityType())) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add(new BigDecimal(1L));
                                int qtyCompare = quantityCount.compareTo(ipCriteriaIntfc.getQuantity());
                                if (qtyCompare > 0) {
                                    quantityCount = new BigDecimal(0L);
                                }
                            }
                        } else if ("E".equals(ipCriteriaIntfc.getPeriodType())) {
                            int qtyCompare = ipCriteriaIntfc.getQuantity().compareTo(new BigDecimal(0L));
                            if (qtyCompare > 0) {
                                if ("P".equals(ipCriteriaIntfc.getQuantityType())) {
                                    quantityCount = ipCriteriaIntfc.getQuantityCount().add(siRecord.getLotQty());
                                } else if ("L".equals(ipCriteriaIntfc.getQuantityType())) {
                                    quantityCount = ipCriteriaIntfc.getQuantityCount().add(new BigDecimal(1L));
                                }
                            }
                        }

                        ipCriteriaIntfc.setQuantityCount(quantityCount);
                        if(periodDate != null){
                            Instant instant = periodDate.atZone(ZoneId.systemDefault()).toInstant();
                            ipCriteriaIntfc.setDateNextLoad(Date.from(instant));
                        }
                        

                        RiCriteria riCriteria = new RiCriteria();
                        BeanUtils.copyProperties(ipCriteriaIntfc,riCriteria, PropertyHelper.getNullPropertyNames(ipCriteriaIntfc));
                        //org.apache.commons.beanutils.BeanUtils.copyProperties(riCriteria, ipCriteriaIntfc);            
                        inspectionDAO.saveSiCriteria(riCriteria);
                        BeanUtils.copyProperties(ipCriteriaIntfc,dto, PropertyHelper.getNullPropertyNames(ipCriteriaIntfc));
                        //org.apache.commons.beanutils.BeanUtils.copyProperties(dto, ipCriteriaIntfc);
                    }
                }

                //Loop based on number of samples. 
                /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has 
                 one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number   
                 1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
                 2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
                 3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.    
                 4)     IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field. 
                 */
                long sampleSize = dto.getSampleSize() == 0 ? 1 : dto.getSampleSize();
                List<String> serials = new ArrayList();
                if (("T".equalsIgnoreCase(riSetup.getRequireSerialMeasurements())
                        && ("T".equals(siInitiateResponseDTO.getIsSerialized())))
                        && ((siInitiateRequestDTO.getSerials().length == 1)
                        || ((siInitiateRequestDTO.getSerials().length > 1) && (siRecord.getLotQty().compareTo(BigDecimal.valueOf(sampleSize)) == 0)))) {
                    Collections.addAll(serials, siInitiateRequestDTO.getSerials());
                    Collections.sort(serials);
                }
                //Add criteria row order
                dto.setRowOrder(rowOrder++);
                if (!"H".equals(riResult.getCritType())) {
                    //TIPQA doesn't save hidden criteria in RI_NUM_RESULT
                    critList.addAll(generateRequiredMeasurementRows(dto, serials, siInitiateRequestDTO.getRisn()));
                }
            }

            siInitiateResponseDTO.setSiCriteriaDTO(critList);
        }
    }
    
    // Auto Generation of Trace Code
    private void generateTraceCode(SiInitiateResponseDTO siInitiateResponseDTO, RiSetup riSetup)throws Exception{
            String aTraceCode;
            
            // Long Version
            if("L".equals(riSetup.getTraceCodeMethod())){
               for(int i=1; i<= siInitiateResponseDTO.getSerialList().size(); i++){
                   String sequenceNum = generateSequenceNum(i);
                   aTraceCode =  siInitiateResponseDTO.getRiRecord().getBusinessUnit().concat(siInitiateResponseDTO.getRiRecord().getReceiverNum().concat(sequenceNum));
                   siInitiateResponseDTO.getSerialList().get(i-1).setaTraceCode(aTraceCode);
                }
               
            }
            // Sort version
            if("S".equals(riSetup.getTraceCodeMethod())){
                char[] a = new char[5];
                aTraceCode = riSetup.getLastShortValueUsed();
                aTraceCode = aTraceCode.toUpperCase();
                if("".equals(aTraceCode)){
                    aTraceCode = "AAAAA";
                }else if(aTraceCode.length() > 5){
                    aTraceCode = aTraceCode.trim().substring(0, 4);
                }else{
                    aTraceCode = aTraceCode.trim();
                }
                
                    for(int i=1; i<= siInitiateResponseDTO.getSerialList().size(); i++){
                        a= aTraceCode.toCharArray();
                        if(a[4] < 'Z'){ 
                            aTraceCode = String.valueOf(a[0]) + String.valueOf(a[1]) + String.valueOf(a[2]) + String.valueOf(a[3]) +  String.valueOf(charPosition(a[4]));
                        }else if(a[3] < 'Z'){
                            aTraceCode = String.valueOf(a[0]) + String.valueOf(a[1]) + String.valueOf(a[2]) +  String.valueOf(charPosition(a[3])) + 'A';
                        }else if(a[2] < 'Z'){
                            aTraceCode =  String.valueOf(a[0]) + String.valueOf(a[1]) +  String.valueOf(charPosition(a[2])) + 'A'+ 'A';
                        }else if(a[1] < 'Z'){
                            aTraceCode =  String.valueOf(a[0]) +  String.valueOf(charPosition(a[1])) + 'A' +'A' +'A';
                        }else if(a[0] < 'Z'){
                            aTraceCode =  String.valueOf(charPosition(a[0])) + 'A' + 'A' + 'A' + 'A';
                        }
                    siInitiateResponseDTO.getSerialList().get(i-1).setaTraceCode(aTraceCode);
                }
                // updateRelation RISETUP LastShortValueUsed with the latest last traceCode.
                riSetup.setLastShortValueUsed(aTraceCode);
                riSetupDAO.updateRiSetup(riSetup);
            }
    }
    
    // Find Next char
    private char charPosition(char c){
          int temp = (int)c;
          int temp_integer = temp + 1;
          return (char)temp_integer;
    
    }
    
    //Generate seq number for TraceCode creation.
    private String generateSequenceNum(int num){
        String seqNum;        
        if(num < 99){
            seqNum = String.format("%03d", num);
        }else {
            seqNum = Integer.toString(num);
        }
        return seqNum;
    }
    
    private List<SiInspectionSaveCritDTO> generateRequiredMeasurementRows(
            SourceInspectionCriteriaDTO inputInspectionCriteriaDTO,
            List<String> serialsList, long risn) throws Exception {
        //Loop based on number of samples. 
        /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has 
         one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number   
         1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
         2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
         3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.            
         4) IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field. 
         */
        long numRows;
        //long displayNum = ((inputInspectionCriteriaDTO.getRowOrder() == 0) ? 1 : inputInspectionCriteriaDTO.getRowOrder());
        long sampleSize = ((inputInspectionCriteriaDTO.getSampleSize() == 0) ? 1 : inputInspectionCriteriaDTO.getSampleSize());

        boolean fillSerialNumber = ((serialsList != null && serialsList.size() > 0));
        String serialnum = "";

        List<SiInspectionSaveCritDTO> critList = new ArrayList();
        SourceInspectionCriteriaDTO dto = new SourceInspectionCriteriaDTO();
        BeanUtils.copyProperties(inputInspectionCriteriaDTO, dto);
        RiNumResult riNumResult = null;
        switch (inputInspectionCriteriaDTO.getPreloadQtyType()) {
            case "1":
                //Per jmw there "1" can't work in WEB serialized, because we need the correlation between Serials and pass/fail. See above comment. 
                if (serialsList != null && serialsList.size() > 0) {
                    //Let case "M" run instead. 
                } else {
                    riNumResult = AppendMeasurement(dto, riNumResult, serialnum, risn, 0);
                    critList.add(mergeBackIpNumResult(dto, riNumResult));
                    break;
                }
            case "M":
                numRows = sampleSize;
                for (int i = 1; i <= numRows; i++) {
                    if (fillSerialNumber) {
                        if ((i - 1) >= serialsList.size()) {
                            serialnum = "";
                        } else {
                            serialnum = serialsList.get(i - 1);
                        }
                    }
                    riNumResult = AppendMeasurement(dto, riNumResult, serialnum, risn, i);
                    critList.add(mergeBackIpNumResult(dto, riNumResult));
                }
                break;
            case "S":
                numRows = dto.getNumberRowsPerPiece() == 0 ? 1 : dto.getNumberRowsPerPiece();
                for (int i = 1; i <= sampleSize; i++) {
                    if (fillSerialNumber) {
                        if ((i - 1) >= serialsList.size()) {
                            serialnum = "";
                        } else {
                            serialnum = serialsList.get(i - 1);
                        }
                    }
                    for (int j = 1; j <= numRows; j++) {
                        riNumResult = AppendMeasurement(dto, riNumResult, serialnum, risn, i);
                        critList.add(mergeBackIpNumResult(dto, riNumResult));
                    }
                }
                break;
            default:
                break;
        }
        return critList;
    }

    private RiNumResult AppendMeasurement(SourceInspectionCriteriaDTO dto, RiNumResult riNumResult, String serial, long risn, int piece) throws Exception {
        riNumResult = new RiNumResult();
        riNumResult.setRisn(risn);
        riNumResult.setCritCode(dto.getCritCode());
        riNumResult.setRStatus("A");
        riNumResult.setCritType(dto.getCritType());
        riNumResult.setCritSn(dto.getCritSn());
        riNumResult.setBusinessUnit(dto.getBusinessUnit());
        if (piece > 0) {
            riNumResult.setPiece(String.format("%03d", piece));
        } else {
            riNumResult.setPiece("");
        }
        riNumResult.setMeasurementType(dto.getMeasurementType());
        //riNumResult.setDisplayNumber(displayNum);
        if (serial != null && serial != "") {
            riNumResult.setSerialNum(serial);
        }
        riResultDAO.saveRiNumResult(riNumResult);
        return riNumResult;
    }

    private SiInspectionSaveCritDTO mergeBackIpNumResult(SourceInspectionCriteriaDTO dto, RiNumResult riNumResult) throws Exception {
        SiInspectionSaveCritDTO c = new SiInspectionSaveCritDTO();
        BeanUtils.copyProperties(dto, c);
        BeanUtils.copyProperties(riNumResult, c);
        // c.setRowOrder(riNumResult.getDisplayNumber());
        c.setSerialNumber(riNumResult.getSerialNum());
        return c;
    }

    private SiInitiateResponseDTO createInspectionAndUpdateResponse(SiInitiateResponseDTO siInitiateResponseDTO, SiInitiateRequestDTO siInitiateRequestDTO) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(siInitiateRequestDTO.getBusinessUnit());

        GItemMaster siItem = itemDAO.getItemMaster(siInitiateRequestDTO.getPartNumber(), businessUnits);
        RiRecord siRecord = riRecordDAO.getSiRecordByRisn(siInitiateRequestDTO.getRisn(), siInitiateRequestDTO.getBusinessUnit(), siInitiateRequestDTO.getSupplier());
        List<SourceInspectionCriteriaDTO> siCriteriaDTOList;
        RiSetup riSetup = riSetupDAO.getSiConfig(siInitiateRequestDTO.getBusinessUnit());

        GItemMaster gItemMaster = itemDAO.getItemMaster(siInitiateRequestDTO.getPartNumber(), businessUnits);

        if (gItemMaster != null) {
            siInitiateResponseDTO.setPartGroup(gItemMaster.getPartGroup());
            siInitiateResponseDTO.setCommRefNum(gItemMaster.getCommRefNum());
            siInitiateResponseDTO.setPartCriticalityCode(gItemMaster.getPartCriticalityCode());
            siInitiateResponseDTO.setPartDesc(gItemMaster.getPartDesc());

            //Added missing assignment; for FactoryCode, fallback is ItemMaster
            if (isNull(siInitiateResponseDTO.getFactoryCode()) && Objects.nonNull(gItemMaster.getFactoryCode())) {
                siInitiateResponseDTO.setFactoryCode(gItemMaster.getFactoryCode());
            }
        }

        if ("P".equals(riSetup.getInvokeTraceControl()) && (!isNull(gItemMaster) && "T".equals(gItemMaster.getTraceBySerialNumber())) && siInitiateRequestDTO.getSerials().length <= 0) {
            logger.error("The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create a source inspection");
            siInitiateResponseDTO.setMessage("The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create an source inspection");
            siInitiateResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } else {
            siInitiateResponseDTO.setInspStatus("S");
            siInitiateResponseDTO.setFromHost("F");
            siInitiateResponseDTO.setSerializedFrmHst("F");
            siInitiateResponseDTO.setIsLotControlled("F");
            siInitiateResponseDTO.setLotResultMtsn(0L);

            siInitiateResponseDTO.setIsSerialized("F");
            if (siInitiateRequestDTO.getSerials() != null && siInitiateRequestDTO.getSerials().length > 0) {
                siInitiateRequestDTO.setLotQty(siInitiateRequestDTO.getSerials().length);
                siInitiateResponseDTO.setIsSerialized("T");

                // TODO : rjw - not sure about this, the Serials should be in riTransact. where is this being used?
                for (String serialNum : siInitiateRequestDTO.getSerials()) {
                    SiSerialDTO serialDTO = new SiSerialDTO();
                    BeanUtils.copyProperties(siInitiateResponseDTO, serialDTO);
                    serialDTO.setSerialNum(serialNum);
                    siInitiateResponseDTO.getSerialList().add(serialDTO); //TODO need to check
                }
            }

            siInitiateResponseDTO.setLotQty(siInitiateRequestDTO.getLotQty());
            siInitiateResponseDTO.setQtyAccepted(BigDecimal.ZERO);
            siInitiateResponseDTO.setQtyMrb(BigDecimal.ZERO);

            siInitiateResponseDTO.setInspBy(siInitiateRequestDTO.getWhoModified());
            siInitiateResponseDTO.setStartedBy(siInitiateRequestDTO.getWhoModified());
            siInitiateResponseDTO.setWhoModified(siInitiateRequestDTO.getWhoModified());
            siInitiateResponseDTO.setrStatus("A");
            siInitiateResponseDTO.setAttachmentGrp(0L);
            if("T".equals(siInitiateRequestDTO.getReinspect())){
                siInitiateResponseDTO.setReinspect(siInitiateRequestDTO.getReinspect());
            }else{
                siInitiateResponseDTO.setReinspect("F");
            }
            siInitiateResponseDTO.setUsedInZ14Samp("F");
            siInitiateResponseDTO.setIsKeyDataModified("F");
            siInitiateResponseDTO.setCheckedOut("F");
            siInitiateResponseDTO.setCopiedOffline("F");
            siInitiateResponseDTO.setMrpStatus("O");
            siInitiateResponseDTO.setDateInsp(dateUtils.getCurrentUTCDate());
            List<RiCriteria> ipCriteriaList = criteriaDAO.getSpecificCritForSourceInspection(businessUnits, siInitiateRequestDTO.getSupplier(), siInitiateRequestDTO.getSiteCode(),
                    siInitiateRequestDTO.getPartNumber(), !isNull(siInitiateRequestDTO.getPoLine()) ? siInitiateRequestDTO.getPoLine() : 0,
                    siInitiateRequestDTO.getPoNumber(), siInitiateRequestDTO.getPartRevision(),
                    riSetup.getIgnorePartRev(), riSetup.getSubstPartRev(), siInitiateRequestDTO.getIsCriteriaCert());

            siCriteriaDTOList = filterSpecificCriteria(ipCriteriaList, siInitiateResponseDTO.getLotQty(), riSetup, siInitiateRequestDTO.getBusinessUnit());

            List<RiCommCrit> criteriaFroPgrp = new ArrayList();
            List<RiCommCrit> criteriaFroClause = new ArrayList();
            List<RiCommCrit> criteriaFroCommodity = new ArrayList();

            List<RiCommCrit> siComnPgrpCrit;
            if(!isNull(siItem)) {
                siComnPgrpCrit = criteriaDAO.getCriteriaByPGForReceivingInspection(siItem.getPartGroup(), businessUnits, siInitiateRequestDTO.getIsCriteriaCert());
            } else {
                siComnPgrpCrit = new ArrayList<>();
            }
            List<RiPoLineItemClause> clauseCodes = riPoLineItemClauseDAO.getClauseCodes(siInitiateRequestDTO.getBusinessUnit(), siInitiateRequestDTO.getPoNumber(), !isNull(siInitiateRequestDTO.getPoLine()) ? siInitiateRequestDTO.getPoLine() : 0, siInitiateRequestDTO.getReleaseNum());
            List clauseCodesList = new ArrayList();
            for (int i = 0; i < clauseCodes.size(); i++) {
                clauseCodesList.add(clauseCodes.get(i).getClauseCode());
            }
            // save Clause Code to RI Receiver Clause
            for (Object clauseCodesList1 : clauseCodesList) {
                RiReceiverClause riReClause = new RiReceiverClause();
                riReClause.setRisn(siRecord.getRisn());
                riReClause.setBusinessUnit(siRecord.getBusinessUnit());
                riReClause.setClauseCode((String) clauseCodesList1);
                riReClause.setOrigBusinessUnit(siRecord.getBusinessUnit());
                riReceiverClauseDAO.saveClauseCode(riReClause);
            }
            List<RiCommCrit> siComnClauseCrit = criteriaDAO.getCriteriaByClause(clauseCodesList, businessUnits, siInitiateRequestDTO.getIsCriteriaCert());
            List<RiCommCrit> siComnCommCrit;
            if(!isNull(siItem)) {
                siComnCommCrit = criteriaDAO.getCriteriaByComm(siItem.getCommRefNum(), businessUnits, siInitiateRequestDTO.getIsCriteriaCert());
            } else {
                siComnCommCrit = new ArrayList<>();
            }
            
            criteriaFroPgrp.addAll(siComnPgrpCrit);
            String criteriaType = "P";
            siCriteriaDTOList.addAll(loadCommonCriteria(criteriaFroPgrp, siInitiateRequestDTO.getLotQty(), criteriaType, riSetup, siInitiateRequestDTO.getBusinessUnit()));
            if (siComnClauseCrit != null) {
                criteriaFroClause.addAll(siComnClauseCrit);
            }
            criteriaType = "L";
            siCriteriaDTOList.addAll(loadCommonCriteria(criteriaFroClause, siInitiateRequestDTO.getLotQty(), criteriaType, riSetup, siInitiateRequestDTO.getBusinessUnit()));

            criteriaFroCommodity.addAll(siComnCommCrit);
            criteriaType = "C";
            siCriteriaDTOList.addAll(loadCommonCriteria(criteriaFroCommodity, siInitiateRequestDTO.getLotQty(), criteriaType, riSetup, siInitiateRequestDTO.getBusinessUnit()));
            
            if(!siCriteriaDTOList.isEmpty()){
                Iterator itr = siCriteriaDTOList.iterator();
                while (itr.hasNext())
                {
                    SourceInspectionCriteriaDTO siCriteria = (SourceInspectionCriteriaDTO) itr.next();
                    if("DFLT".equals(siCriteria.getCritCode())){
                        itr.remove();
                    }
                }
            }  
            
            if (siCriteriaDTOList.isEmpty()) {
                if ("T".equals(riSetup.getUseDefIfnoCrit())) {
                    String businessUnitForCriteria = null;
                    if ((siInitiateRequestDTO.getMasterBusinessUnit() == null) || (siInitiateRequestDTO.getMasterBusinessUnit().trim().length() == 0)) {
                        businessUnitForCriteria = siInitiateRequestDTO.getBusinessUnit();
                    } else {
                        businessUnitForCriteria = siInitiateRequestDTO.getMasterBusinessUnit();
                    }
                    CriteriaIntfc defaultCriteriaList = criteriaDAO.getDefaultCrit(businessUnitForCriteria);
                    siCriteriaDTOList.addAll(loadDefaultCriteria(defaultCriteriaList, siInitiateRequestDTO.getLotQty(), riSetup, siInitiateRequestDTO.getBusinessUnit()));
                } else {
                    //JPC 3/8/16 ID#31948 Send message to view instead of creating inspection.
                    StringBuilder message = new StringBuilder();
                    if(!isNullorEmpty(riSetup.getNoCritCmnt1())) {
                        message.append(riSetup.getNoCritCmnt1());
                    }
                    if(!isNullorEmpty(riSetup.getNoCritCmnt2())) {
                        if(message.length() > 0) {
                            message.append( "\n" );
                        }
                        message.append(riSetup.getNoCritCmnt2());
                    }
                    if(!isNullorEmpty(riSetup.getNoCritCmnt3())) {
                        if(message.length() > 0) {
                            message.append( "\n" );
                        }
                        message.append(riSetup.getNoCritCmnt3());
                    }
                    if ( message.length() <= 0 ) {
                        message.append( "No Criteria on file.  Please contact your System Administrator." );
                    }
                    siInitiateResponseDTO.setMessage(message.toString());
                    
                    siInitiateResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            } else {
                siCriteriaDTOList = removeDuplicates(siCriteriaDTOList);
                siCriteriaDTOList = sortCriteria(siCriteriaDTOList);
            }

            siInitiateResponseDTO.setSiCriteriaDTO(siCriteriaDTOList);
            processDMTemplatesAndUpdateCriteriaDTOList(siInitiateResponseDTO);
            siInitiateResponseDTO.setRiSetup(riSetup);
            siInitiateResponseDTO.setSiPartRecord(siItem);
            siInitiateResponseDTO.setRiRecord(siRecord);
        }

        return siInitiateResponseDTO;
    }

    private void processDMTemplatesAndUpdateCriteriaDTOList(
            SiInitiateResponseDTO responseDTO) throws Exception {

        AttachmentRequestDTO copyToRequestDTO = new AttachmentRequestDTO();
        AttachmentRequestDTO copyFromRequestDTO = new AttachmentRequestDTO();
        copyFromRequestDTO.setModuleType("RI");
        copyFromRequestDTO.setrStatus("A");

        for (SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO : responseDTO.getSiCriteriaDTO()) {
            if (sourceInspectionCriteriaDTO.getAttachmentGrpTemplate() > 0) {

                copyFromRequestDTO.setBusinessUnit(sourceInspectionCriteriaDTO.getOriginatingBusinessUnit());
                copyFromRequestDTO.setAttachmentGrp(sourceInspectionCriteriaDTO.getAttachmentGrpTemplate());

                AttachmentCopyRequestDTO attachmentCopyRequestDTO = new AttachmentCopyRequestDTO();
                attachmentCopyRequestDTO.setCopyFromAttachmentDTO(copyFromRequestDTO);

                org.apache.commons.beanutils.BeanUtils.copyProperties(copyToRequestDTO, copyFromRequestDTO);
                copyToRequestDTO.setBusinessUnit(responseDTO.getBusinessUnit());
                attachmentCopyRequestDTO.setCopyToAttachmentDTO(copyToRequestDTO);

                long resultAttachmentGrp
                        = inspectionService.copyDMTemplatesToIP(
                                attachmentCopyRequestDTO,
                                responseDTO.getMasterBusinessUnit(),
                                responseDTO.getLoginId());

                if (resultAttachmentGrp > 0) {
                    sourceInspectionCriteriaDTO.setResultAttachmentGrp(resultAttachmentGrp);
                }
            }
        }
    }

    private Map getInitialCriteria(Long critSn, String businessUnit, Long critRev) {
        Map resultMap = new HashMap();
        CriteriaIntfc ipCriteriaIntfc = inspectionDAO.getSiCriteria(critSn, critRev, businessUnit);
        resultMap.put("ipCriteriaIntfc", ipCriteriaIntfc);
        return resultMap;
    }

    private List<SourceInspectionCriteriaDTO> filterSpecificCriteria(List<RiCriteria> riCriteriaList, Integer lotQty, RiSetup riSetup, String businessUnit) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaDTO = new ArrayList(riCriteriaList.size());
        for (RiCriteria siCriteria : riCriteriaList) {
            boolean loadThisCrit = true;
            boolean loadCritHidden = false;

            BigDecimal totalQuantity = new BigDecimal(0L);
            if (lotQty != null) {
                totalQuantity = new BigDecimal(lotQty);
            }
            BigDecimal qtyCountPlusOne = new BigDecimal(0L);
            if (siCriteria.getQuantityCount() != null) {
                totalQuantity = siCriteria.getQuantityCount().add(new BigDecimal(lotQty));
                qtyCountPlusOne = siCriteria.getQuantityCount().add(new BigDecimal(1L));
            }
            int qtyCompare = 0;
            int totalQtyCompare = 0;
            int qtyPlusOneCompare = 0;
            if (siCriteria.getQuantity() != null) {
                qtyCompare = ((new BigDecimal(0L)).compareTo(siCriteria.getQuantity()));
                totalQtyCompare = totalQuantity.compareTo(siCriteria.getQuantity());
                qtyPlusOneCompare = qtyCountPlusOne.compareTo(siCriteria.getQuantity());
            }

            Date currentDBDate = dateUtils.getCurrentUTCDate();
            if (("S".equals(siCriteria.getPeriodType()) && (!isNull(siCriteria.getDateNextLoad()) && siCriteria.getDateNextLoad().after(currentDBDate)))) {
                loadThisCrit = false;
            }
            if (("E".equals(siCriteria.getPeriodType()) && (isNull(siCriteria.getDateExpires()) || (!isNull(siCriteria.getDateExpires()) && siCriteria.getDateExpires().before(currentDBDate))))) {
                loadThisCrit = false;
            }
            if (("E".equals(siCriteria.getPeriodType()) && (qtyCompare == 1) && ("P".equals(siCriteria.getQuantityType())) && (totalQtyCompare == 1))) {
                loadThisCrit = false;
            }
            if (("E".equals(siCriteria.getPeriodType()) && ("L".equals(siCriteria.getQuantityType())) && (qtyPlusOneCompare == 1))) {
                loadThisCrit = false;
            }
            if (("Q".equals(siCriteria.getPeriodType()) && ("P".equals(siCriteria.getQuantityType())) && (totalQtyCompare == -1))) {
                loadCritHidden = true;
            }
            if (("Q".equals(siCriteria.getPeriodType()) && ("L".equals(siCriteria.getQuantityType())) && (qtyPlusOneCompare == -1))) {
                loadCritHidden = true;
            }

            if (loadThisCrit) {
                loadSpecificCriteriaDTO(sourceInspectionCriteriaDTO, siCriteria, loadCritHidden, riSetup, lotQty, businessUnit);
            }
        }

        return sourceInspectionCriteriaDTO;
    }

    private List<SourceInspectionCriteriaDTO> loadSpecificCriteriaDTO(List<SourceInspectionCriteriaDTO> specificCriteriaDTOList, RiCriteria siCriteria, boolean isHidden, RiSetup riSetup, Integer lotQty, String businessUnit) throws Exception {
        SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO = new SourceInspectionCriteriaDTO();
        BeanUtils.copyProperties(siCriteria, sourceInspectionCriteriaDTO);

        sourceInspectionCriteriaDTO.setCritSn(siCriteria.getCritSn());

        if (isHidden) {
            sourceInspectionCriteriaDTO.setCritType("H");
        } else {
            sourceInspectionCriteriaDTO.setCritType("S");
        }

        sourceInspectionCriteriaDTO.setOriginatingBusinessUnit(siCriteria.getBusinessUnit());
        sourceInspectionCriteriaDTO.setBusinessUnit(businessUnit);  //Override with the current logged in business unit.
        if ("Y".equals(siCriteria.getMeasurementReq())) {
            sourceInspectionCriteriaDTO.setMeasurementRequired(true);
        } else {
            sourceInspectionCriteriaDTO.setMeasurementRequired(false);
        }

        sourceInspectionCriteriaDTO.setCritGroupOrder(riSetup.getSpecGrpOrd());
        sourceInspectionCriteriaDTO.setCritCodeOrder(siCriteria.getDisplayOrder());
        // sourceInspectionCriteriaDTO.setMinimumDecimalPrecision(siCriteria.getMinimumDecimalPrecision());

        sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
        sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
        sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
        sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
        sourceInspectionCriteriaDTO.setDfltCritStatus(riSetup.getDfltCritStatus());
        sourceInspectionCriteriaDTO.setPassQty(BigDecimal.valueOf(0));
        sourceInspectionCriteriaDTO.setFailQty(BigDecimal.valueOf(0));
        sourceInspectionCriteriaDTO.setRevision(0L);
        sourceInspectionCriteriaDTO.setInternalCritType("N");
        sourceInspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(siCriteria.getPlanCode(), siCriteria.getPercentQty(), lotQty.longValue()).longValue());
        sourceInspectionCriteriaDTO.setInstructionsMTSN(siCriteria.getInstMtsn());
        sourceInspectionCriteriaDTO.setResultMtsn(0L);
        sourceInspectionCriteriaDTO.setResultAttachmentGrp(0L);

        specificCriteriaDTOList.add(sourceInspectionCriteriaDTO);

        return specificCriteriaDTOList;
    }

    private List<SourceInspectionCriteriaDTO> loadCommonCriteria(List<RiCommCrit> siCommonCriteriaList, Integer lotQty, String criteriaType, RiSetup riSetup, String businessUnit) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaList = new ArrayList(siCommonCriteriaList.size());
        for (RiCommCrit ipCommCritIntfc : siCommonCriteriaList) {
            SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO = new SourceInspectionCriteriaDTO();

            // org.apache.commons.beanutils.BeanUtils.copyProperties(sourceInspectionCriteriaDTO, ipCommCritIntfc);
            BeanUtils.copyProperties(ipCommCritIntfc, sourceInspectionCriteriaDTO);
            sourceInspectionCriteriaDTO.setCritSn(0L);
            sourceInspectionCriteriaDTO.setOriginatingBusinessUnit(ipCommCritIntfc.getBusinessUnit());
            sourceInspectionCriteriaDTO.setBusinessUnit(businessUnit);
            sourceInspectionCriteriaDTO.setCritType(criteriaType);
            sourceInspectionCriteriaDTO.setMeasurementRequired(ipCommCritIntfc.getMeasurementReq().equals("Y"));
            // sourceInspectionCriteriaDTO.setMinimumDecimalPrecision(ipCommCritIntfc.getMinimumDecimalPrecision());
            sourceInspectionCriteriaDTO.setCritGroupOrder(deriveCritGroupOrder(criteriaType, riSetup));

            // sourceInspectionCriteriaDTO.setCritCodeOrder(ipCommCritIntfc.getCritCodeOrder() == null ? 0 : ipCommCritIntfc.getCritCodeOrder());
            sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
            sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
            sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
            sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
            sourceInspectionCriteriaDTO.setDfltCritStatus(riSetup.getDfltCritStatus());
            sourceInspectionCriteriaDTO.setPassQty(BigDecimal.valueOf(0));
            sourceInspectionCriteriaDTO.setFailQty(BigDecimal.valueOf(0));
            sourceInspectionCriteriaDTO.setRevision(0L);

            sourceInspectionCriteriaDTO.setInternalCritType("N");

            sourceInspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipCommCritIntfc.getPlanCode(), ipCommCritIntfc.getPercentQty(), lotQty.longValue()).longValue());

            sourceInspectionCriteriaDTO.setInstructionsMTSN(ipCommCritIntfc.getInstMtsn());
            sourceInspectionCriteriaDTO.setResultMtsn(0L);
            sourceInspectionCriteriaDTO.setResultAttachmentGrp(0L);

            sourceInspectionCriteriaList.add(sourceInspectionCriteriaDTO);
        }

        return sourceInspectionCriteriaList;
    }

    private List<SourceInspectionCriteriaDTO> loadDefaultCriteria(CriteriaIntfc riDefaultCriteriaList, Integer lotQty, RiSetup riSetup, String businessUnit) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaDTOList = new ArrayList();
        SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO = new SourceInspectionCriteriaDTO();

        org.apache.commons.beanutils.BeanUtils.copyProperties(sourceInspectionCriteriaDTO, riDefaultCriteriaList);

        sourceInspectionCriteriaDTO.setCritSn(riDefaultCriteriaList.getCritSn());
        sourceInspectionCriteriaDTO.setOriginatingBusinessUnit(riDefaultCriteriaList.getBusinessUnit());
        sourceInspectionCriteriaDTO.setBusinessUnit(businessUnit);
        sourceInspectionCriteriaDTO.setCritType("D");
        sourceInspectionCriteriaDTO.setMeasurementRequired(riDefaultCriteriaList.getMeasurementReq().equals("Y"));
        // sourceInspectionCriteriaDTO.setMinimumDecimalPrecision(ipDefaultCriteriaList.getMinimumDecimalPrecision());
        sourceInspectionCriteriaDTO.setCritGroupOrder(riSetup.getSpecGrpOrd());
        sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
        sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
        sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
        sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
        sourceInspectionCriteriaDTO.setDfltCritStatus(riSetup.getDfltCritStatus());
        sourceInspectionCriteriaDTO.setPassQty(BigDecimal.valueOf(0));
        sourceInspectionCriteriaDTO.setFailQty(BigDecimal.valueOf(0));
        sourceInspectionCriteriaDTO.setRevision(0L);

        sourceInspectionCriteriaDTO.setInternalCritType("N");

        sourceInspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(riDefaultCriteriaList.getPlanCode(), riDefaultCriteriaList.getPercentQty(), lotQty.longValue()).longValue());

        sourceInspectionCriteriaDTO.setInstructionsMTSN(riDefaultCriteriaList.getInstMtsn());
        sourceInspectionCriteriaDTO.setResultMtsn(0L);
        sourceInspectionCriteriaDTO.setResultAttachmentGrp(0L);

        sourceInspectionCriteriaDTOList.add(sourceInspectionCriteriaDTO);

        return sourceInspectionCriteriaDTOList;
    }

    private Long deriveCritGroupOrder(String criteriaType, RiSetup riSetup) {
        if (isNull(criteriaType)) {
            throw new IllegalArgumentException(DebugUtility.objToString(criteriaType, String.class));
        }
        if (isNull(riSetup)) {
            throw new IllegalArgumentException(DebugUtility.objToString(riSetup, RiSetup.class));
        }
        Long result = null;
        switch (criteriaType) {
            case "P":
                result = riSetup.getPgrpGrpOrd();
                break;
            case "C":
                result = riSetup.getCommGrpOrd();
                break;
            case "L":
                result = riSetup.getClauseGrpOrd();
                break;
            case "S":
                result = riSetup.getSpecGrpOrd();
                break;
            default:
                //TODO - throw illegal argument exception
                break;
        }
        return result;
    }

    private List<SourceInspectionCriteriaDTO> removeDuplicates(List<SourceInspectionCriteriaDTO> duplicateList) {
        Map<String, SourceInspectionCriteriaDTO> criteriaMap = new HashMap();
        for (SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO : duplicateList) {
            StringBuilder sb = new StringBuilder(128);
            sb.append(sourceInspectionCriteriaDTO.getCritSn());
            sb.append("-");
            sb.append(sourceInspectionCriteriaDTO.getCritCode());
            sb.append("-");
            sb.append(sourceInspectionCriteriaDTO.getBusinessUnit());
            criteriaMap.put(sb.toString(), sourceInspectionCriteriaDTO);
        }
        List<SourceInspectionCriteriaDTO> cleanList = new ArrayList(criteriaMap.values());
        return cleanList;
    }

    private List<SourceInspectionCriteriaDTO> sortCriteria(List<SourceInspectionCriteriaDTO> criteriaList) {
        if (criteriaList != null) {
            Collections.sort(criteriaList, new SiCriteriaComparator());
        }
        return criteriaList;
    }

    @Transactional
    public SaveSourceInspectionRowResponseDTO saveInspectionRow(SaveSourceInspectionRowRequestDTO saveInspectionRowRequestDTO) throws IllegalAccessException, InvocationTargetException, Exception {
        SaveSourceInspectionRowResponseDTO response = new SaveSourceInspectionRowResponseDTO();
        if (isNull(saveInspectionRowRequestDTO)) {
            throw new IllegalArgumentException(DebugUtility.objToString(saveInspectionRowRequestDTO, SaveSourceInspectionRowRequestDTO.class));
        }

        logger.log(Level.DEBUG, "saveInspectionRow Start. Business Unit=" + saveInspectionRowRequestDTO.getBusinessUnit() + " RISN=" + saveInspectionRowRequestDTO.getRisn());
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        RiRecord siRecord = riRecordDAO.getSiRecordByRisn(saveInspectionRowRequestDTO.getRisn(), saveInspectionRowRequestDTO.getBusinessUnit(), saveInspectionRowRequestDTO.getSupplier());

        if (siRecord == null) {
            logger.debug("saveInspectionRow, Did not find RI Record.");
            siRecord = new RiRecord();
        }
        logger.log(Level.DEBUG, "saveInspectionRow IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting() + " IsSaving=" + saveInspectionRowRequestDTO.isIsSaving());
        if (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving()) {
            logger.debug("saveInspectionRow Updating RI Record. RI Revision =>" + siRecord.getRevision());
            siRecord.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
            //siRecord.setRevision(siRecord.getRevision() + 1);
            siRecord.setInspStatus(saveInspectionRowRequestDTO.getInspStatus());
            siRecord.setQtyAccepted(saveInspectionRowRequestDTO.getQtyAccepted());
            siRecord.setQtyMrb(saveInspectionRowRequestDTO.getQtyMrb());
            siRecord.setQtyRejected(saveInspectionRowRequestDTO.getQtyRejected());  //not used at this time. 
            siRecord.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
            siRecord.setInspBy(saveInspectionRowRequestDTO.getInspBy());
            siRecord.setDateModified(currentDBDate);
            siRecord.setIsAttachmentRevised(saveInspectionRowRequestDTO.getIsInspectorRemarksAttachmentRevised());
            if ("T".equals(saveInspectionRowRequestDTO.getIsInspectorRemarksAttachmentRevised())) {
                siRecord.setAttachmentGrp(saveInspectionRowRequestDTO.getInspectorRemarksAttachmentGrp());                
            }
            
            if (siRecord.getAttachmentGrp() > 0L) {
                siRecord.setHasInspectorAttach("T");
            }
            
            siRecord.setIsTextRevised(saveInspectionRowRequestDTO.getIsInspectorRemarksRevised());
            
            if ("T".equals(saveInspectionRowRequestDTO.getIsInspectorRemarksRevised())) {
                long inspRemarksMtsn = memoService.saveMemo("RI", saveInspectionRowRequestDTO.getBusinessUnit(), saveInspectionRowRequestDTO.getInspectorRemarks(), siRecord.getLotResultMtsn());
                siRecord.setLotResultMtsn(inspRemarksMtsn);
            }
                       
            logger.log(Level.DEBUG, "saveInspectionRow setInspStatus IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting());
            if (saveInspectionRowRequestDTO.isIsCompleting()) {
                siRecord.setDateCompleted(currentDBDate);
                siRecord.setInspStatus("C");
                siRecord.setWhoResp("");
            }
            if (siRecord.getReceiverNum() == null || siRecord.getRisn() <=0 ) {
                ZNextId zNextIdSiRecord = riRecordDAO.getNext("RI_RECORD", siRecord.getBusinessUnit(), "RISN");
                siRecord.setRisn(zNextIdSiRecord.getNextId());
                siRecord.setReceiverNum("SRC" + siRecord.getRisn());
            }

            receivingDAO.saveRiRecord(siRecord);

            logger.log(Level.DEBUG, "saveInspectionRow UpdateRITransact");
            for (SiSerialNumberSaveDTO serialNumberSaveDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
                RiTransact riTransact = transactionDAO.getRiTransact(saveInspectionRowRequestDTO.getBusinessUnit(), serialNumberSaveDTO.getRiTransactSn());
                if (riTransact == null) {
                    riTransact = new RiTransact();
                }
                BeanUtils.copyProperties(riTransact, siRecord);
                BeanUtils.copyProperties(riTransact, serialNumberSaveDTO);
                riTransact.setDateTransact(currentDBDate);
                riTransact.setAction(serialNumberSaveDTO.getMrpStatus());
                riTransact.setWhoResp(saveInspectionRowRequestDTO.getInspBy());
                riTransact.setUidConfirmed("F");
                riTransact.setRevision(riTransact.getRevision() + 1);
                transactionDAO.saveSiTransact(riTransact);
                //added check to see if the MRP Status is N.  If it is, we will write the 

                //TODO UPDATE WHEN WORK ON NC
                //SnTrans record when the NC is completed.
//                if (saveInspectionRowRequestDTO.isIsCompleting() && !"N".equals(riTransact.getAction())) {
//                    logger.log(Level.DEBUG, "saveInspectionRow WriteSnTestInspectRecord");
//                    writeSnTestInspectRecord(siRecord, riTransact);
//                }
            }

            logger.log(Level.DEBUG, "saveInspectionRow prepSaveGHostTrans IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting());
            if (saveInspectionRowRequestDTO.isIsCompleting()) {
                logger.log(Level.DEBUG, "saveInspectionRow gBusinessUnit BusinessUnit=" + saveInspectionRowRequestDTO.getBusinessUnit());
                GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                logger.log(Level.DEBUG, "saveInspectionRow gBusinessUnit ActivateOutboundIpInspect=" + gBusinessUnit.getActivateOutboundIpInspect() + " IpTransType=" + gBusinessUnit.getIpTransType());
                if ("T".equals(gBusinessUnit.getActivateOutboundIpInspect()) && ("C".equals(gBusinessUnit.getIpTransType()) || "B".equals(gBusinessUnit.getIpTransType()))) {
                    saveGHostTrans(saveInspectionRowRequestDTO, siRecord);
                }
                //Call ToolUsage service to record tool usage on this completed Inspection.
                RecordToolUsageRequestDTO req = new RecordToolUsageRequestDTO();
                req.setModuleSn(saveInspectionRowRequestDTO.getRisn());
                req.setWhoModified(saveInspectionRowRequestDTO.getLoginId());
                req.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                req.setMasterBusinessUnit(saveInspectionRowRequestDTO.getMasterBusinessUnit());
                req.setWorkOrder(siRecord.getWorkOrder());
                req.setPartNumber(siRecord.getPartNumber());
                //req.setOperation(siRecord.getOperationCode());
                req.setFactoryCode(siRecord.getFactoryCode());
                req.setLocationCode(siRecord.getLocation());
                req.setProgramCode(siRecord.getProgramCode());
                req.setProject(siRecord.getWdsProject());
                req.setStepOrder(siRecord.getStepOrder());
                req.setStepOrderSub(siRecord.getStepOrder());
                List<String> businessUnits = new ArrayList<>();
                businessUnits.add(saveInspectionRowRequestDTO.getBusinessUnit());
                businessUnits.add(saveInspectionRowRequestDTO.getMasterBusinessUnit());
                GProject contract = projectDAO.getContractByProject(siRecord.getWdsProject(), businessUnits);
                if (!isNull(contract)) {
                    req.setContract(contract.getContract());
                }

                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(saveInspectionRowRequestDTO.getLoginId(), saveInspectionRowRequestDTO.getBusinessUnit());
                if (!isNull(acIdsBum)) {
                    req.setDeptNumber(acIdsBum.getDeptNum());
                }

                Session session = sessionFactory.getCurrentSession();
                toolUsageService.updateToolUsageRI(req, session);
            }
        }

        if (saveInspectionRowRequestDTO.isIsCriteriaRowSaving()) {
            for (SiInspectionSaveCritDTO inspectionSaveCritDTO : saveInspectionRowRequestDTO.getRiCrit()) {
                RiSrcResult riResult = new RiSrcResult();
                if (!inspectionSaveCritDTO.isIsNewCriteriaRow()) {
                    riResult = receivingDAO.getRiSrcResult(inspectionSaveCritDTO.getBusinessUnit(), siRecord.getRisn(), inspectionSaveCritDTO.getCritCode(), inspectionSaveCritDTO.getCritSn(), inspectionSaveCritDTO.getCritType());
                }

                if (inspectionSaveCritDTO.isIsTextRevised() && !inspectionSaveCritDTO.isIsBlankInstRevised()) {
                    long resultMtsn = memoService.saveMemo("RI", saveInspectionRowRequestDTO.getBusinessUnit(), inspectionSaveCritDTO.getResult(), inspectionSaveCritDTO.getResultMtsn());
                    inspectionSaveCritDTO.setResultMtsn(resultMtsn);
                } else {
                    if (inspectionSaveCritDTO.isIsBlankInstRevised()) {
                        long blankInstMtsn = memoService.saveMemo("RI", saveInspectionRowRequestDTO.getBusinessUnit(), inspectionSaveCritDTO.getBlankInstructions(), inspectionSaveCritDTO.getBlankInstructionsMTSN());
                        inspectionSaveCritDTO.setBlankInstructionsMTSN(blankInstMtsn);
                    } else {
                        inspectionSaveCritDTO.setResultMtsn(riResult.getResultMtsn() == null ? 0 : riResult.getResultMtsn());  //View does not keep an updated copy of the resultMtsn value.  So overrwite the value from the view.                 
                    }
                }

                BeanUtils.copyProperties(inspectionSaveCritDTO, riResult);

                if (inspectionSaveCritDTO.isIsNewCriteriaRow()) {
                    riResult.setRevisionDate(null);
                    riResult.setSampleSize(BigDecimal.ZERO);
                    riResult.setRevision(0L);
                    riResult.setAql(BigDecimal.ZERO);
                    riResult.setPlanCode(null);
                    riResult.setRejectQty(BigDecimal.ZERO);
                    riResult.setPercentQty(0L);
                    riResult.setFaiComplete("F");
                    riResult.setCp(BigDecimal.ZERO);
                    riResult.setCpk(BigDecimal.ZERO);
                    riResult.setMean(BigDecimal.ZERO);
                    riResult.setStddev(BigDecimal.ZERO);
                } else {
                    riResult.setRevisionDate(currentDBDate);
                }

                riResult.setBlankInstMtsn(inspectionSaveCritDTO.getBlankInstructionsMTSN() == null ? 0 : inspectionSaveCritDTO.getBlankInstructionsMTSN());
                riResult.setCritSn(inspectionSaveCritDTO.getCritSn());
                riResult.setSrcsn(saveInspectionRowRequestDTO.getRisn());
                riResult.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                riResult.setRevision(riResult.getRevision() + 1L);
                riResult.setIntCritType("N");
                riResult.setLoginId(saveInspectionRowRequestDTO.getWhoModified());
                riResult.setRevisionDate(currentDBDate);
                inspectionSaveCritDTO.setInternalCritType(riResult.getIntCritType());
                receivingDAO.saveRiSrcResult(riResult);

                if (inspectionSaveCritDTO.isIsSuppressedCriteriaClearing()) {  //JPC 5/3/16 ID#32409 clear all measurement rows for this suppressed criteria
                    List<RiNumResult> riNumResultList = inspectionDAO.getRiNumResultByCrit(riResult.getSrcsn(), riResult.getBusinessUnit(), riResult.getCritCode(), riResult.getCritSn(), riResult.getCritType());
                    for (RiNumResult ipr : riNumResultList) {
                        ipr.setAttribute(inspectionSaveCritDTO.getAttribute());
                        ipr.setMeasure(inspectionSaveCritDTO.getMeasure());
                        ipr.setPiece(inspectionSaveCritDTO.getPiece());
                        ipr.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
                        ipr.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
                        ipr.setDateModified(currentDBDate);
                        riResultDAO.saveRiNumResult(ipr);
                    }
                } else {
                    RiNumResult riNumResult;
                    if (inspectionSaveCritDTO.isIsNewMeasurement()) {
                        riNumResult = new RiNumResult();
                    } else {
                        riNumResult = inspectionDAO.getRiNumResult(inspectionSaveCritDTO.getNumResultSn(), inspectionSaveCritDTO.getBusinessUnit());
                        if (riNumResult == null) {
                            riNumResult = new RiNumResult();
                        }
                    }
                    //todo: if serials, attribute, measure, piece change then:
                    riNumResult.setDateModified(currentDBDate);
                    BeanUtils.copyProperties(inspectionSaveCritDTO, riNumResult);
                    if (inspectionSaveCritDTO.isIsNewMeasurement()) {
                        riNumResult.setNumResultSn(0);
                        riNumResult.setCritSn(inspectionSaveCritDTO.getCritSn());
                        // riNumResult.setDisplayNumber(inspectionSaveCritDTO.getRowOrder());
                        riNumResult.setRisn(saveInspectionRowRequestDTO.getRisn());
                    }
                    riNumResult.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
                    riNumResult.setRStatus("A");
                    riNumResult.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
                    riNumResult.setDateModified(currentDBDate);
                    long numResultSn = riResultDAO.saveRiNumResult(riNumResult);
                    inspectionSaveCritDTO.setNumResultSn(numResultSn);
                }
            }
        }
        if (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving()) {
            logger.debug("saveInspectionRow Attempting to release the record lock in RI");
            RecordLockingResponseDTO recordUnlockDTO = recordLockingService.unLockRecord(saveInspectionRowRequestDTO.getRisn(), "RI", saveInspectionRowRequestDTO.getWhoModified(), saveInspectionRowRequestDTO.getBusinessUnit());
            if (!recordUnlockDTO.isSuccess()) {
                saveInspectionRowRequestDTO.setMessage(recordUnlockDTO.getMessage());
                saveInspectionRowRequestDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        siRecord = riRecordDAO.getSiRecordByRisn(saveInspectionRowRequestDTO.getRisn(), saveInspectionRowRequestDTO.getBusinessUnit(), saveInspectionRowRequestDTO.getSupplier());
        logger.debug("saveInspectionRow End.");
        response.setSiRecord(siRecord);
        return response;
    }
    
    
    public ReassignSiResponseDTO reassignSi(ReassignSiRequestDTO req) throws Exception{
        ReassignSiResponseDTO response = new ReassignSiResponseDTO();
        RiRecord siRecord = riRecordDAO.getSiRecordByRisn(req.getRisn(), req.getBusinessUnit(), req.getSupplierNumber());
        siRecord.setWhoResp(req.getNewSiWhoResp());
        siRecord.setRevision(siRecord.getRevision() + 1);
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        if ("T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
            emailService.createEmailRecord(null, siRecord.getReceiverNum(), "RI", siRecord.getWhoResp(), siRecord.getInspStatus(),
                siRecord.getWhoModified(), siRecord.getBusinessUnit(), siRecord.getPartNumber(), null,
                null, siRecord.getRisn(), 0, null, siRecord.getDueDate(),
                null, null, false, false, "", "", "", null, null, null);
        }

        riRecordDAO.UpdateSIRecord(siRecord);
        response.setSiRecords(siRecord);
        return response;
    
    }
    
    public BaseDTO writeSnTestInspectRecord(RiRecord riRecord, RiTransact riTransact) throws Exception {
        BaseDTO response;
        String businessUnit = riRecord.getBusinessUnit();
//        long ncsn = nonconform.getNcsn();

        SnProcRequestDTO snProcRequestDTO = new SnProcRequestDTO();
        snProcRequestDTO.getSerialnum().add(riTransact.getBeginningSn());
        snProcRequestDTO.setBusinessUnit(businessUnit);
        snProcRequestDTO.setPartNumber(riRecord.getPartNumber());
        snProcRequestDTO.setWorkOrder(riRecord.getWorkOrder());
        //snProcRequestDTO.setOperationCode(riRecord.getOperationCode());
        snProcRequestDTO.setWorkCenter(riRecord.getLocation());
        //mwi 4/26/2016 #32380 added check for Child NCSN.  For failed crit rows, we will write the SnTrans record 
        //out when the NC is completed at which point the reinspect is True for the SnTrans record.  The IpRecord 
        //should not be updated.
        snProcRequestDTO.setReinspect("T".equals(riRecord.getReinspect()) || riTransact.getRiNcsn() != null);
        snProcRequestDTO.setStepOrder(riRecord.getStepOrder());
        //snProcRequestDTO.setStepOrderSub(riRecord.getStepOrderSub());
        if (riRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) == 1) {
            snProcRequestDTO.setAccepted(Boolean.TRUE);
        } else {
            snProcRequestDTO.setAccepted(Boolean.FALSE);
        }

        snProcRequestDTO.setHeatCode(riTransact.getHeatCode());
        snProcRequestDTO.setDateCode(riTransact.getDateCode());
        snProcRequestDTO.setLotCode(riTransact.getLotCode());
        snProcRequestDTO.setNcQtyNc(riTransact.getQtySn());
        snProcRequestDTO.setDateCodeQuantity(riTransact.getQtySn());
        snProcRequestDTO.setOperator(riTransact.getWhoResp());
        // snProcRequestDTO.setOperationCode(riRecord.getOperationCode());

        if ("S".equals(riTransact.getAction())) {
            snProcRequestDTO.setDefectCode("RISCRAP");
        } else {
            snProcRequestDTO.setDefectCode("0");
        }
        response = snProcService.executeSnProc(snProcRequestDTO, false, false);

        if (response == null) {
            response = new BaseDTO();
        }
        return response;
    }

    // TODO: rjh - this should be refactored to reuse the other 'saveGhostTrans'. 
    public void saveGHostTrans(SaveSourceInspectionRowRequestDTO saveInspectionRowRequestDTO, RiRecord siRecord) throws IllegalAccessException, InvocationTargetException, Exception {
        if (isNull(saveInspectionRowRequestDTO)) {
            throw new IllegalArgumentException(DebugUtility.objToString(saveInspectionRowRequestDTO, SaveSourceInspectionRowRequestDTO.class));
        }
        if (isNull(siRecord)) {
            throw new IllegalArgumentException(DebugUtility.objToString(siRecord, RiRecord.class));
        }

        logger.log(Level.DEBUG, "saveGHostTrans");
        SiInitiateResponseDTO inspectionResponseDTO = new SiInitiateResponseDTO();
        BeanUtils.copyProperties(saveInspectionRowRequestDTO, inspectionResponseDTO);
        BeanUtils.copyProperties(siRecord, inspectionResponseDTO);
        //inspectionResponseDTO.setOrderNum(siRecord.getWorkOrder());
        // inspectionResponseDTO.setOperation(siRecord.getOperationCode());
        // inspectionResponseDTO.setSubStepOrder(siRecord.getStepOrder());
        List<SiSerialDTO> snList = new ArrayList();
        SiSerialDTO sn;
        logger.log(Level.DEBUG, "saveGHostTrans getSerialNumbers");
        for (SiSerialNumberSaveDTO serialDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
            sn = new SiSerialDTO();
            sn.setSerialNum(serialDTO.getSerialNum());
            sn.setMrpStatus(serialDTO.getMrpStatus());
            sn.setRiTransactSn(serialDTO.getRiTransactSn());
            snList.add(sn);
        }
        inspectionResponseDTO.setSerialList(snList);
        inspectionResponseDTO.setRiRecord(siRecord);

        logger.log(Level.DEBUG, "callsaveGHostTrans");
        saveGHostTrans(inspectionResponseDTO, siRecord.getRisn(), siRecord.getHostOrderNumber(), siRecord.getDateCompleted());
    }

    private void saveGHostTrans(SiInitiateResponseDTO inspectionResponseDTO, long risn, String hostOrderNumber, Date dateCompleted) throws IllegalAccessException, InvocationTargetException, Exception {
        GHostTrans gHostTrans = new GHostTrans();
        org.apache.commons.beanutils.BeanUtils.copyProperties(gHostTrans, inspectionResponseDTO);
        logger.log(Level.DEBUG, "set gHostTrans data");
        gHostTrans.setTranstat("R");
        gHostTrans.setModuleCode("RI");
        gHostTrans.setQaOrderNumber(((inspectionResponseDTO != null && inspectionResponseDTO.getRiRecord() != null) ? inspectionResponseDTO.getRiRecord().getPoNumber() : null));
        // gHostTrans.setOperationCode(inspectionResponseDTO.getOperation());
        // gHostTrans.setStepOrderSub(inspectionResponseDTO.getSubStepOrder());
        gHostTrans.setOpControlInspection("F");
        gHostTrans.setOpControlManufacturing("F");
        gHostTrans.setOpControlOsp("F");
//        gHostTrans.setQtyAccepted(new BigDecimal(0L));
//        gHostTrans.setQtyMrb(new BigDecimal(0L));
        gHostTrans.setQtyRejected(new BigDecimal(0L));
        gHostTrans.setQtyScrap(new BigDecimal(0L));
        gHostTrans.setInspId(risn);
        gHostTrans.setDateModified(dateUtils.getCurrentUTCDate());
        if ("C".equals(inspectionResponseDTO.getInspStatus())) {
            gHostTrans.setDateCompleted(dateCompleted);

        }
        gHostTrans.setInspBy(inspectionResponseDTO.getInspBy());
        if (inspectionResponseDTO.getRiRecord() != null && EnumTypes.MRP_TYPE.TIPQA.getValue().equals(inspectionResponseDTO.getRiRecord().getHostMrpType())) {
            timeZoneConvertService.convertTimeZoneForGHostTrans(gHostTrans);
        }
        logger.log(Level.DEBUG, "save gHostTrans data");
        long gHostTransPk = inspectionDAO.saveGHostTrans(gHostTrans);

        for (SiSerialDTO serialDTO : inspectionResponseDTO.getSerialList()) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();

            logger.log(Level.DEBUG, "set gHostTransDisp data");
            gHostTransDisp.setTranstat("R");
            gHostTransDisp.setModuleCode("RI");
            gHostTransDisp.setinspId(risn);
            gHostTransDisp.setDisposition(serialDTO.getMrpStatus());
            gHostTransDisp.setQuantity(new BigDecimal(1L));
            gHostTransDisp.setBusinessUnit(inspectionResponseDTO.getBusinessUnit());
            gHostTransDisp.setQaOrderNumber(inspectionResponseDTO.getRiRecord().getPoNumber());
            gHostTransDisp.setSerialNum(serialDTO.getSerialNum());
            gHostTransDisp.setHostOrderNumber(hostOrderNumber);
            gHostTransDisp.setdateModified(dateUtils.getCurrentUTCDate());
            gHostTransDisp.setgHostTransPk(gHostTransPk);
            if (inspectionResponseDTO.getRiRecord() != null && EnumTypes.MRP_TYPE.TIPQA.getValue().equals(inspectionResponseDTO.getRiRecord().getHostMrpType())) {
                timeZoneConvertService.convertTimeZoneForGHostTransDisp(gHostTransDisp);
            }
            logger.log(Level.DEBUG, "save gHostTransDisp data");
            inspectionDAO.saveGHostTransDisp(gHostTransDisp);
        }
    }
    
    public SiStdLinesResponseDTO getStandardText(SiStdLinesRequestDTO req) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GStandardText> caStandardTexts = gStandardTextDAO.getStandardText(businessUnitList, req.getAppliesToRiCriteria());
        SiStdLinesResponseDTO response = new SiStdLinesResponseDTO();
        response.setStandardTexts(caStandardTexts);
        return response;
    }
    
    public SiPwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{
        
        RiPwadmin riPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), RiPwadmin.class);
        SiPwAdminResponseDTO response = new SiPwAdminResponseDTO();
        response.setRiPwAdmin(riPwadmin);
        return response;
    }

    private void insertRecordOnDmWhere(RiRecord siRecord, String critCode, long currAttGrp) throws SQLException {

        DmWhereUsedRequestDTO dmWhereUsedRequestDTO = new DmWhereUsedRequestDTO();
        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO();
        dmWhereUsedDTO.setModuleType("RI");
        dmWhereUsedDTO.setBusinessUnit(siRecord.getBusinessUnit());
        dmWhereUsedDTO.setAttachmentGrp(currAttGrp);
        dmWhereUsedDTO.setPrevAttachGrp(0L);
        dmWhereUsedDTO.setAttachBarName("Inserted Criteria Instructions");
        dmWhereUsedDTO.setSeqSuppNum(String.valueOf(siRecord.getRisn()));
        dmWhereUsedDTO.setPartAssetNum(siRecord.getPartNumber());
        dmWhereUsedDTO.setCritTaskSerial(critCode);
        dmWhereUsedDTOList.add(dmWhereUsedDTO);
        dmWhereUsedRequestDTO.setDmWhereUsedDTOList(dmWhereUsedDTOList);
        dmDocumentService.updateDmWhereUsedList(dmWhereUsedRequestDTO);
    }

}
