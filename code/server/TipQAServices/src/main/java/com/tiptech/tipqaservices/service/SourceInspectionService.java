/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ContractDAO;
import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemClauseDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.RiReceiverClauseDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiResultDAO;
import com.tiptech.tipqadatamodel.dao.RiSerialsDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.RiSrcResultDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SrPnCertDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiReceiverClause;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiResult;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.facade.CriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.CriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.RiCommCritIntfc;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.SerialDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SiInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.SiInitiateResponseDTO;
import com.tiptech.tipqaservices.dto.SiListRequestDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import com.tiptech.tipqaservices.dto.SiRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.SiRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.helper.DTOHelper;
import static com.tiptech.tipqaservices.service.InspectionService.logger;
import com.tiptech.tipqaservices.util.CalculationHelper;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static oracle.jrockit.jfr.events.Bits.longValue;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import com.tiptech.tipqaservices.util.DebugUtility;
import static java.util.Objects.isNull;
import static java.util.Objects.nonNull;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionSaveCritDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.SiInspectionSaveCritDTO;
import com.tiptech.tipqaservices.dto.SiSerialNumberSaveDTO;
import java.lang.reflect.InvocationTargetException;
import java.util.Objects;
import org.apache.logging.log4j.Level;
import org.springframework.util.StringUtils;

/**
 *
 * @author Anand
 */

@Service(value = "SourceInspectionService")
@Scope("singleton")
public class SourceInspectionService {
     
    @Autowired
    private RiRecordDAO riRecordDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private RiPoLineItemDAO riPoLineItemDAO;
    
    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private RiSetupDAO riSetupDAO;
    
    @Autowired
    private GManufacturerDAO gManufacturerDAO;
    
    @Autowired
    private UserService userService;
    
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
    private RiSrcResultDAO riSrcResultDAO;
    
    @Autowired
    private RiReceiverClauseDAO riReceiverClauseDAO;
    
    @Autowired
    private RiResultDAO riResultDAO;
    
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private InspectionService inspectionService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SnProcService snProcService;
    
    @Autowired
    private ContractDAO contractDAO;
    
    @Autowired
    private ToolUsageService toolUsageService;
    
    @Autowired
    private RecordLockingService recordLockingService;
      
    public SiListResponseDTO getSiList(SiListRequestDTO request) throws Exception{
        SiListResponseDTO response = new SiListResponseDTO();
        List<RiRecord> siResults = riRecordDAO.getSiRecords(request.getBusinessUnit(),request.getSupplier());
        //Set Pwadmin object for SI in response
        RiPwadmin riPwadmin = securityDAO.getPwadmin(request.getSecurityGroups(), request.getBusinessUnit(), RiPwadmin.class);
        response.setRiPwadmin(riPwadmin);
        response.setSiRecords(siResults);
        return response;
    }
    
    public SiCreateBeginResponseDTO getSiconfig(SiCreateBeginRequestDTO request) throws Exception{
        SiCreateBeginResponseDTO response = new SiCreateBeginResponseDTO();
        RiSetup siConfig = riSetupDAO.getSiConfig(request.getBusinessUnit());
        List<GManufacturer> gManufacturer = gManufacturerDAO.getManufacturer(request.getBusinessUnit(), userService.getParentBusinessUnit(request.getBusinessUnit()));
        
        response.setgManufacturer(gManufacturer);
        response.setRiSetup(siConfig);
        return response;
    }
    
    public SiCreateResponseDTO SiCreate(SiCreateRequestDTO request) throws Exception{
        SiCreateResponseDTO response = new SiCreateResponseDTO();
        boolean isSuccess = false;
        RiRecord siRecord = new RiRecord();
        org.springframework.beans.BeanUtils.copyProperties(request, siRecord);        
        siRecord.setRStatus("A");
        siRecord.setFromHost("F");
        siRecord.setInspStatus("W");
        siRecord.setInspOrigin("S");
        siRecord.setSerializedFrmHst("F");
        siRecord.setAttachmentGrp(0);
        siRecord.setReinspect("F");
        siRecord.setUsedInZ14Samp("F");
        siRecord.setUsedInAutoSamp("F");
        siRecord.setAutoReceiver("F");
        siRecord.setRevision(0);
        siRecord.setIsKeyDataModified("F");
        siRecord.setHasInspectorAttach("F");
        siRecord.setIsLotControlled("F");
        siRecord.setLotControlledFromHost("F");
        siRecord.setPurchDetailViewed("F");
        siRecord.setPurchAttachmentGrp(0);
        siRecord.setSerializedDateCd("F");
        siRecord.setIsLotSerial("F");
        siRecord.setInspRequired("T");
        siRecord.setQtyOpen(request.getLotQty());
        siRecord.setQtyAccepted(BigDecimal.ZERO);
        siRecord.setQtyRejected(BigDecimal.ZERO);
        siRecord.setQtyScrap(BigDecimal.ZERO);
        siRecord.setQtyMrb(BigDecimal.ZERO);
        siRecord.setIitype("O");
        siRecord.setTimeSpent(longValue(0));
        siRecord.setSrcDateInserted(dateUtils.getCurrentDBDate());
        siRecord.setSrcTotalQtyRcvd(BigDecimal.ZERO);
        siRecord.setSrcFullyReceived("F");
        siRecord.setDateModified(dateUtils.getCurrentDBDate());
        siRecord.setQtyDestroyed(BigDecimal.ZERO);
        siRecord.setOrigLotQty(BigDecimal.ZERO);
        
        isSuccess = riRecordDAO.createSIRecord(siRecord);
        response.setIsSuccess(isSuccess);
                                
        emailService.createEmailRecord(siRecord.getReceiverNum(), "RI", request.getWhoResp(), "NEW", 
          siRecord.getWhoModified(),siRecord.getBusinessUnit() ,siRecord.getPartNumber() , null, 
          null, siRecord.getRisn(), 0, null,  siRecord.getDueDate(), 
          null, null,  false, false);
        
        return response;
    }
    
    public SiRecordsResponseDTO getSIRecord(SiRecordsRequestDTO request) throws Exception{
        SiRecordsResponseDTO response = new SiRecordsResponseDTO();
        RiPoLineItem siRecord = riPoLineItemDAO.getSiRecordsForPO(request.getBusinessUnit(),request.getSupplier(),request.getPoNumber(),request.getPoLine(), request.getReqPoLineNumSi());
        if(siRecord.getPartNumber()!= null){
         GItemMaster siItem = itemDAO.getItemMaster(siRecord.getPartNumber(),request.getBusinessUnit(),request.getMasterBusinessUnit());
          response.setSiPartRecord(siItem);
        }
        GVendorSites vendorDetails = gVendorSitesDAO.getVendorDetails(request.getBusinessUnit(),request.getSiteCode());
        response.setVendorDetails(vendorDetails);
        response.setSiRecord(siRecord);
        return response;
    }
     
