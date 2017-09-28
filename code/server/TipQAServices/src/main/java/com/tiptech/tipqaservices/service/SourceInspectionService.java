/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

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
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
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
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.RiCommCritIntfc;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiIdentificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiIdentificationResponseDTO;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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
          null, null,  false, false, "", "", "");
        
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
            //TODO used save criteria record to load in UI
        }
         
         response.setRiRecord(siRecord);
         response.setRiSetup(siConfig);
         response.setSiPartRecord(siItem);
         return response;
    } 
    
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
    
    private void performInitialSaveAndUpdateResponse(SiInitiateResponseDTO siInitiateResponseDTO, SiInitiateRequestDTO siInitiateRequestDTO,RiSetup riTypeDBObj) throws Exception{
        
        BigDecimal quantityCount = new BigDecimal(0L);
        LocalDateTime periodDate = null;
        Date currentDBDate = dateUtils.getCurrentDBDate();
        LocalDateTime currentDate = LocalDateTime.ofInstant(currentDBDate.toInstant(), ZoneId.systemDefault());
        
        createInspectionAndUpdateResponse(siInitiateResponseDTO, siInitiateRequestDTO, riTypeDBObj);
        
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
        siRecord.setRevision(siInitiateResponseDTO.getRiRecord().getRevision() + 1);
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
        }
           // siInitiateResponseDTO.setSiCriteriaDTO(critList);

        }
            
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
            
            
            List<CriteriaIntfc> ipCriteriaList = criteriaDAO.getSpecificCrit(siInitiateRequestDTO.getBusinessUnit(),siInitiateRequestDTO.getSupplier(),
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
        IpCriteriaIntfc ipCriteriaIntfc = inspectionDAO.getSiCriteria(critSn, critRev, businessUnit);
        resultMap.put("ipCriteriaIntfc", ipCriteriaIntfc);
        return resultMap;
    }
      
    private List<SourceInspectionCriteriaDTO> filterSpecificCriteria(List<CriteriaIntfc> ipCriteriaList, Integer lotQty, RiSetup riSetup, String businessUnit) throws Exception {
        List<SourceInspectionCriteriaDTO> sourceInspectionCriteriaDTO = new ArrayList(ipCriteriaList.size());
        for (CriteriaIntfc siCriteria : ipCriteriaList) {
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
    
    private List<SourceInspectionCriteriaDTO> loadSpecificCriteriaDTO(List<SourceInspectionCriteriaDTO> specificCriteriaDTOList, CriteriaIntfc siCriteria, boolean isHidden, RiSetup riSetup, Integer lotQty, String businessUnit) throws Exception {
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
      
}


    