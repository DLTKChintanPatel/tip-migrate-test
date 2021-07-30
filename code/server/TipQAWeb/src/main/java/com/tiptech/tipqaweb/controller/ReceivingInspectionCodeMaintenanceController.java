// LINT_TAG 146ED0CE34ADB6B246EEE0D1FF28A59832D91F8D0361FC0CB7DD09C3F4FDE27F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.GetDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiClauseToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiClauseToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetRiCommodityToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiCommodityToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetRiPartGrpToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiPartGrpToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiClauseToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCommodityToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCommonCritUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiResultDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiSaveUpdateDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiTransactRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiTransactResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiGetDefaultCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiMasterQueryResultDTO;
import com.tiptech.tipqadatamodel.dto.RiPartGrpToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiUpdateDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailDropDownInfoResponseDTO;
import com.tiptech.tipqaservices.dto.QIFUploadDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiFirstRcptSkipLotSampleListRequestDTO;
import com.tiptech.tipqaservices.dto.RiFirstReceiptHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.RiMasterMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiMasterQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiMasterSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RiSampleLevelListRequestDTO;
import com.tiptech.tipqaservices.dto.RiSampleLevelListResponseDTO;
import com.tiptech.tipqaservices.dto.RiSampleLevelSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritUsageResponseListDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiCommonCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveMultipleRiSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.UploadRiCriteriaResponseDTO;
import com.tiptech.tipqaservices.service.ReceivingInspectionCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "ReceivingInspectionCodeMaintenanceController")
public class ReceivingInspectionCodeMaintenanceController {
    
    final static Logger logger = LogManager.getLogger(ReceivingInspectionCodeMaintenanceController.class);
    
    @Autowired
    private ReceivingInspectionCodeMaintenanceService riCodeMaintenanceService;
    
