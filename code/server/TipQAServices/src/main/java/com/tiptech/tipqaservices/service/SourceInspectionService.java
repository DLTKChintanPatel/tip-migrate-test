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
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemClauseDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.RiReceiverClauseDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiSerialsDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.RiSrcResultDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SrPnCertDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiReceiverClause;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static oracle.jrockit.jfr.events.Bits.longValue;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
    DateUtils dateUtils;
    
    @Autowired
    EmailService emailService;
    
    @Autowired
    CriteriaDAO criteriaDAO;
    
    @Autowired
    RiPoLineItemClauseDAO riPoLineItemClauseDAO;
    
    @Autowired
    SrPnCertDAO srPnCertDAO;
    
    @Autowired
    GVendorSurveyDAO gVendorSurveyDAO;
    
    @Autowired
    private TransactionDAO transactionDAO;
    
    @Autowired
    private RiSerialsDAO riSerialsDAO;
    
    @Autowired
    private RiSrcResultDAO riSrcResultDAO;
    
    @Autowired
    private RiReceiverClauseDAO riReceiverClauseDAO;
    
    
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
        BeanUtils.copyProperties(request, siRecord);        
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
    
    public SiInitiateResponseDTO getSiInitiate(SiInitiateRequestDTO request) throws Exception{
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
       
        SourceInspectionCriteriaDTO siCriteriaDTO = new SourceInspectionCriteriaDTO();
        List<SourceInspectionCriteriaDTO> siCriteriaDTOList = new ArrayList();
        List<RiCommCrit> riCommCrit = new ArrayList();
        List<RiCriteria> riCriteria = new ArrayList();

         if("F".equals(siConfig.getIgnoreCritCert())){      
            this.checkSuppPNCert(siConfig, srPnCert, supplierRecord, request);
         }
        List<RiCommCrit>  siComnPgrpCrit  = criteriaDAO.getCriteriaByPG(siItem.getPartGroup(), request.getBusinessUnit(), request.getIsCriteriaCert());        
        List<RiPoLineItemClause> clauseCodes = riPoLineItemClauseDAO.getClauseCodes(request.getBusinessUnit(),request.getPoNumber(),request.getPoLine());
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
        List<RiCommCrit>  siComnClauseCrit  = criteriaDAO.getCriteriaByClause( clauseCodesList, request.getBusinessUnit(), request.getIsCriteriaCert());
        List<RiCommCrit>  siComnCommCrit  = criteriaDAO.getCriteriaByComm( siItem.getCommRefNum(), request.getBusinessUnit(), request.getIsCriteriaCert());
        List<RiCriteria> siSpecificCrit= criteriaDAO.getSpecificCrit(request.getBusinessUnit(),request.getSupplier(),request.getPartNumber(),request.getPoLine(), request.getPoNumber(),request.getPartRevision() ,siConfig.getIgnorePartRev());

        riCommCrit.addAll(siComnCommCrit);
        riCommCrit.addAll(siComnPgrpCrit);
        riCommCrit.addAll(siComnClauseCrit);        
        riCommCrit = removeDuplicates(riCommCrit);   
         
        for (int i = 0; i < riCommCrit.size(); i++) {
           siCriteriaDTO = new SourceInspectionCriteriaDTO();
           BeanUtils.copyProperties(riCommCrit.get(i), siCriteriaDTO);
           siCriteriaDTO.setClauseGrpOrd(siConfig.getClauseGrpOrd());
           siCriteriaDTO.setCommGrpOrd(siConfig.getCommGrpOrd());
           siCriteriaDTO.setPgrpGrpOrd(siConfig.getPgrpGrpOrd());
           siCriteriaDTO.setSpecGrpOrd(siConfig.getSpecGrpOrd());
           siCriteriaDTO.setDfltCritStatus(siConfig.getDfltCritStatus());
           siCriteriaDTOList.add(siCriteriaDTO);
            
        }
        //siCriteriaDTOList = new ArrayList(riCommCrit);
        riCriteria.addAll(siSpecificCrit);         
        for (int i = 0; i < riCriteria.size(); i++) {
           siCriteriaDTO = new SourceInspectionCriteriaDTO();
           BeanUtils.copyProperties(riCriteria.get(i), siCriteriaDTO);
           siCriteriaDTO.setClauseGrpOrd(siConfig.getClauseGrpOrd());
           siCriteriaDTO.setCommGrpOrd(siConfig.getCommGrpOrd());
           siCriteriaDTO.setPgrpGrpOrd(siConfig.getPgrpGrpOrd());
           siCriteriaDTO.setSpecGrpOrd(siConfig.getSpecGrpOrd());
           siCriteriaDTO.setDfltCritStatus(siConfig.getDfltCritStatus());
           siCriteriaDTOList.add(siCriteriaDTO);
        }
          
        if(siCriteriaDTOList.isEmpty() && "T".equals(siConfig.getUseDefIfnoCrit())){
           RiCriteria  siDefaultCrit  = criteriaDAO.getDefaultCrit(request.getBusinessUnit());
           siCriteriaDTO = new SourceInspectionCriteriaDTO();
           BeanUtils.copyProperties(siDefaultCrit, siCriteriaDTO);
           siCriteriaDTOList.add(siCriteriaDTO);
        }
        
         
        siCriteriaDTOList = sortCriteria(siCriteriaDTOList);
        response.setSiCriteriaDTO(siCriteriaDTOList);
        response.setRiSetup(siConfig);
        response.setSiPartRecord(siItem);
        response.setRiRecord(siRecord);
        
        performInitialSaveAndUpdateResponse(response, request);
    }else{
    
    
    
    }    
     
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
     
    private List<RiCommCrit> removeDuplicates(List<RiCommCrit> duplicateList) {
        Map<String, RiCommCrit> criteriaMap = new HashMap();
        for (RiCommCrit riCommCrit : duplicateList) {
            StringBuilder sb = new StringBuilder(128);
            sb.append(riCommCrit.getCritCode());
            sb.append("-");
            sb.append(riCommCrit.getBusinessUnit());
            criteriaMap.put(sb.toString(), riCommCrit);
        }
        List<RiCommCrit> cleanList = new ArrayList(criteriaMap.values());
        return cleanList;
    }
     
    private List<SourceInspectionCriteriaDTO> sortCriteria(List<SourceInspectionCriteriaDTO> criteriaList) {
        if (criteriaList != null) {
            Collections.sort(criteriaList, new CriteriaComparator());
        }
        return criteriaList;
    }
     
    public class CriteriaComparator implements Comparator<SourceInspectionCriteriaDTO> {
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
    
    private void performInitialSaveAndUpdateResponse(SiInitiateResponseDTO siInitiateResponseDTO, SiInitiateRequestDTO siInitiateRequestDTO) throws Exception{
        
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
            
        // Updating SI Record    
        RiRecord siRecord = new RiRecord();
            BeanUtils.copyProperties(siInitiateResponseDTO.getRiRecord(), siRecord);        
            siRecord.setInspStatus("S");
            siRecord.setDateModified(dateUtils.getCurrentDBDate());
            siRecord.setRevision(siInitiateResponseDTO.getRiRecord().getRevision() + 1);
            riRecordDAO.UpdateSIRecord(siRecord);

        } 
    
    
    
}