    public SiIdentificationResponseDTO getSiIdentification(SiIdentificationRequestDTO request) throws Exception{
         SiIdentificationResponseDTO response = new SiIdentificationResponseDTO();
         
         GItemMaster siItem = itemDAO.getItemMaster(request.getPartNumber(),request.getBusinessUnit(),request.getMasterBusinessUnit());
         RiRecord siRecord = riRecordDAO.getSiRecordByRisn(request.getRisn(),request.getBusinessUnit(),request.getSupplier());
         RiSetup siConfig = riSetupDAO.getSiConfig(request.getBusinessUnit());
        
        if("S".equals(request.getInspStatus())){
            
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

//            if (!"C".equals(ipRecord.getInspStatus()) || (ipPwadmin != null && "T".equals(ipPwadmin.getEditClosedInsp()) && "C".equals(ipRecord.getInspStatus()))) {
//                RecordLockingResponseDTO recordLockingResponseDTO
//                        = recordLockingService.lockRecord(
//                                inspectionListingRequestDTO.getIpsn(),
//                                "IP",
//                                inspectionListingRequestDTO.getLoginId(),
//                                inspectionListingRequestDTO.getBusinessUnit());
//
//                recordLockOk = recordLockingResponseDTO.isSuccess();
//                if (!recordLockOk) {
//                    errorMessage = recordLockingResponseDTO.getMessage();
//                    inspectionResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//                }
//            }
            
            if (errorMessage != "") {
                response.setMessage(response.getMessage() + ". " + errorMessage);
            }
            BeanUtils.copyProperties(response, siRecord);
        //    inspectionResponseDTO.setIpType(ipRecord.getIptype()); //ipRecord iptype is all lower case and doesn't copy. 
            //If ipTypeDBObj == null return error. 
        //    inspectionResponseDTO.setIpTypeObj(ipTypeDBObj);

        //    IpSetup ipSetup = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
         //   inspectionResponseDTO.setIpSetup(ipSetup);
            
            response = getInspectionRecord(response,
                    request,
                    siConfig);
        }
        
        List<GSkillsToEmp> gSkillsToEmpList
                = userService.getGSkillsToEmpList(
                        request.getWhoModified(),
                        request.getBusinessUnit());
        response.setgSkillsToEmpList(gSkillsToEmpList);
        
        //TODO Need to uodate
//        List<GDefectCodes> gDefectCodeList
//                = inspectionDAO.getDefectCodeList(request.getBusinessUnit(),
//                        request.getMasterBusinessUnit(),
//                        siRecord.getUseProcessToDefect(),
//                        siRecord.getUseDefectLocRel(),
//                        response.getProcessCodeList());  //mob 10/4/2016 #33271

//        List<DefectCodeDTO> defectCodeDTOList = new ArrayList();
//        for (GDefectCodes dto : gDefectCodeList) {
//            DefectCodeDTO defectCodeDTO = new DefectCodeDTO();
//            defectCodeDTO.setBusinessUnit(dto.getBusinessUnit());
//            defectCodeDTO.setDefectCode(dto.getDefectCode());
//            defectCodeDTO.setDefLongDesc(dto.getDefLongDesc());
//            defectCodeDTOList.add(defectCodeDTO);
//        }
//        inspectionResponseDTO.setDefectCodeList(defectCodeDTOList);

//        String allowIpUseCriteriaStatus = inspectionListingRequestDTO.getConsolidatedSecurityGroup().getAllowIpUseCriteriaStatus();
//        List<GOperationStatus> gOperationStatusList
//                = inspectionDAO.getGOperationStatus(
//                        inspectionListingRequestDTO.getBusinessUnit(), 
//                        inspectionListingRequestDTO.getMasterBusinessUnit(),
//                        allowIpUseCriteriaStatus);
//        inspectionResponseDTO.setgOperationStatusList(gOperationStatusList);
        
        //JPC 8/18/16 ID#33332 IP Record Tools. 
//        List<IpToolUsageDTO> toolUsageList = ipToolUsageDAO.getIpToolUsage(inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getIpsn());
//        inspectionResponseDTO.setIpToolUsageData(toolUsageList);
              
      //  return inspectionResponseDTO;
            

            //TODO used save criteria record to load in UI
        //}
         
         response.setRiRecord(siRecord);
         response.setRiSetup(siConfig);
         response.setSiPartRecord(siItem);
         return response;
    }
    
    private SiIdentificationResponseDTO getInspectionRecord(SiIdentificationResponseDTO response, SiIdentificationRequestDTO request, RiSetup riSetup) throws Exception {

        if (response.getPartGroup() == null || response.getCommRefNum() == null) {
            GItemMaster gItemMaster = itemDAO.getItemMaster(request.getPartNumber(), request.getBusinessUnit(), request.getMasterBusinessUnit());
            if (StringUtils.isEmpty(response.getPartGroup())) {
                response.setPartGroup(gItemMaster.getPartGroup());
            }
            if (StringUtils.isEmpty(response.getCommRefNum())) {
                response.setCommRefNum(gItemMaster.getCommRefNum());
            }
            response.setPartDesc(gItemMaster.getPartDesc());
        }

        // loading serial numbers
        List<RiTransact> siTransactionList = transactionDAO.getRiTransactionList(request.getBusinessUnit(), request.getRisn());
        for (RiTransact riTransact : siTransactionList) {
            SerialDTO serialDTO = new SerialDTO();
            serialDTO.setDateTransact(riTransact.getDateTransact());
            serialDTO.setIpTransactSn(riTransact.getRiTransactSn());
            serialDTO.setMrpStatus(riTransact.getRStatus()); //TODO Need to confirm 
           // serialDTO.setSerialNum(riTransact.getSerialNum()); TODO need to update
            serialDTO.setChildNcsn(riTransact.getRiNcsn());  //JPC 4/6/16 ID#31949
            //response.getSerialList().add(serialDTO);// TODO need to update
        }

        // load existing ip criteria
        response.setLotQty(request.getLotQty());
        List<RiResult> riResultList = riResultDAO.getRiResultList(request.getBusinessUnit(), request.getRisn());
     
        List<SourceInspectionCriteriaDTO> siCriteriaDTOList = transformIpResults(riResultList, riSetup, response);
        response.setSiCriteriaDTO(siCriteriaDTOList);

        return response;
    }
    
    private List<SourceInspectionCriteriaDTO> transformIpResults(List<RiResult> riResultList, RiSetup riSetup, SiIdentificationResponseDTO response) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaDTOList = new ArrayList();
        Long lotQty = Long.valueOf(response.getLotQty());
       // IpSetup ipSetup = inspectionResponseDTO.getIpSetup();
        
        for (RiResult riResult : riResultList) {
            SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO = new SourceInspectionCriteriaDTO();
            CriteriaIntfc riCriteria = null;
            RiCommCritIntfc riCommCrit = null;

            BeanUtils.copyProperties(riResult, sourceInspectionCriteriaDTO);

            sourceInspectionCriteriaDTO.setPk(riResult.getRiResultPk());
            sourceInspectionCriteriaDTO.setLoginID(riResult.getLoginId());
            sourceInspectionCriteriaDTO.setCritSN(riResult.getCritSn());

            sourceInspectionCriteriaDTO.setAttachmentGrp(riResult.getInstAttachmentGrp());

            // get Memo Text
            if (!Objects.isNull(sourceInspectionCriteriaDTO.getResultMtsn()) && sourceInspectionCriteriaDTO.getResultMtsn() != 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("IP");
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
                    riCriteria = inspectionDAO.getSiCriteria(riResult.getCritSn(), riResult.getCritRev(), riResult.getOriginatingBusinessUnit());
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
                    sourceInspectionCriteriaDTO.setMinDecimalPrecision(riCriteria.getMinimumDecimalPrecision());
                    sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
                    sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
                    sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
                    sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
                    //Use sample size from ip_result, don't recalculate.
                    //BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), new Long(lotQty.longValue()));
                    //inspectionCriteriaDTO.setSampleSize(sampleSize.longValue());
                    if ("S".equals(riResult.getCritType())) {
                        sourceInspectionCriteriaDTO.setPeriodType(riCriteria.getPeriodType());
                    }

            } else {  //Common Criteria. 
                riCommCrit = null;  //JPC 4/4/16 ID#32281 If criteria approval is enabled then pull criteria info from history.
                if (!"T".equalsIgnoreCase(riSetup.getReqCritApproval())) {
                    riCommCrit = inspectionDAO.getSiCommCriteria(riResult.getCritCode(), riResult.getCritRev(), riResult.getOriginatingBusinessUnit());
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
                    //inspectionCriteriaDTO.setSampleSize(sampleSize.longValue());
                }
            }

            sourceInspectionCriteriaDTOList.add(sourceInspectionCriteriaDTO);
        }
        // remove duplicate entries
        sourceInspectionCriteriaDTOList = removeDuplicates(sourceInspectionCriteriaDTOList);
        //Sort based on sort order. 
        sourceInspectionCriteriaDTOList = sortCriteria(sourceInspectionCriteriaDTOList);