    @RequestMapping(value = "/ri/commonCriteriaQuery", method = RequestMethod.PUT)
    public @ResponseBody
    RiCommonCritListResponseDTO getRiCommonCriteriaQueryResult(@RequestBody RiCommonCritQueryRequestDTO aRequest) {
        RiCommonCritListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getRiCommonCriteriaQueryResult(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiCommonCritListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getCommonCritDetailDropDownInfo", method = RequestMethod.PUT)
    public @ResponseBody CriteriaDetailDropDownInfoResponseDTO getRiCritDetailDropDownInfo(){
        CriteriaDetailDropDownInfoResponseDTO response = null;
        try {
            response = riCodeMaintenanceService.getRiCritDetailDropDownInfo();
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CriteriaDetailDropDownInfoResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getRiCommonCriteriaUsageList", method = RequestMethod.PUT)
    public @ResponseBody RiCommonCritUsageListResponseDTO getRiCommonCriteriaUsageList(@RequestBody CriteriaBaseRequestDTO request){
        RiCommonCritUsageListResponseDTO response = null;
        try {
            if(request.validate()){
                response = riCodeMaintenanceService.getRiCommonCriteriaUsageList(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiCommonCritUsageListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/saveDeleteRiCommonCriteria", method = RequestMethod.PUT)
    public @ResponseBody SaveDeleteRiCommonCritRequestDTO saveDeleteRiCommonCriteria(@RequestBody SaveDeleteRiCommonCritRequestDTO request)throws Throwable{
        SaveDeleteRiCommonCritRequestDTO response = null;
        try {
            if(request.validate()){
                response = riCodeMaintenanceService.saveDeleteRiCommonCriteria(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveDeleteRiCommonCritRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getRiCommCritHistory", method = RequestMethod.PUT)
    public @ResponseBody RiCommonCritListResponseDTO getRiCommCritHistory(@RequestBody CriteriaBaseRequestDTO request){
        RiCommonCritListResponseDTO response = null;
        try {
            if(request.validate()){
                response = riCodeMaintenanceService.getRiCommCritHistoryList(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiCommonCritListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/specificCriteriaQuery", method = RequestMethod.PUT)
    public @ResponseBody
    RiSpecCritListResponseDTO getRiSpecCriteriaQueryResult(@RequestBody RiSpecCritQueryRequestDTO aRequest) {
        RiSpecCritListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getRiSpecificCriteriaQueryResult(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiSpecCritListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
//    @RequestMapping(value = "/ri/getCommonCritDetailDropDownInfo", method = RequestMethod.PUT)
//    public @ResponseBody RiCriteriaDetailDropDownInfoResponseDTO getSpecCritDetailDropDownInfo(){
//        RiCriteriaDetailDropDownInfoResponseDTO response = null;
//        try {
//            response = riCodeMaintenanceService.getRiCritDetailDropDownInfo();
//        } catch (Exception e) {
//            logger.error("Exception Occured : " + e.getMessage(), e);
//            response = new RiCriteriaDetailDropDownInfoResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
    
    @RequestMapping(value = "/ri/getRiSpecificCriteriaUsageList", method = RequestMethod.PUT)
    public @ResponseBody RiSpecCritUsageResponseListDTO getSpecCritDetailDropDownInfo(@RequestBody CriteriaBaseRequestDTO request){
        RiSpecCritUsageResponseListDTO response = null;
        try {
            if(request.validate()){
                response = riCodeMaintenanceService.getRiSpecCriteriaUsageList(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiSpecCritUsageResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/saveDeleteRiSpecificCriteria", method = RequestMethod.PUT)
    public @ResponseBody SaveDeleteRiSpecCritRequestDTO saveUpdateDeleteRiSpecificCriteria(@RequestBody SaveDeleteRiSpecCritRequestDTO request) throws Throwable{
        SaveDeleteRiSpecCritRequestDTO response = null;
        try {
            if(request.validate()){
                response = riCodeMaintenanceService.saveUpdateDeleteRiSpecCriteria(request, false);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveDeleteRiSpecCritRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getRiSpecifcCritHistory", method = RequestMethod.PUT)
    public @ResponseBody RiSpecCritListResponseDTO getRiSpecCritHistory(@RequestBody CriteriaBaseRequestDTO request){
        RiSpecCritListResponseDTO response = null;
        try {
            if(request.validate()){
                response = riCodeMaintenanceService.getRiSpecCritHistoryList(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiSpecCritListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ipMaintenance/createMultipleRiCriteriaFromCopyWiz", method = RequestMethod.PUT)
    public SaveMultipleRiSpecCritRequestDTO createMultipleRiCriteriaFromCopyWiz(@RequestBody SaveMultipleRiSpecCritRequestDTO request){
        SaveMultipleRiSpecCritRequestDTO response = null;
        try {
            if ( request != null && request.validate() ) {
                response = riCodeMaintenanceService.saveMultipleRiSpecCritViaCopyWiz(request);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveMultipleRiSpecCritRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getRiSpecUsage", method = RequestMethod.PUT)
    public @ResponseBody RiCriteriaUsageListResponseDTO getRiSpecUsage(@RequestBody RiCriteriaUsageListRequestDTO request){
        RiCriteriaUsageListResponseDTO response = null;
        try {
            if(request.validate()){
                response = riCodeMaintenanceService.getRiSpecUsage(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiCriteriaUsageListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getDefaultCriteria", method = RequestMethod.PUT)
    public @ResponseBody RiGetDefaultCritResponseDTO getDefaultCriteria(@RequestBody GetDefaultCritRequestDTO aRequest) {
        RiGetDefaultCritResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getDefaultCriteria(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiGetDefaultCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/updateRiDefaultCriteria", method = RequestMethod.PUT)
    public @ResponseBody RiGetDefaultCritResponseDTO updateRiDefaultCriteria(@RequestBody RiUpdateDefaultCritRequestDTO aRequest) {
        RiGetDefaultCritResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.updateDefaultCriteria(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiGetDefaultCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
	
	@RequestMapping(value = "ri/queryRiFai", method = RequestMethod.PUT)
    public RiFaiResultDTO queryFai ( @RequestBody RiFaiRequestDTO req ) {
        RiFaiResultDTO response = null;
        try {
            if ( req != null && req.validate() ) {
                response = riCodeMaintenanceService.queryRiFai(req);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiFaiResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiFaiTransact", method = RequestMethod.PUT)
    public RiFaiTransactResponseDTO getRiFaiTransact ( @RequestBody RiFaiTransactRequestDTO req ) {
        RiFaiTransactResponseDTO response = null;
        try {
            if ( req != null && req.validate() ) {
                response = riCodeMaintenanceService.getRiFaiTransact(req);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiFaiTransactResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/riFaiSaveUpdate", method = RequestMethod.PUT)
    public RiFaiSaveUpdateDTO saveFirstReceipt( @RequestBody RiFaiSaveUpdateDTO req ) {
        RiFaiSaveUpdateDTO response = null;
        try {
            if ( req != null) {
                response = riCodeMaintenanceService.riFaiSaveUpdate(req);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiFaiSaveUpdateDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/deleteRiFAI", method = RequestMethod.PUT)
    public RiFaiSaveUpdateDTO deleteRiFAI( @RequestBody RiFaiSaveUpdateDTO req ) {
        RiFaiSaveUpdateDTO response = null;
        try {
            if ( req != null && req.validate() ) {
                response = riCodeMaintenanceService.deleteRiFAI(req);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiFaiSaveUpdateDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiClauseToCommonCritRelList", method = RequestMethod.PUT)
    public @ResponseBody GetRiClauseToCommonCritListResponseDTO getProcessToCommonCritRelationList(@RequestBody GetRiClauseToCommonCritListRequestDTO request) {
        GetRiClauseToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.getRiClauseToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiClauseToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "ri/riClauseToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody GetRiClauseToCommonCritListResponseDTO riClauseToCommonCritSaveOrUpdate(@RequestBody RiClauseToCritSaveOrUpdateRequestDTO request) {
        GetRiClauseToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.riClauseToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiClauseToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "ri/getRiCommodityToCommonCritRelList", method = RequestMethod.PUT)
    public @ResponseBody GetRiCommodityToCommonCritListResponseDTO getRiCommodityToCommonCritRelList(@RequestBody GetRiCommodityToCommonCritListRequestDTO request) {
        GetRiCommodityToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.getRiCommodityToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiCommodityToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "ri/riCommodityToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody GetRiCommodityToCommonCritListResponseDTO riCommodityToCommonCritSaveOrUpdate(@RequestBody RiCommodityToCritSaveOrUpdateRequestDTO request) {
        GetRiCommodityToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.riCommodityToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiCommodityToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "ri/getRiPartGrpToCommonCritRelList", method = RequestMethod.PUT)
    public @ResponseBody GetRiPartGrpToCommonCritListResponseDTO getRiPartGrpToCommonCritRelList(@RequestBody GetRiPartGrpToCommonCritListRequestDTO request) {
        GetRiPartGrpToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.getRiPartGrpToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiPartGrpToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "ri/riPartGrpToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody GetRiPartGrpToCommonCritListResponseDTO riPartGrpToCommonCritSaveOrUpdate(@RequestBody RiPartGrpToCritSaveOrUpdateRequestDTO request) {
        GetRiPartGrpToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.riPartGrpToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiPartGrpToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/ri/riMasterRelationQuery", method = RequestMethod.PUT)
    public @ResponseBody RiMasterQueryResultDTO riMasterRelationQuery(@RequestBody RiMasterQueryRequestDTO aRequest) {
        RiMasterQueryResultDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getRiMasterQueryResult(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiMasterQueryResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getRiSampleLevelListForRiMaster", method = RequestMethod.PUT)
    public @ResponseBody RiSampleLevelListResponseDTO getRiSampleLevelListForRiMaster(@RequestBody RiSampleLevelListRequestDTO aRequest) {
        RiSampleLevelListResponseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getRiSampleLevelList(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiSampleLevelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
    @RequestMapping(value = "/ri/getRiFirstReceiptHistoryList", method = RequestMethod.PUT)
    public @ResponseBody RiFirstReceiptHistoryListResponseDTO getRiFirstReceiptHistoryList(@RequestBody RiFirstRcptSkipLotSampleListRequestDTO aRequest) {
        RiFirstReceiptHistoryListResponseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getRiFirstReceiptHistoryList(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiFirstReceiptHistoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/getRiSkipLotHistoryList", method = RequestMethod.PUT)
    public @ResponseBody RiSkipLotHistoryListResponseDTO getRiSkipLotHistoryList(@RequestBody RiFirstRcptSkipLotSampleListRequestDTO aRequest) {
        RiSkipLotHistoryListResponseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getRiSkipLotHistoryList(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiSkipLotHistoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ri/saveUpdateDeleteRiMasterRecord", method = RequestMethod.PUT)
    public @ResponseBody RiMasterSaveUpdateDeleteRequestDTO getRiSkipLotHistoryList(@RequestBody RiMasterSaveUpdateDeleteRequestDTO aRequest) {
        RiMasterSaveUpdateDeleteRequestDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.saveUpdateDeleteRiMaster(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiMasterSaveUpdateDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/riMasterMassUpdate", method = RequestMethod.PUT)
    public @ResponseBody RiMasterMassUpdateRequestDTO riMasterMassUpdate(@RequestBody RiMasterMassUpdateRequestDTO request) {
        RiMasterMassUpdateRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.massUpdateRiMaster(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiMasterMassUpdateRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/ri/saveUpdateRiSampleLevelList", method = RequestMethod.PUT)
    public @ResponseBody RiSampleLevelSaveUpdateRequestDTO saveUpdateRiSampleLevelList(@RequestBody RiSampleLevelSaveUpdateRequestDTO request) {
        RiSampleLevelSaveUpdateRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.saveUpdateRiSampleLevel(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiSampleLevelSaveUpdateRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/ri/getRiSampleLevelHistoryList", method = RequestMethod.PUT)
    public @ResponseBody RiSampleLevelListResponseDTO getRiSampleLevelHistoryList(@RequestBody RiFirstRcptSkipLotSampleListRequestDTO request) {
        RiSampleLevelListResponseDTO response = null;
        try {
//            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.getRiSampleLevelHistList(request);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiSampleLevelListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
     @RequestMapping(value = "/ri/getRiReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> getRiReport(@ModelAttribute ReceivingInspectionRecordRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = riCodeMaintenanceService.generateRiReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "ri/uploadRiCriteria", method = RequestMethod.PUT)
    public UploadRiCriteriaResponseDTO uploadRiCriteria (@RequestBody QIFUploadDTO request){
        UploadRiCriteriaResponseDTO response = null;
        try {
            response = riCodeMaintenanceService.uploadRiCriteria(request);            
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            response = new UploadRiCriteriaResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
        
}
