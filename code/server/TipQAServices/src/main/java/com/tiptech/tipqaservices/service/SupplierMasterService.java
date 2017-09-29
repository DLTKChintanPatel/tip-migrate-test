/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRecoveryDAO;
import com.tiptech.tipqadatamodel.dto.SupplierBySiteCodeDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDetails;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.domain.GHostVendorProcess;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.ProcessCapabilityDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */

@Service(value = "SupplierMasterService")
@Scope("singleton")
public class SupplierMasterService {
    
    final static Logger logger = LogManager.getLogger(SupplierMasterService.class);
    
    @Autowired
    private SupplierMasterDAO supplierMasterDAO;
    
    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired 
    MemoService memoService;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private SupplierRecoveryDAO supplierRecoveryDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;
    
    @Autowired
    private SupplierProcessCapabilityDAO supplierProcessCapabilityDAO;
    
    
    public SupplierListResponseDTO getSupplierList(SupplierListRequestDTO req){
        
        SupplierBySiteCodeDTO siteCode = supplierMasterDAO.getSupplierBySiteCode(req.getBusinessUnit());

        List<SupplierListResultDTO> temp = supplierMasterDAO.getSupplierList(req.getBusinessUnit(),siteCode.getParentBU(),req.getQueryRequirements());
        
        for(SupplierListResultDTO result : temp){
            if(result.getBusinessUnit().equals(req.getBusinessUnit()))
            {
                result.setIsSupplierViewOnly(false);
            }
            else{
                result.setIsSupplierViewOnly(true);
            }
            
        }
        
        
        SupplierListResponseDTO response = new SupplierListResponseDTO();
        
        response.setSupplierListResponseDTO(temp);
        response.setBusinessUnit(req.getBusinessUnit());
        response.setActivateSupplierBySiteCode(siteCode.getActivateSupplierBySiteCode());
        
        
        return response;
    }
    
    public SupplierBySiteCodeResponseDTO getSupplierBySiteCode(SupplierBySiteCodeRequestDTO req){
        SupplierBySiteCodeResponseDTO siteCode = new SupplierBySiteCodeResponseDTO();
        SupplierBySiteCodeDTO  temp = supplierMasterDAO.getSupplierBySiteCode(req.getBusinessUnit());
        siteCode.setGetSupplierBySiteCode(temp.getActivateSupplierBySiteCode());
        return siteCode;
        
    }
    