        // Add measurements
//        List<RiNumResult> riNumResultList = null;
//        if (riResultList.size() > 0) {
//            RiResult firstRiResult = riResultList.get(0);
//            riNumResultList = inspectionDAO.getRiNumResultByRISN(firstRiResult.getRisn(), firstRiResult.getBusinessUnit());
//        }
//        long rowOrder = 1;
//        List<SourceInspectionCriteriaDTO> criteriaAndMeasurementCombinedList = new ArrayList();
//        for (SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO : sourceInspectionCriteriaDTOList) {
//            boolean measurementWasFound = false;
//            for (RiNumResult riNumResult : riNumResultList) {
//                if (sourceInspectionCriteriaDTO.getCritCode().equals(riNumResult.getCritCode()) && 
//                        sourceInspectionCriteriaDTO.getCritSN().equals(riNumResult.getCritSn()) && 
//                        sourceInspectionCriteriaDTO.getCritType().equals(riNumResult.getCritType())) {
//                    measurementWasFound = true;
//                    SourceInspectionCriteriaDTO inspectionCriteriaWithMeasurementDTO = new SourceInspectionCriteriaDTO();
//                    PropertyHelper.copyProperties(sourceInspectionCriteriaDTO, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames(sourceInspectionCriteriaDTO));
//                    PropertyHelper.copyProperties(riNumResult, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames(riNumResult));
//                    inspectionCriteriaWithMeasurementDTO.setSerialNumber(riNumResult.getSerialNum());
//
////                    inspectionCriteriaWithMeasurementDTO.setRowOrder(ipNumResult.getDisplayNumber() == null ? rowOrder :ipNumResult.getDisplayNumber());
//                    inspectionCriteriaWithMeasurementDTO.setRowOrder(rowOrder++);
//                    criteriaAndMeasurementCombinedList.add(inspectionCriteriaWithMeasurementDTO);
//                }
//            }
//            if (!measurementWasFound) {
//                sourceInspectionCriteriaDTO.setRowOrder(rowOrder++);
//                long sampleSize = sourceInspectionCriteriaDTO.getSampleSize() == 0 ? 1 : sourceInspectionCriteriaDTO.getSampleSize();
//                List<String> serials = new ArrayList();
//                if ("T".equalsIgnoreCase(ipType.getRequireSerialMeasurements())
//                        && (sourceInspectionCriteriaDTO.getSerialList().size() == 1
//                        || ((sourceInspectionCriteriaDTO.getSerialList().size() > 1) && (lotQty.compareTo(Long.valueOf(sampleSize)) == 0)))) {
//                    for (SerialDTO sn : sourceInspectionCriteriaDTO.getSerialList()) {
//                        serials.add(sn.getSerialNum());
//                    }
//                }
//                Collections.sort(serials);
//                List<InspectionSaveCritDTO> inspSaveCritDTO = generateRequiredMeasurementRows(sourceInspectionCriteriaDTO, serials, inspectionResponseDTO.getIpsn());
//                if(inspSaveCritDTO != null && inspSaveCritDTO.size() > 0){
//                    criteriaAndMeasurementCombinedList.addAll(inspSaveCritDTO);
//                }
//                else{
//                    //Nothing was added to the list. Decrement rowOrder back to previous value.
//                    rowOrder--;
//                }
//            }
//        }
          return sourceInspectionCriteriaDTOList;
        //return criteriaAndMeasurementCombinedList;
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
    
    public SiInitiateResponseDTO SiCritInitiate(SiInitiateRequestDTO request) throws Exception{
        SiInitiateResponseDTO response = new SiInitiateResponseDTO();
        GItemMaster siItem = itemDAO.getItemMaster(request.getPartNumber(),request.getBusinessUnit(),request.getMasterBusinessUnit());
        RiRecord siRecord = riRecordDAO.getSiRecordByRisn(request.getRisn(),request.getBusinessUnit(),request.getSupplier());
        RiSetup siConfig = riSetupDAO.getSiConfig(request.getBusinessUnit());
        SrPnCert srPnCert= srPnCertDAO.getRecordByPN(request.getBusinessUnit(),request.getPartNumber(), request.getSupplier());
        GVendorSurvey supplierRecord = gVendorSurveyDAO.getSupplierRecord(request.getBusinessUnit(),request.getSupplier());
        
    if("F".equals(siConfig.getIgnoreCritCert())){      
       this.checkSuppPNCert(siConfig, srPnCert, supplierRecord, request);
    }
        
    if("W".equals(request.getInspStatus())){
        
        performInitialSaveAndUpdateResponse(response, request, siConfig);
        
    }
    List<GSkillsToEmp> gSkillsToEmpList
                = userService.getGSkillsToEmpList(
                        request.getWhoModified(),
                        request.getBusinessUnit());
        response.setgSkillsToEmpList(gSkillsToEmpList);

        //TODO need to update
//        List<GDefectCodes> gDefectCodeList
//                = inspectionDAO.getDefectCodeList(request.getBusinessUnit(),
//                        request.getMasterBusinessUnit(),
//                        ipTypeDBObj.getUseProcessToDefect(),
//                        ipTypeDBObj.getUseDefectLocRel(),
//                        response.getProcessCodeList());  //mob 10/4/2016 #33271

//        List<DefectCodeDTO> defectCodeDTOList = new ArrayList();
//        for (GDefectCodes dto : gDefectCodeList) {
//            DefectCodeDTO defectCodeDTO = new DefectCodeDTO();
//            defectCodeDTO.setBusinessUnit(dto.getBusinessUnit());
//            defectCodeDTO.setDefectCode(dto.getDefectCode());
//            defectCodeDTO.setDefLongDesc(dto.getDefLongDesc());
//            defectCodeDTOList.add(defectCodeDTO);
//        }
//        inspectionResponseDTO.setDefectCodeList(defectCodeDTOList);

//        String allowIpUseCriteriaStatus = inspectionListingRequestDTO.getConsolidatedSecurityGroup().getAllowIpUseCriteriaStatus();
//        List<GOperationStatus> gOperationStatusList
//                = inspectionDAO.getGOperationStatus(
//                        inspectionListingRequestDTO.getBusinessUnit(), 
//                        inspectionListingRequestDTO.getMasterBusinessUnit(),
//                        allowIpUseCriteriaStatus);
//        inspectionResponseDTO.setgOperationStatusList(gOperationStatusList);
//        
//        //JPC 8/18/16 ID#33332 IP Record Tools. 
//        List<IpToolUsageDTO> toolUsageList = ipToolUsageDAO.getIpToolUsage(inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getIpsn());
//        inspectionResponseDTO.setIpToolUsageData(toolUsageList);
//     
        return response;
    }
    
    private void checkSuppPNCert(RiSetup siConfig, SrPnCert srPnCert, GVendorSurvey supplierRecord,SiInitiateRequestDTO request){
         
            if("B".equals(siConfig.getUseSupOrPnCert())){
                if("T".equals(srPnCert.getCertificationFlag())){
                    request.setIsCriteriaCert("T");
               }
               else if("T".equals(supplierRecord.getCertificationFlag())){
                    request.setIsCriteriaCert("T");
               }
            }else if("P".equals(siConfig.getUseSupOrPnCert())){
                if("T".equals(srPnCert.getCertificationFlag())){
                    request.setIsCriteriaCert("T");
               }
            }else if("S".equals(siConfig.getUseSupOrPnCert())){
                if("T".equals(supplierRecord.getCertificationFlag())){
                    request.setIsCriteriaCert("T");
                }                
            }
    }
  
    public class SiCriteriaComparator implements Comparator<SourceInspectionCriteriaDTO> {
    public int compare(SourceInspectionCriteriaDTO c1, SourceInspectionCriteriaDTO c2) {
        int value1 = c1.getSpecGrpOrd().compareTo(c2.getSpecGrpOrd());
        if (value1 == 0) {
            int value2 = c1.getCommGrpOrd().compareTo(c2.getCommGrpOrd());
            if (value2 == 0) {
                int value3 = c1.getPgrpGrpOrd().compareTo(c2.getPgrpGrpOrd());
                if (value3 == 0) {
                    return c1.getClauseGrpOrd().compareTo(c2.getClauseGrpOrd());
                } else
                    return value3;                
            } else
                return value2;
        }
        return value1;
    }
}
    
    private void performInitialSaveAndUpdateResponse(SiInitiateResponseDTO siInitiateResponseDTO, SiInitiateRequestDTO siInitiateRequestDTO,RiSetup riSetup) throws Exception{
        
        BigDecimal quantityCount = new BigDecimal(0L);
        LocalDateTime periodDate = null;
        Date currentDBDate = dateUtils.getCurrentDBDate();
        LocalDateTime currentDate = LocalDateTime.ofInstant(currentDBDate.toInstant(), ZoneId.systemDefault());
        
        createInspectionAndUpdateResponse(siInitiateResponseDTO, siInitiateRequestDTO, riSetup);
        
        if (!siInitiateResponseDTO.getSiCriteriaDTO().isEmpty()) {
        // Save all criteria codes
        for (SourceInspectionCriteriaDTO siCriteriaDTO : siInitiateResponseDTO.getSiCriteriaDTO()) {
            RiSrcResult riSrcResult = new RiSrcResult();
            riSrcResult.setSrcsn(siInitiateResponseDTO.getRiRecord().getRisn());
            riSrcResult.setCritCode(siCriteriaDTO.getCritCode());
            //riSrcResult.setCritRev(); //TODO Need to update
            riSrcResult.setPassQty(BigDecimal.ZERO); //TODO need to update
            riSrcResult.setBusinessUnit(siInitiateResponseDTO.getRiRecord().getBusinessUnit());
            riSrcResult.setOriginatingBusinessUnit(siInitiateResponseDTO.getRiRecord().getBusinessUnit());
            riSrcResult.setIntCritType("N");
            riSrcResult.setFaiComplete("F");
            riSrcResultDAO.saveSiCritResults(riSrcResult);
        }
        
        //Save Serials numbers 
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
        
        // Updating SI Record    
        RiRecord siRecord = new RiRecord();
        org.springframework.beans.BeanUtils.copyProperties(siInitiateResponseDTO.getRiRecord(), siRecord);        
        siRecord.setInspStatus("S");
        siRecord.setDateModified(dateUtils.getCurrentDBDate());
        siRecord.setRevision(1L);
        siRecord.setRStatus("A");
        siRecord.setQtyRejected(BigDecimal.ZERO);
        siRecord.setQtyScrap(BigDecimal.ZERO);
        siRecord.setAuditCommentsMtsn(0L);
        siRecord.setOrigLotQty(BigDecimal.ZERO);
        siRecord.setIsTextRevised("F");
        siRecord.setIsAttachmentRevised("F");
        siRecord.setRevision(1L);
        siRecord.setWhoModified(siInitiateResponseDTO.getLoginId());
        
        riRecordDAO.UpdateSIRecord(siRecord);
          
        
        // Save Begin and End SN record
        RiTransact riTransact = null;
        riTransact = new RiTransact();
        riTransact.setReceiverNum(siInitiateResponseDTO.getRiRecord().getReceiverNum());
        riTransact.setBusinessUnit(siInitiateResponseDTO.getRiRecord().getBusinessUnit());
        riTransact.setPartNumber(siInitiateResponseDTO.getRiRecord().getPartNumber());
        riTransact.setBeginningSn(siInitiateRequestDTO.getBeginningSn());
        riTransact.setEndingSn(siInitiateRequestDTO.getEndingSn());
        riTransact.setDateTransact(dateUtils.getCurrentDBDate());
        riTransact.setWhoResp(siInitiateRequestDTO.getWhoModified());
        riTransact.setUidConfirmed("F");
        riTransact.setRStatus("A");
        riTransact.setQtySn(siInitiateResponseDTO.getRiRecord().getLotQty());
        riTransact.setAction("O");
        riTransact.setUsedInReceipt("F");
        riTransact.setUidConfirmed("F");
        //riTransact.setLotCode(lotCode); TODO need to update
        //riTransact.setHostTransQty(BigDecimal.ONE); TODO need to update
        riTransact.setRevision(siInitiateResponseDTO.getRiRecord().getRevision());
        //riTransact.setHostSerialLotSubKey((0));

        transactionDAO.saveSiTransact(riTransact);
        
         List<SourceInspectionCriteriaDTO> critList = new ArrayList();

        for (SourceInspectionCriteriaDTO dto : siInitiateResponseDTO.getSiCriteriaDTO()) {
            RiResult riResult = new RiResult();
            riResult = DTOHelper.riCriteriaToRiResult(riResult, dto);
            riResult.setRisn(siRecord.getRisn());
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
            riResultDAO.saveRiResult(riResult);

            if (("S".equals(riResult.getCritType()) || "H".equals(riResult.getCritType())) && (!"N".equals(dto.getPeriodType()))) {
                Map criteriaMap = getInitialCriteria(riResult.getCritSn(), riResult.getBusinessUnit(), riResult.getCritRev());
                CriteriaIntfc ipCriteriaIntfc = null;
                ipCriteriaIntfc = (CriteriaIntfc) criteriaMap.get("ipCriteriaIntfc");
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
                    Instant instant = periodDate.atZone(ZoneId.systemDefault()).toInstant();
                    ipCriteriaIntfc.setDateNextLoad(Date.from(instant));

                        RiCriteria riCriteria = new RiCriteria();
                        org.apache.commons.beanutils.BeanUtils.copyProperties(riCriteria, ipCriteriaIntfc);
                        inspectionDAO.saveSiCriteria(riCriteria);

                    org.apache.commons.beanutils.BeanUtils.copyProperties(dto, ipCriteriaIntfc);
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
                if ("T".equalsIgnoreCase(riSetup.getRequireSerialMeasurements()) 
                        && (siInitiateRequestDTO.getSerials().length == 1 
                            || ((siInitiateRequestDTO.getSerials().length > 1) && (siRecord.getLotQty().compareTo(BigDecimal.valueOf(sampleSize)) == 0)))) {
                    Collections.addAll(serials, siInitiateRequestDTO.getSerials());
                    Collections.sort(serials);       
                }
                if(!"H".equals(riResult.getCritType())){
                    //TIPQA doesn't save hidden criteria in IP_NUM_RESULT
                    critList.addAll(generateRequiredMeasurementRows(dto, serials, siInitiateRequestDTO.getRisn()));
                }
            }
            siInitiateResponseDTO.setSiCriteriaDTO(critList);

        }
            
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
        long numRows = 1;
        //long displayNum = ((inputInspectionCriteriaDTO.getRowOrder() == 0) ? 1 : inputInspectionCriteriaDTO.getRowOrder());
        long sampleSize = ((inputInspectionCriteriaDTO.getSampleSize() == 0) ? 1 : inputInspectionCriteriaDTO.getSampleSize());
        
        boolean fillSerialNumber = ((serialsList != null && serialsList.size() > 0) ? true : false);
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
                    critList.add(mergeBackIpNumResult(dto,riNumResult));
                    break;
                }
            case "M":
                numRows = sampleSize;
                for (int i = 1; i <= numRows; i++) {
                    if (fillSerialNumber) {
                        if ((i-1) >= serialsList.size()){
                            serialnum = "";
                        } else {
                            serialnum = serialsList.get(i-1);
                        }
                    }                        
                    riNumResult = AppendMeasurement(dto, riNumResult, serialnum, risn, i);
                    critList.add(mergeBackIpNumResult(dto,riNumResult));
                }
                break;
            case "S":
                numRows = dto.getNumberRowsPerPiece() == 0 ? 1 : dto.getNumberRowsPerPiece();
                for (int i = 1; i <= sampleSize; i++) {
                    if (fillSerialNumber) {
                        if ((i-1) >= serialsList.size()){
                            serialnum = "";
                        } else {
                            serialnum = serialsList.get(i-1);
                        }
                    }                         
                    for (int j = 1; j <= numRows; j++) {
                        riNumResult = AppendMeasurement(dto, riNumResult, serialnum, risn, i);
                        critList.add(mergeBackIpNumResult(dto,riNumResult));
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
        riNumResult.setCritSn(dto.getCritSN());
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
        inspectionDAO.saveRiNumResult(riNumResult);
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
    
    private SiInitiateResponseDTO createInspectionAndUpdateResponse(SiInitiateResponseDTO siInitiateResponseDTO, SiInitiateRequestDTO siInitiateRequestDTO, RiSetup riTypeDBObj)throws Exception{
        GItemMaster siItem = itemDAO.getItemMaster(siInitiateRequestDTO.getPartNumber(),siInitiateRequestDTO.getBusinessUnit(),siInitiateRequestDTO.getMasterBusinessUnit());
        RiRecord siRecord = riRecordDAO.getSiRecordByRisn(siInitiateRequestDTO.getRisn(),siInitiateRequestDTO.getBusinessUnit(),siInitiateRequestDTO.getSupplier());
        List<SourceInspectionCriteriaDTO> siCriteriaDTOList = new ArrayList();
        RiSetup riSetup = riSetupDAO.getSiConfig(siInitiateRequestDTO.getBusinessUnit());
        
        GItemMaster gItemMaster = itemDAO.getItemMaster(
                siInitiateRequestDTO.getPartNumber(),
                siInitiateRequestDTO.getBusinessUnit(),
                siInitiateRequestDTO.getMasterBusinessUnit());
        
            if (gItemMaster != null) {
            siInitiateResponseDTO.setPartGroup(gItemMaster.getPartGroup());
            siInitiateResponseDTO.setCommRefNum(gItemMaster.getCommRefNum());
            siInitiateResponseDTO.setPartCriticalityCode(gItemMaster.getPartCriticalityCode());
            siInitiateResponseDTO.setPartDesc(gItemMaster.getPartDesc());

            //Added missing assignment; for FactoryCode, fallback is ItemMaster
            if (isNullorEmpty(siInitiateResponseDTO.getFactoryCode()) && nonNull(gItemMaster.getFactoryCode())) {
                siInitiateResponseDTO.setFactoryCode(gItemMaster.getFactoryCode());
            }
        }
            
        if("P".equals(riSetup.getInvokeTraceControl()) && "T".equals(gItemMaster.getTraceBySerialNumber()) && siInitiateRequestDTO.getSerials().length <= 0){
                logger.error("The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create an IP Inspection");
                siInitiateResponseDTO.setMessage("The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create an IP Inspection");
                siInitiateResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO); 
        }
        else{
            
            siInitiateResponseDTO.setInspStatus("S");
            siInitiateResponseDTO.setFromHost("F");
            siInitiateResponseDTO.setSerializedFrmHst("F");
            siInitiateResponseDTO.setIsLotControlled("F");
            siInitiateResponseDTO.setLotResultMtsn(0L);
            
            if (siInitiateRequestDTO.getSerials().length > 0) {
            siInitiateRequestDTO.setLotQty(siInitiateRequestDTO.getSerials().length);
            }
            siInitiateResponseDTO.setLotQty(siInitiateRequestDTO.getLotQty());
            siInitiateResponseDTO.setQtyAccepted(BigDecimal.ZERO);
            siInitiateResponseDTO.setQtyMrb(BigDecimal.ZERO);
            
            siInitiateResponseDTO.setIsSerialized("F");
            if (siInitiateRequestDTO.getSerials() != null
                    && siInitiateRequestDTO.getSerials().length > 0) {
                siInitiateResponseDTO.setIsSerialized("T");
            }
            SerialDTO serialDTO = null;
            for (String serialNum : siInitiateRequestDTO.getSerials()) {
                serialDTO = new SerialDTO();
                BeanUtils.copyProperties(siInitiateResponseDTO, serialDTO);
                serialDTO.setSerialNum(serialNum);
              //  siInitiateResponseDTO.getSerialList().add(serialDTO); //TODO need to check
            }
            
            siInitiateResponseDTO.setInspBy(siInitiateRequestDTO.getWhoModified());
            siInitiateResponseDTO.setStartedBy(siInitiateRequestDTO.getWhoModified());
            siInitiateResponseDTO.setWhoModified(siInitiateRequestDTO.getWhoModified());
            siInitiateResponseDTO.setrStatus("A");
            siInitiateResponseDTO.setAttachmentGrp(0L);
            siInitiateResponseDTO.setReinspect("F");
            siInitiateResponseDTO.setUsedInZ14Samp("F");
            siInitiateResponseDTO.setIsKeyDataModified("F");
            siInitiateResponseDTO.setCheckedOut("F");
            siInitiateResponseDTO.setCopiedOffline("F");
            siInitiateResponseDTO.setMrpStatus("O");
            siInitiateResponseDTO.setDateInsp(dateUtils.getCurrentDBDate());
            
            List<RiCriteria> ipCriteriaList = criteriaDAO.getSpecificCrit(siInitiateRequestDTO.getBusinessUnit(),siInitiateRequestDTO.getSupplier(),
                    siInitiateRequestDTO.getPartNumber(),siInitiateRequestDTO.getPoLine(),
                    siInitiateRequestDTO.getPoNumber(),siInitiateRequestDTO.getPartRevision(), 
                    riSetup.getIgnorePartRev());
            
            
            siCriteriaDTOList = filterSpecificCriteria(ipCriteriaList, siInitiateResponseDTO.getLotQty(), riSetup, siInitiateRequestDTO.getBusinessUnit());

            List<RiCommCrit> criteriaFroPgrp = new ArrayList();
            List<RiCommCrit> criteriaFroClause = new ArrayList();
            List<RiCommCrit> criteriaFroCommodity = new ArrayList();
            
            List<RiCommCrit>  siComnPgrpCrit  = criteriaDAO.getCriteriaByPG(siItem.getPartGroup(), siInitiateRequestDTO.getBusinessUnit(), siInitiateRequestDTO.getIsCriteriaCert());        
            List<RiPoLineItemClause> clauseCodes = riPoLineItemClauseDAO.getClauseCodes(siInitiateRequestDTO.getBusinessUnit(),siInitiateRequestDTO.getPoNumber(),siInitiateRequestDTO.getPoLine());
            List clauseCodesList = new ArrayList();
            for(int i=0; i<clauseCodes.size(); i++){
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
            List<RiCommCrit>  siComnClauseCrit  = criteriaDAO.getCriteriaByClause( clauseCodesList, siInitiateRequestDTO.getBusinessUnit(), siInitiateRequestDTO.getIsCriteriaCert());
            List<RiCommCrit>  siComnCommCrit  = criteriaDAO.getCriteriaByComm( siItem.getCommRefNum(), siInitiateRequestDTO.getBusinessUnit(), siInitiateRequestDTO.getIsCriteriaCert());
         
            criteriaFroPgrp.addAll(siComnPgrpCrit);
            String criteriaType = "P";
            siCriteriaDTOList.addAll(loadCommonCriteria(criteriaFroPgrp, siInitiateRequestDTO.getLotQty(), criteriaType, riSetup, siInitiateRequestDTO.getBusinessUnit()));
            
            criteriaFroClause.addAll(siComnClauseCrit);
            criteriaType = "L";
            siCriteriaDTOList.addAll(loadCommonCriteria(criteriaFroClause, siInitiateRequestDTO.getLotQty(), criteriaType, riSetup, siInitiateRequestDTO.getBusinessUnit()));
            
            criteriaFroCommodity.addAll(siComnCommCrit);
            criteriaType = "C";
            siCriteriaDTOList.addAll(loadCommonCriteria(criteriaFroCommodity, siInitiateRequestDTO.getLotQty(), criteriaType, riSetup, siInitiateRequestDTO.getBusinessUnit()));
            
            if ((siCriteriaDTOList == null || siCriteriaDTOList.isEmpty())) {
            if ("T".equals(riSetup.getUseDefIfnoCrit())) {
                
                String businessUnitForCriteria = null;
                if ((siInitiateRequestDTO.getMasterBusinessUnit() == null) || (siInitiateRequestDTO.getMasterBusinessUnit().trim().length() == 0)) {
                    businessUnitForCriteria = siInitiateRequestDTO.getBusinessUnit();
                } else {
                    businessUnitForCriteria = siInitiateRequestDTO.getMasterBusinessUnit();
                }
                RiCommCritIntfc defaultCriteriaList  = criteriaDAO.getDefaultCrit(siInitiateRequestDTO.getBusinessUnit());
                siCriteriaDTOList.addAll(loadDefaultCriteria(defaultCriteriaList, siInitiateRequestDTO.getLotQty(), riSetup, siInitiateRequestDTO.getBusinessUnit()));
            } else {
                //JPC 3/8/16 ID#31948 Send message to view instead of creating inspection. 
                if (riSetup.getNoCritCmnt1() != null && riSetup.getNoCritCmnt2() != null && riSetup.getNoCritCmnt3() != null && riSetup.getNoCritCmnt1().concat(riSetup.getNoCritCmnt2()).concat(riSetup.getNoCritCmnt3()).length() > 0) {
                    siInitiateResponseDTO.setMessage(riSetup.getNoCritCmnt1().concat("\n").concat(riSetup.getNoCritCmnt2()).concat("\n").concat(riSetup.getNoCritCmnt3()));
                } else {
                    siInitiateResponseDTO.setMessage("No Criteria on file.  Please contact your System Administrator.");
                }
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
        
        AttachmentCopyRequestDTO attachmentCopyRequestDTO = null;
        AttachmentRequestDTO copyToRequestDTO = new AttachmentRequestDTO();
        AttachmentRequestDTO copyFromRequestDTO = new AttachmentRequestDTO();
        copyFromRequestDTO.setModuleType("IP");
        copyFromRequestDTO.setrStatus("A");

        for (SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO : responseDTO.getSiCriteriaDTO()) {
            if (sourceInspectionCriteriaDTO.getAttachmentGrpTemplate() > 0) {
                
                copyFromRequestDTO.setBusinessUnit(sourceInspectionCriteriaDTO.getOriginatingBusinessUnit());
                copyFromRequestDTO.setAttachmentGrp(sourceInspectionCriteriaDTO.getAttachmentGrpTemplate());
                
                attachmentCopyRequestDTO = new AttachmentCopyRequestDTO();
                attachmentCopyRequestDTO.setCopyFromAttachmentDTO(copyFromRequestDTO);
                
                org.apache.commons.beanutils.BeanUtils.copyProperties(copyToRequestDTO, copyFromRequestDTO);
                copyToRequestDTO.setBusinessUnit(responseDTO.getBusinessUnit());
                attachmentCopyRequestDTO.setCopyToAttachmentDTO(copyToRequestDTO);

                long resultAttachmentGrp = 
                        inspectionService.copyDMTemplatesToIP(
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
      
    private List<SourceInspectionCriteriaDTO> filterSpecificCriteria(List<RiCriteria> ipCriteriaList, Integer lotQty, RiSetup riSetup, String businessUnit) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaDTO = new ArrayList(ipCriteriaList.size());
        for (RiCriteria siCriteria : ipCriteriaList) {
//            assert (ipCriteria != null) : "Unexpected Scenario - ipCriteria is NULL";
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

            Date currentDBDate = dateUtils.getCurrentDBDate();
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
            sourceInspectionCriteriaDTO.setMeasurementRequired(true);
        }

        sourceInspectionCriteriaDTO.setCritGroupOrder(riSetup.getSpecGrpOrd());
        sourceInspectionCriteriaDTO.setCritCodeOrder(siCriteria.getDisplayOrder());
       // sourceInspectionCriteriaDTO.setMinimumDecimalPrecision(siCriteria.getMinimumDecimalPrecision());
       
        sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
        sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
        sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
        sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
        sourceInspectionCriteriaDTO.setDfltCritStatus(riSetup.getDfltCritStatus());
        sourceInspectionCriteriaDTO.setPassQty(0L);
        sourceInspectionCriteriaDTO.setFailQty(0L);
        sourceInspectionCriteriaDTO.setRevision(0L);
        sourceInspectionCriteriaDTO.setInternalCritType("N");
        sourceInspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(siCriteria.getPlanCode(), siCriteria.getPercentQty(), lotQty.longValue()).longValue());
        sourceInspectionCriteriaDTO.setInstructionsMTSN(siCriteria.getInstMtsn());
        sourceInspectionCriteriaDTO.setResultMtsn(0L);
        sourceInspectionCriteriaDTO.setResultAttachmentGrp(0L);

        specificCriteriaDTOList.add(sourceInspectionCriteriaDTO);

        return specificCriteriaDTOList;
    }
    
    private List<SourceInspectionCriteriaDTO> loadCommonCriteria(List<RiCommCrit> siCommonCriteriaList, Integer lotQty,String criteriaType, RiSetup riSetup, String businessUnit) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaList = new ArrayList(siCommonCriteriaList.size());
        for (RiCommCrit ipCommCritIntfc : siCommonCriteriaList) {
            SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO = new SourceInspectionCriteriaDTO();

           // org.apache.commons.beanutils.BeanUtils.copyProperties(sourceInspectionCriteriaDTO, ipCommCritIntfc);
            BeanUtils.copyProperties(ipCommCritIntfc, sourceInspectionCriteriaDTO);
            sourceInspectionCriteriaDTO.setCritSn(0L);
            sourceInspectionCriteriaDTO.setOriginatingBusinessUnit(ipCommCritIntfc.getBusinessUnit());
            sourceInspectionCriteriaDTO.setBusinessUnit(businessUnit);
            sourceInspectionCriteriaDTO.setCritType(criteriaType);
            sourceInspectionCriteriaDTO.setMeasurementRequired(ipCommCritIntfc.getMeasurementReq().equals("Y") ? true : false);
           // sourceInspectionCriteriaDTO.setMinimumDecimalPrecision(ipCommCritIntfc.getMinimumDecimalPrecision());
            sourceInspectionCriteriaDTO.setCritGroupOrder(deriveCritGroupOrder(criteriaType, riSetup));

           // sourceInspectionCriteriaDTO.setCritCodeOrder(ipCommCritIntfc.getCritCodeOrder() == null ? 0 : ipCommCritIntfc.getCritCodeOrder());
            sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
            sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
            sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
            sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
            sourceInspectionCriteriaDTO.setDfltCritStatus(riSetup.getDfltCritStatus());
            sourceInspectionCriteriaDTO.setPassQty(0L);
            sourceInspectionCriteriaDTO.setFailQty(0L);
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
    
    private List<SourceInspectionCriteriaDTO> loadDefaultCriteria(RiCommCritIntfc ipDefaultCriteriaList, Integer lotQty, RiSetup riSetup, String businessUnit) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaDTOList = new ArrayList();
            SourceInspectionCriteriaDTO sourceInspectionCriteriaDTO = new SourceInspectionCriteriaDTO();

            org.apache.commons.beanutils.BeanUtils.copyProperties(sourceInspectionCriteriaDTO, ipDefaultCriteriaList);

            sourceInspectionCriteriaDTO.setCritSn(ipDefaultCriteriaList.getCritSn());
            sourceInspectionCriteriaDTO.setOriginatingBusinessUnit(ipDefaultCriteriaList.getBusinessUnit());
            sourceInspectionCriteriaDTO.setBusinessUnit(businessUnit);
            sourceInspectionCriteriaDTO.setCritType("D");
            sourceInspectionCriteriaDTO.setMeasurementRequired(ipDefaultCriteriaList.getMeasurementReq().equals("Y") ? true : false);
           // sourceInspectionCriteriaDTO.setMinimumDecimalPrecision(ipDefaultCriteriaList.getMinimumDecimalPrecision());
            sourceInspectionCriteriaDTO.setCritGroupOrder(riSetup.getSpecGrpOrd());
            sourceInspectionCriteriaDTO.setClauseGrpOrd(riSetup.getClauseGrpOrd());
            sourceInspectionCriteriaDTO.setCommGrpOrd(riSetup.getCommGrpOrd());
            sourceInspectionCriteriaDTO.setPgrpGrpOrd(riSetup.getPgrpGrpOrd());
            sourceInspectionCriteriaDTO.setSpecGrpOrd(riSetup.getSpecGrpOrd());
            sourceInspectionCriteriaDTO.setDfltCritStatus(riSetup.getDfltCritStatus());
            sourceInspectionCriteriaDTO.setPassQty(0L);
            sourceInspectionCriteriaDTO.setFailQty(0L);
            sourceInspectionCriteriaDTO.setRevision(0L);

            sourceInspectionCriteriaDTO.setInternalCritType("N");

            sourceInspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipDefaultCriteriaList.getPlanCode(), ipDefaultCriteriaList.getPercentQty(), lotQty.longValue()).longValue());

            sourceInspectionCriteriaDTO.setInstructionsMTSN(ipDefaultCriteriaList.getInstMtsn());
            sourceInspectionCriteriaDTO.setResultMtsn(0L);
            sourceInspectionCriteriaDTO.setResultAttachmentGrp(0L);

            sourceInspectionCriteriaDTOList.add(sourceInspectionCriteriaDTO);


        return sourceInspectionCriteriaDTOList;
    }
        
    private Long deriveCritGroupOrder(String criteriaType, RiSetup riSetup) {
        if (isNull(criteriaType)){
            throw new IllegalArgumentException(DebugUtility.objToString(criteriaType, String.class));
        }
        if (isNull(riSetup)){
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
    
    public void saveInspectionRow(SaveSourceInspectionRowRequestDTO saveInspectionRowRequestDTO) throws IllegalAccessException, InvocationTargetException, Exception {
        if (isNull(saveInspectionRowRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(saveInspectionRowRequestDTO, SaveSourceInspectionRowRequestDTO.class));
        }
        
        logger.log(Level.DEBUG, "saveInspectionRow Start. Business Unit=" + saveInspectionRowRequestDTO.getBusinessUnit() + " RISN="+saveInspectionRowRequestDTO.getRisn());
        Date currentDBDate = dateUtils.getCurrentDBDate();
        RiRecord siRecord = riRecordDAO.getSiRecordByRisn(saveInspectionRowRequestDTO.getRisn(),saveInspectionRowRequestDTO.getBusinessUnit(),saveInspectionRowRequestDTO.getSupplier());
        
        if (siRecord == null) {
            logger.debug("saveInspectionRow, Did not find RI Record.");                   
            siRecord = new RiRecord();
        }
        logger.log(Level.DEBUG, "saveInspectionRow IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting() + " IsSaving="+saveInspectionRowRequestDTO.isIsSaving());
        if (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving()) {
            logger.debug("saveInspectionRow Updating RI Record. RI Revision =>" + siRecord.getRevision());            
            siRecord.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
            siRecord.setRevision(siRecord.getRevision() + 1);
            siRecord.setInspStatus(saveInspectionRowRequestDTO.getInspStatus());
            siRecord.setQtyAccepted(saveInspectionRowRequestDTO.getQtyAccepted());
            siRecord.setQtyMrb(saveInspectionRowRequestDTO.getQtyMrb());
            siRecord.setQtyRejected(saveInspectionRowRequestDTO.getQtyRejected());  //not used at this time. 
            siRecord.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
            siRecord.setInspBy(saveInspectionRowRequestDTO.getInspBy());
            siRecord.setDateModified(currentDBDate);
            logger.log(Level.DEBUG, "saveInspectionRow setInspStatus IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting());
            if (saveInspectionRowRequestDTO.isIsCompleting()) {
                siRecord.setDateCompleted(currentDBDate);
                siRecord.setInspStatus("C");
            }
            inspectionDAO.saveRiRecord(siRecord);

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
                transactionDAO.saveSiTransact(riTransact);
                //mwi 4/26/2016 #32380 - added check to see if the MRP Status is N.  If it is, we will write the 
                //SnTrans record when the NC is completed.
                if (saveInspectionRowRequestDTO.isIsCompleting() && !"N".equals(riTransact.getAction())) {
                    logger.log(Level.DEBUG, "saveInspectionRow WriteSnTestInspectRecord");
                    writeSnTestInspectRecord(siRecord, riTransact);
                }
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
                req.setWorkCenter(siRecord.getLocation());
                req.setProgramCode(siRecord.getProgramCode());
                req.setProject(siRecord.getWdsProject());
                req.setStepOrder(siRecord.getStepOrder());
                req.setStepOrderSub(siRecord.getStepOrder());                
                GContract contract = contractDAO.getContract(siRecord.getWdsProject(), saveInspectionRowRequestDTO.getBusinessUnit());
                if(!isNull(contract)) {
                    req.setContract(contract.getContract());
                }
                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(saveInspectionRowRequestDTO.getLoginId(), saveInspectionRowRequestDTO.getBusinessUnit());
                if(!isNull(acIdsBum)) {
                    req.setDeptNumber(acIdsBum.getDeptNum());
                }
                toolUsageService.updateToolUsageRI(req);
            }
        }

        if (saveInspectionRowRequestDTO.isIsCriteriaRowSaving()) {
            for (SiInspectionSaveCritDTO inspectionSaveCritDTO : saveInspectionRowRequestDTO.getRiCrit()) {
                RiResult riResult = new RiResult();
                if (!inspectionSaveCritDTO.isIsNewCriteriaRow()) {
                    riResult = inspectionDAO.getRiResult(inspectionSaveCritDTO.getBusinessUnit(), siRecord.getRisn(), inspectionSaveCritDTO.getCritCode(), inspectionSaveCritDTO.getCritSN(), inspectionSaveCritDTO.getCritType());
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
                riResult.setCritSn(inspectionSaveCritDTO.getCritSN());
                riResult.setRisn(saveInspectionRowRequestDTO.getRisn());
                riResult.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                riResult.setRevision(riResult.getRevision() + 1L);
                riResult.setIntCritType("N");
                riResult.setLoginId(saveInspectionRowRequestDTO.getWhoModified());
                riResult.setRevisionDate(currentDBDate);
                inspectionSaveCritDTO.setInternalCritType(riResult.getIntCritType());
                inspectionDAO.saveRiResult(riResult);

                if (inspectionSaveCritDTO.isIsSuppressedCriteriaClearing()) {  //JPC 5/3/16 ID#32409 clear all measurement rows for this suppressed criteria
                    List<RiNumResult> riNumResultList = inspectionDAO.getRiNumResultByCrit(riResult.getRisn(), riResult.getBusinessUnit(), riResult.getCritCode(), riResult.getCritSn(), riResult.getCritType());
                    for (RiNumResult ipr : riNumResultList) {
                        ipr.setAttribute(inspectionSaveCritDTO.getAttribute());
                        ipr.setMeasure(inspectionSaveCritDTO.getMeasure());
                        ipr.setPiece(inspectionSaveCritDTO.getPiece());
                        ipr.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
                        ipr.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
                        ipr.setDateModified(currentDBDate);
                        inspectionDAO.saveRiNumResult(ipr);                       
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
                        riNumResult.setCritSn(inspectionSaveCritDTO.getCritSN());
                       // riNumResult.setDisplayNumber(inspectionSaveCritDTO.getRowOrder());
                        riNumResult.setRisn(saveInspectionRowRequestDTO.getRisn());
                    }
                    riNumResult.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
                    riNumResult.setRStatus("A");
                    riNumResult.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
                    riNumResult.setDateModified(currentDBDate);
                    long numResultSn = inspectionDAO.saveRiNumResult(riNumResult);
                    inspectionSaveCritDTO.setNumResultSn(numResultSn);                    
                }
            }
        }
        if (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving()) {
            logger.debug("saveInspectionRow Attempting to release the record lock in IP");
            RecordLockingResponseDTO recordUnlockDTO = recordLockingService.unLockRecord(saveInspectionRowRequestDTO.getRisn(), "IP", saveInspectionRowRequestDTO.getWhoModified(), saveInspectionRowRequestDTO.getBusinessUnit());
            if (!recordUnlockDTO.isSuccess()) {
                saveInspectionRowRequestDTO.setMessage(recordUnlockDTO.getMessage());
                saveInspectionRowRequestDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        logger.debug("saveInspectionRow End.");
    }
    
    public BaseDTO writeSnTestInspectRecord(RiRecord siRecord, RiTransact riTransact) throws Exception {
        if (isNull(siRecord) || isNull(siRecord.getQtyAccepted())){
            throw new IllegalArgumentException(DebugUtility.objToString(siRecord, RiRecord.class));
        }
        if (isNull(riTransact)){
            throw new IllegalArgumentException(DebugUtility.objToString(riTransact, RiTransact.class));
        }
        
        BaseDTO response = null;
        String businessUnit = siRecord.getBusinessUnit();
//        long ncsn = nonconform.getNcsn();

        SnProcRequestDTO snProcRequestDTO = new SnProcRequestDTO();
         if (!"".equals(riTransact.getBeginningSn())) {
               // snProcRequestDTO.getSerialnum().add(riTransact.getBeginningSn()); //TODO update DTO with the latest code List<String> serialnum;
         }
        snProcRequestDTO.setBusinessUnit(businessUnit);
        snProcRequestDTO.setPartNumber(siRecord.getPartNumber());
        snProcRequestDTO.setWorkOrder(siRecord.getWorkOrder());
       // snProcRequestDTO.setOperationCode(siRecord.getOperationCode());
        snProcRequestDTO.setWorkCenter(siRecord.getPoNumber());
        //mwi 4/26/2016 #32380 added check for Child NCSN.  For failed crit rows, we will write the SnTrans record 
        //out when the NC is completed at which point the reinspect is True for the SnTrans record.  The IpRecord 
        //should not be updated.
        snProcRequestDTO.setReinspect("T".equals(siRecord.getReinspect()) || riTransact.getRiNcsn() != null);
        snProcRequestDTO.setStepOrder(siRecord.getStepOrder());
        snProcRequestDTO.setStepOrderSub(siRecord.getStepOrder());
        if (siRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) == 1) {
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
        //snProcRequestDTO.setOperationCode(siRecord.getOperationCode());

// TODO: rjw - scenerio not valid at this time for GE iFrame project, eventually
//       this will need to be implemented, if NC's can be created before the IP
//       IP is closed.
//
//        if ("N".equals(ipTransact.getMrpStatus())) {
//            List<NCLetterDTO> ncLetters = nonconformanceClosureDAO.getNonconformanceLetterInfo(businessUnit, masterBusinessUnit, ncsn);
//            for (NCLetterDTO ncLetter : ncLetters){
//                snProcRequestDTO.setNcnumber(nonconform.getNcnumber());
//                snProcRequestDTO.setNcsn(ncsn);
//                snProcRequestDTO.setNcLetter(ncLetter.getNcLetter());
//                snProcRequestDTO.setDefectCode(dispCode);
//                response = snProcService.executeSnProc(snProcRequestDTO);
//            }
//        } else {
        if ("S".equals(riTransact.getAction())) {
            snProcRequestDTO.setDefectCode("IPSCRAP");
        } else {
            snProcRequestDTO.setDefectCode("0");
        }
        response = snProcService.executeSnProc(snProcRequestDTO);// TODO need to update with the latest code
//        }

        /*
        Useless until above TODO is completed and code uncommented.
        if (response == null) {
            response = new BaseDTO();
        }
        */
        return response;
    }
    
        // TODO: rjh - this should be refactored to reuse the other 'saveGhostTrans'. 
    public void saveGHostTrans(SaveSourceInspectionRowRequestDTO saveInspectionRowRequestDTO, RiRecord siRecord) throws IllegalAccessException, InvocationTargetException, Exception {
        if (isNull(saveInspectionRowRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(saveInspectionRowRequestDTO, SaveSourceInspectionRowRequestDTO.class));
        }
        if (isNull(siRecord)){
            throw new IllegalArgumentException(DebugUtility.objToString(siRecord, RiRecord.class));
        }
        
        logger.log(Level.DEBUG, "saveGHostTrans");
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        BeanUtils.copyProperties(inspectionResponseDTO, saveInspectionRowRequestDTO);
        BeanUtils.copyProperties(inspectionResponseDTO, siRecord);
        inspectionResponseDTO.setOrderNum(siRecord.getWorkOrder());
       // inspectionResponseDTO.setOperation(siRecord.getOperationCode());
        inspectionResponseDTO.setSubStepOrder(siRecord.getStepOrder());
        List<SerialDTO> snList = new ArrayList();
        SerialDTO sn;
        logger.log(Level.DEBUG, "saveGHostTrans getSerialNumbers");
        for (SiSerialNumberSaveDTO serialDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
            sn = new SerialDTO();
            sn.setSerialNum(serialDTO.getSerialNum());
            sn.setMrpStatus(serialDTO.getMrpStatus());
            sn.setIpTransactSn(serialDTO.getRiTransactSn());
            snList.add(sn);
        }
        inspectionResponseDTO.setSerialList(snList);

        logger.log(Level.DEBUG, "callsaveGHostTrans");
        saveGHostTrans(inspectionResponseDTO, siRecord.getRisn(), siRecord.getHostOrderNumber(), siRecord.getDateCompleted());
    }
    
    private void saveGHostTrans(InspectionResponseDTO inspectionResponseDTO, long risn, String hostOrderNumber, Date dateCompleted) throws IllegalAccessException, InvocationTargetException, Exception {
        GHostTrans gHostTrans = null;
        gHostTrans = new GHostTrans();
        org.apache.commons.beanutils.BeanUtils.copyProperties(gHostTrans, inspectionResponseDTO);
        logger.log(Level.DEBUG, "set gHostTrans data");
        gHostTrans.setTranstat("R");
        gHostTrans.setModuleCode("RI");
        gHostTrans.setQaOrderNumber(inspectionResponseDTO.getOrderNum());
        gHostTrans.setOperationCode(inspectionResponseDTO.getOperation());
        gHostTrans.setStepOrderSub(inspectionResponseDTO.getSubStepOrder());
        gHostTrans.setOpControlInspection("F");
        gHostTrans.setOpControlManufacturing("F");
        gHostTrans.setOpControlOsp("F");
//        gHostTrans.setQtyAccepted(new BigDecimal(0L));
//        gHostTrans.setQtyMrb(new BigDecimal(0L));
        gHostTrans.setQtyRejected(new BigDecimal(0L));
        gHostTrans.setQtyScrap(new BigDecimal(0L));
        gHostTrans.setInspId(risn);
        gHostTrans.setDateModified(dateUtils.getCurrentSQLDate());
        if ("C".equals(inspectionResponseDTO.getInspStatus())) {
            gHostTrans.setDateCompleted(dateCompleted);

        }
        gHostTrans.setInspBy(inspectionResponseDTO.getInspBy());
        logger.log(Level.DEBUG, "save gHostTrans data");
        long gHostTransPk = inspectionDAO.saveGHostTrans(gHostTrans);

        for (SerialDTO serialDTO : inspectionResponseDTO.getSerialList()) {
            GHostTransDisp gHostTransDisp = null;
            //gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
            //if (gHostTransDisp == null) {
            gHostTransDisp = new GHostTransDisp();
            //}
            logger.log(Level.DEBUG, "set gHostTransDisp data");
            gHostTransDisp.setTranstat("R");
            gHostTransDisp.setModuleCode("RI");
            gHostTransDisp.setinspId(risn);
            gHostTransDisp.setDisposition(serialDTO.getMrpStatus());
            gHostTransDisp.setQuantity(new BigDecimal(1L));
            gHostTransDisp.setBusinessUnit(inspectionResponseDTO.getBusinessUnit());
            gHostTransDisp.setQaOrderNumber(inspectionResponseDTO.getOrderNum());
            gHostTransDisp.setSerialNum(serialDTO.getSerialNum());
            gHostTransDisp.setHostOrderNumber(hostOrderNumber);
            gHostTransDisp.setdateModified(dateUtils.getCurrentSQLDate());
            gHostTransDisp.setgHostTransPk(gHostTransPk);
            logger.log(Level.DEBUG, "save gHostTransDisp data");
            inspectionDAO.saveGHostTransDisp(gHostTransDisp);
        }
    }
    
      
}


    