    public SmCreateOrUpdateResponseDTO createOrUpdate (SmCreateOrUpdateRequestDTO request)throws Exception {
        
        SmCreateOrUpdateResponseDTO response = new SmCreateOrUpdateResponseDTO();
        
        boolean isSuccess = false;
        boolean canSave = false;
        
        GVendor smRecord = null;
        GVendor originalSmRecord = new GVendor();
        
        if("T".equalsIgnoreCase(request.getIsSmUpdating())){
            smRecord = gVendorDAO.getGVendor(request.getSupplier(), request.getBusinessUnit());
            BeanUtils.copyProperties(smRecord, originalSmRecord);
            this.updateSmMemoText(request);
            if(smRecord == null){
              response.setMessage("VENDOR_NOT_FOUND");
              response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }else if("T".equalsIgnoreCase(request.getIsSmCreating())){
            smRecord = new GVendor(); 
            canSave = true;
        }
        
        if("T".equalsIgnoreCase(request.getIsSmUpdating()) || "T".equalsIgnoreCase(request.getIsSmCreating()) && StringHelper.isNullorEmpty(response.getMessage())){
            //BeanUtils.copyProperties(request, smRecord);
            this.mapRequestToGVendor(request, smRecord);
            //this.initializeOrUpdateSM(request, smRecord);
                if("T".equalsIgnoreCase(request.getIsSmUpdating())){
                    String[] excludedProperties = {"isCommentsRevised"};
                    canSave = (PropertyHelper.isModified(originalSmRecord, smRecord, false, excludedProperties) || 
                               ("T".equalsIgnoreCase(request.getIsCommentsRevised())));
                }
                // Insert/update record into CORRECT/history table.
                if(canSave){
                    isSuccess = gVendorDAO.updateSmRecord(smRecord);
                    if(isSuccess){
                        response.setSmRecord(smRecord);
                    }
                }else{
                    response.setSmRecord(originalSmRecord);
                }
                 
            }
        response.setIsSuccess(isSuccess);
        return response;
    }
    
        private void initializeOrUpdateSM(SmCreateOrUpdateRequestDTO req, GVendor smRecord){
        
            if("T".equalsIgnoreCase(req.getIsSmCreating())){
                smRecord.setBusinessUnit(req.getBusinessUnit());
                smRecord.setSupplierMtsn(new Long(0)); 
            }
        }

        private void updateSmMemoText(SmCreateOrUpdateRequestDTO smRecord) {
        if(smRecord.getIsCommentsRevised().equalsIgnoreCase("T")){
            smRecord.setSupplierMtsn(memoService.saveMemo("SR", smRecord.getBusinessUnit(), smRecord.getComments(), smRecord.getSupplierMtsn()));  
        }
    }
    
        private void mapRequestToGVendor( SmCreateOrUpdateRequestDTO req, GVendor smRecord ) {
            smRecord.setVNumber(req.getSupplier());
            smRecord.setVName(req.getSupplierName());
            smRecord.setVStatus(req.getMRP_Status());
            smRecord.setParentVNumber(req.getParentSupplierID());
            smRecord.setVLastRec(req.getLastReceipt());
            smRecord.setVType(req.getSupplierType());
            smRecord.setPoYrToDateAmt(req.getPoYearToDate());
            smRecord.setPrevsYrPoTotalAmt(req.getPreviousYearPOTotal());
            smRecord.setAppliesToFracas(req.getAppliesToFRACAS());
            smRecord.setToolMfgOnly(req.getSupplierLimitedToToolManufacturing());
            smRecord.setBusinessUnit(req.getBusinessUnit());
            smRecord.setSrCategory(req.getSrCategory());
            smRecord.getSubtierType(req.getSubtierType());
            smRecord.setDateLastLogin(req.getDateSupplierLastLoggedIn());
            smRecord.setPymntYrToDateAmt(req.getPaymentYearToDate());
            smRecord.setSupplierMtsn(req.getSupplierMtsn());
            smRecord.setSupplierStatus(req.getSupplierStatus());
    }
    
    public SubtierSupplierResponseDTO getSupplierSubtiers(SupplierListRequestDTO req){
        
        List<String> temp = gVendorDAO.getSubtierSuppliers(req.getSupplierNumber(),req.getSiteCode(), req.getBusinessUnit());
        
        SubtierSupplierResponseDTO response = new SubtierSupplierResponseDTO();
        
        response.setSubtierSuppliers(temp);
           return response;
    }
    public SupplierRecoveryList getSupplierRecoveryList(SupplierRecoveryRequestDTO req){
        SupplierRecoveryList response = new SupplierRecoveryList();
        List<SupplierRecoveryDetails> supRecovery = supplierRecoveryDAO.getSupplierRecoveryList(req.getSupplierList(), req.getCaNumberList(), req.getReferenceDocumentList(), req.getDocTypeLIst(), req.getBusinessUnit());
        response.setSupplierRecovery(supRecovery); 
       return response;
    }
    
    public SupplierProcessCapabilityListResponseDTO getSupplierProcessCapabilityList(SupplierProcessCapabilityRequestDTO req){
        SupplierProcessCapabilityListResponseDTO response = new SupplierProcessCapabilityListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<ProcessCapabilityDTO> capabilities = supplierProcessCapabilityDAO.getCapabilitiesBySupplier(req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnitList);
        response.setSupplierProcessCapability(capabilities); 
        return response;
    }
    
    public ProcessCapabilityUpdateResponseDTO updateSupplierProcessCapabilities(ProcessCapabilityUpdateRequestDTO req) throws Exception{
        ProcessCapabilityUpdateResponseDTO response = new ProcessCapabilityUpdateResponseDTO();
        List<ProcessCapabilityDTO> responseList = new ArrayList<>();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<ProcessCapabilityDTO> capabilitiesFromDb = supplierProcessCapabilityDAO.getCapabilitiesBySupplier(req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnitList);
        List<ProcessCapabilityDTO> supplierCapabilities = req.getProcessCapabilities();
        for(int j=0; j< capabilitiesFromDb.size(); j++){
            boolean found = false;
            for(int i=0; i< supplierCapabilities.size(); i++){
                if(supplierCapabilities.get(i).getProcessCode().equals(capabilitiesFromDb.get(j).getProcessCode())){
                    found = true;
                    supplierCapabilities.get(i).setIsExistInDb(true);
                    supplierCapabilities.get(i).setListIndex(j);
                }
            }
            if (!found) {
                SrPCodes srPCodes= new SrPCodes();
                BeanUtils.copyProperties(capabilitiesFromDb.get(j), srPCodes);
                supplierProcessCapabilityDAO.deleteProcessCapability(srPCodes);
            }
        }
        for(ProcessCapabilityDTO supplierCapability: supplierCapabilities){
            boolean isNew = !supplierCapability.isIsExistInDb();
            boolean canSave = false;
            SrPCodes srPCode = new SrPCodes();
            
            this.updateProcessCapabilityMemoText(supplierCapability);
            if(isNew){
                canSave = true;
                srPCode = new SrPCodes();
                BeanUtils.copyProperties(supplierCapability, srPCode);
            }else{
                ProcessCapabilityDTO srPCodeDtoOriginal = capabilitiesFromDb.get(supplierCapability.getListIndex());
                SrPCodes originalSrPCode = new SrPCodes();
                BeanUtils.copyProperties(srPCodeDtoOriginal, originalSrPCode);
                BeanUtils.copyProperties(srPCodeDtoOriginal, srPCode);
                BeanUtils.copyProperties(supplierCapability, srPCode);
                this.updateSrPCode(srPCode, req);
                String[] excludedProperties = {"srPCodesPk", "addDate", "loginId"};
                canSave = (PropertyHelper.isModified(originalSrPCode, srPCode, false, excludedProperties) || 
                        (supplierCapability.isCommentsRevised()));
            }
            
            if (canSave) {
                this.updateSrPCode(srPCode, req);
                boolean success = supplierProcessCapabilityDAO.updateSupplierProcessCapability(srPCode);
                if(success && (supplierCapability.getBusinessUnit().equals(supplierCapability.getOrigBusinessUnit()))){
                    //Don't do anything on delete
                    //Don't do anything when process code is coming from MBU
                    this.updateGHostVendorProcess(supplierCapability, req);
                }
            }
        }
        responseList = supplierProcessCapabilityDAO.getCapabilitiesBySupplier(req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnitList);
        response.setSupplierProcessCapabilities(responseList); 
        return response;
    }
    
    private void updateGHostVendorProcess(ProcessCapabilityDTO srPCodes, ProcessCapabilityUpdateRequestDTO request) throws SQLException{                
        GHostVendorProcess gHostVendorProcess = supplierProcessCapabilityDAO.getGHostVendorProcess(srPCodes.getSupplierNumber(), srPCodes.getProcessCode(), srPCodes.getBusinessUnit());
        if(gHostVendorProcess == null){
            gHostVendorProcess = new GHostVendorProcess();
            gHostVendorProcess.setVNumber(srPCodes.getSupplierNumber());
        }
        BeanUtils.copyProperties(srPCodes, gHostVendorProcess);
        gHostVendorProcess.setLoginId(request.getLoginId());
        gHostVendorProcess.setProcessDesc(srPCodes.getProcessDescription());
        gHostVendorProcess.setAddDate(dateUtils.getCurrentDBDate());
        gHostVendorProcess.setTranstat("R");
        supplierProcessCapabilityDAO.updateGHostVendorProcess(gHostVendorProcess);
    }
            
    public ProcessCodeListDTO getProcessCodes(SupplierProcessCapabilityRequestDTO request){
        ProcessCodeListDTO response = new ProcessCodeListDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GProcessCodes> processCodes = gProcessCodesDAO.getProcessCodesForNc(businessUnitList);
        response.setProcessCodesList(processCodes);
        return response;
    }
    
    private void updateSrPCode(SrPCodes srPCodes, ProcessCapabilityUpdateRequestDTO request) throws SQLException{
        srPCodes.setAddDate(dateUtils.getCurrentDBDate());
        srPCodes.setRStatus(StringHelper.isNullorEmpty(srPCodes.getRStatus())? "A" : srPCodes.getRStatus());
        srPCodes.setBusinessUnit(StringHelper.isNullorEmpty(srPCodes.getBusinessUnit())? request.getBusinessUnit() : srPCodes.getBusinessUnit());
        srPCodes.setLoginId(request.getLoginId());
    }
    
    private void updateProcessCapabilityMemoText(ProcessCapabilityDTO capability) {
        if(capability.isCommentsRevised()){
            capability.setProcessMtsn(memoService.saveMemo("G", capability.getBusinessUnit(), capability.getCommentsText(), capability.getProcessMtsn()));  
        }
    }
}
