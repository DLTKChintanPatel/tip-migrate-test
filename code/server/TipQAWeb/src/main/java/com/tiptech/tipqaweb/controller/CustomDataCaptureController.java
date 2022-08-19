// LINT_TAG F36803702A67008B7A2F70D9B5E8F660C60E9B61CBB338B47315F04DD2F53825
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.AmCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DmCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.AmCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApplyCustomElementChangesToAllBatchInAGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.CaCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.CaCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.ChCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.ChCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOperationTimeLapseRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOperationTimeLapseResponseDTO;
import com.tiptech.tipqaservices.dto.CustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementActivationRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementActivationResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteReactivateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteReactivateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetByPkDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataForMultipleStepsRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataForMultipleStepsResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementSaveRequestDto;
import com.tiptech.tipqaservices.dto.CustomElementSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementTraceableConfigReqDTO;
import com.tiptech.tipqaservices.dto.CustomElementsSaveInBatchRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementsSaveInBatchResponseDTO;
import com.tiptech.tipqaservices.dto.DataSegmentAuditTrailDTO;
import com.tiptech.tipqaservices.dto.DeletePieceDataRequestDTO;
import com.tiptech.tipqaservices.dto.DeletePieceDataResponseDTO;
import com.tiptech.tipqaservices.dto.DmCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.EnableCustomDataCaptureRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsResponseDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.GenericCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.GenericCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataForSnRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataForSnResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementsInBatchRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementsInBatchResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementsResponseDTO;
import com.tiptech.tipqaservices.dto.GetGUiAssetSpecDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetGUiAssetSpecDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetOperationTimeLapseRequestDTO;
import com.tiptech.tipqaservices.dto.GtCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.IpCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RiCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SaveCustomDataCalcRunTimeForSnRequestDTO;
import com.tiptech.tipqaservices.dto.SaveCustomDataCalcRunTimeForSnResponseDTO;
import com.tiptech.tipqaservices.dto.SfeSpcDataEntryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SfeSpcDataEntryUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SrCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.SrCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.SrCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigCustomDataRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigCustomDataResponseDTO;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CustomDataCaptureController")
public class CustomDataCaptureController {
    
    final static Logger logger = LogManager.getLogger(CustomDataCaptureController.class);

    @Autowired
    CustomDataCaptureService customDataCaptureService;
    
    @RequestMapping(value = "/dataCapture/activationStatus", method = RequestMethod.PUT)
    public @ResponseBody CustomElementActivationResponseDTO getActivationStatus(@RequestBody CustomElementActivationRequestDTO request){
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getActivationStatus(request);
            }
        } catch (Exception e) {
            response = new CustomElementActivationResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/updateRecordsToElementsRelation", method = RequestMethod.PUT)
    public @ResponseBody CustomElementActivationResponseDTO updateRecordsToElementsRelation(@RequestBody EnableCustomDataCaptureRequestDTO request){
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        try {
            if(request != null && request.validate()){
                logger.debug("The request object is : "+request);
                response = customDataCaptureService.updateRecordsToElementsRelation(request);
            }
        } catch (Throwable e) {
            response = new CustomElementActivationResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        logger.debug("The response object is : "+response);
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/getAllElements", method = RequestMethod.PUT)
    public @ResponseBody CustomElementGetResponseDTO getElementsByCustomRecord(@RequestBody CustomElementGetRequestDTO request){
        CustomElementGetResponseDTO response = new CustomElementGetResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getElementsByCustomRecord(request);
            }
        } catch (Exception e) {
            response = new CustomElementGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementGetSaveDataResponseDTO getSavedCustomElementDataForSn(@RequestBody CustomElementGetSaveDataRequestDTO request) {
        CustomElementGetSaveDataResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getSnCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new CustomElementGetSaveDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/dataCapture/getSavedCustomDataForAllRevision", method = RequestMethod.PUT)
    public @ResponseBody CustomElementGetSaveDataResponseDTO getSavedCustomElementDataForAllRevision(@RequestBody CustomElementGetSaveDataRequestDTO request) {
        CustomElementGetSaveDataResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getSnCustomElementsDataForAllRevision(request);
            }
        } catch (Exception ex) {
            response = new CustomElementGetSaveDataResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/dataCapture/getSavedDataAll", method = RequestMethod.PUT)
    public @ResponseBody CustomElementGetSaveDataResponseDTO getSavedCustomElementDataForSnAll(@RequestBody CustomElementGetSaveDataRequestDTO request) {
        CustomElementGetSaveDataResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getSnCustomElementsDataAll(request);
            }
        } catch (Exception e) {
            response = new CustomElementGetSaveDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForSn(@RequestBody CustomElementSaveRequestDto request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveSnCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "nc/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody NcCustomDataGetResponseDTO getSavedCustomElementDataForNc(@RequestBody NcCustomDataGetRequestDTO request) {
        NcCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getNcCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new NcCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "nc/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForNc(@RequestBody NcCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveNcCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "nc/dataCapture/getSavedAuditData", method = RequestMethod.PUT)
    public @ResponseBody NcCustomDataGetResponseDTO getSavedCustomElementAuditDataForNc(@RequestBody NcCustomDataGetRequestDTO request) {
        NcCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getNcCustomElementsAuditData(request);
            }
        } catch (Exception e) {
            response = new NcCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody ChCustomDataGetResponseDTO getSavedCustomElementDataForCh(@RequestBody ChCustomDataGetRequestDTO request) {
        ChCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getChCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new ChCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ch/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForCh(@RequestBody ChCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveChCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "am/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody AmCustomDataGetResponseDTO getSavedCustomElementDataForAm(@RequestBody AmCustomDataGetRequestDTO request) {
        AmCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getAmCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new AmCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "am/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForCh(@RequestBody AmCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveAmCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dm/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody DmCustomDataGetResponseDTO getSavedCustomElementDataForDM(@RequestBody DmCustomDataGetRequestDTO request) {
        DmCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getDmCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new DmCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dm/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForDM(@RequestBody DmCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveDmCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gt/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody GtCustomDataGetResponseDTO getSavedCustomElementDataForGt(@RequestBody GtCustomDataGetRequestDTO request) {
        GtCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getGtCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new GtCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gt/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForGt(@RequestBody GtCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveGtCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ip/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody IpCustomDataGetResponseDTO getSavedCustomElementDataForIp(@RequestBody IpCustomDataGetRequestDTO request) {
        IpCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getIpCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new IpCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ip/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForIp(@RequestBody IpCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveIpCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody RiCustomDataGetResponseDTO getSavedCustomElementDataForRi(@RequestBody RiCustomDataGetRequestDTO request) {
        RiCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getRiCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new RiCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForRi(@RequestBody RiCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveRiCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/findElements", method = RequestMethod.PUT)
    public @ResponseBody FindCustomElementsResponseDTO findElements(@RequestBody FindCustomElementsRequestDTO request){
        FindCustomElementsResponseDTO response = new FindCustomElementsResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.findCutomElements(request);
            }
        } catch (Exception e) {
            response = new FindCustomElementsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/getElementByPk", method = RequestMethod.PUT)
    public @ResponseBody CustomElementResponseDTO getElementByPk(@RequestBody CustomElementGetByPkDTO request){
        CustomElementResponseDTO response = new CustomElementResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getElementByPk(request);
            }
        } catch (Exception e) {
            response = new CustomElementResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/createOrUpdateCustomElement", method = RequestMethod.PUT)
    public @ResponseBody CustomElementCreateResponseDTO createOrUpdateCustomElement(@RequestBody CustomElementCreateRequestDTO request){
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.createOrUpdateCustomElement(request);
            }
        } catch (Exception e) {
            response = new CustomElementCreateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/updateSaveSfeSpcDataEntry", method = RequestMethod.PUT)
    public SfeSpcDataEntryUpdateResponseDTO updateSaveSfeSpcDataEntry(@RequestBody SfeSpcDataEntryUpdateRequestDTO request) {
        SfeSpcDataEntryUpdateResponseDTO response = new SfeSpcDataEntryUpdateResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.updateSaveSfeSpcDataEntry(request);
            }
        } catch (Exception e) {
            response = new SfeSpcDataEntryUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/deleteCustomElement", method = RequestMethod.PUT)
    public @ResponseBody
    CustomElementDeleteReactivateResponseDTO deleteCustomElement(@RequestBody CustomElementDeleteReactivateRequestDTO request){
        CustomElementDeleteReactivateResponseDTO response = new CustomElementDeleteReactivateResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.deleteCustomElement(request);
            }
        } catch (Exception e) {
            response = new CustomElementDeleteReactivateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/dataCapture/reactivateCustomElement", method = RequestMethod.PUT)
    public @ResponseBody
    CustomElementDeleteReactivateResponseDTO reactivateCustomElement(@RequestBody CustomElementDeleteReactivateRequestDTO request){
        CustomElementDeleteReactivateResponseDTO response = new CustomElementDeleteReactivateResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.reactivateCustomElement(request);
            }
        } catch (Exception ex) {
            response = new CustomElementDeleteReactivateResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dataCapture/dataSegment/auditTrail", method = RequestMethod.PUT)
    public @ResponseBody DataSegmentAuditTrailDTO getSegmentAuditTrail(@RequestBody CustomElementAuditTrailRequestDTO request){
        DataSegmentAuditTrailDTO response = new DataSegmentAuditTrailDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getSegmentAuditTrail(request);
            }
        } catch (Exception e) {
            response = new DataSegmentAuditTrailDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ca/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody CaCustomDataGetResponseDTO getSavedCustomElementDataForCa(@RequestBody CaCustomDataGetRequestDTO request) {
        CaCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getCaCustomElementsData(request);
            }
        } catch (Exception ex) {
            response = new CaCustomDataGetResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ca/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForCa(@RequestBody CaCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveCaCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/dataCapture/getCustomElementsByPkList", method = RequestMethod.PUT)
    public @ResponseBody GetCustomElementsResponseDTO getCustomElementsByPkList(@RequestBody GetCustomElementRequestDTO request) {
        GetCustomElementsResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getCustomElementsByPkList(request);
            }
        } catch (Throwable e) {
            response = new GetCustomElementsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dataCapture/createOrUpdateOperationTimeLapse", method = RequestMethod.PUT)
    public @ResponseBody CreateOperationTimeLapseResponseDTO CreateOperationTimeLapse(@RequestBody CreateOperationTimeLapseRequestDTO request) {
        CreateOperationTimeLapseResponseDTO response = null;
        try {
            if(request != null){
                response = customDataCaptureService.saveOrUpdateOperationTimeLapseData(request);
            }
        } catch (Throwable e) {
            response = new CreateOperationTimeLapseResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dataCapture/getOperationTimeLapseList", method = RequestMethod.PUT)
    public @ResponseBody CreateOperationTimeLapseResponseDTO getOperationTimeLapse(@RequestBody GetOperationTimeLapseRequestDTO request) {
        CreateOperationTimeLapseResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = customDataCaptureService.getOperationTimeLapse(request);
            }
        } catch (Throwable e) {
            response = new CreateOperationTimeLapseResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/dataCapture/getCustDataCalcRunTimeForSn", method =  RequestMethod.PUT) 
    public GetCustomDataCalcRunTimeDataForSnResponseDTO getCustomDataCalcRunTimeDataForSn(@RequestBody GetCustomDataCalcRunTimeDataForSnRequestDTO request) {
        GetCustomDataCalcRunTimeDataForSnResponseDTO response = new GetCustomDataCalcRunTimeDataForSnResponseDTO();
        try {
            if(request != null && request.validate()) {
                response = customDataCaptureService.getCustomDataCalcRunTimeDataForSn(request);
            }
        } catch(Throwable e) {
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "sn/dataCapture/saveCustDataCalcRunTimeForSn", method = RequestMethod.PUT)
    public SaveCustomDataCalcRunTimeForSnResponseDTO saveCustomDataCalcRunTimeDataForSn(@RequestBody SaveCustomDataCalcRunTimeForSnRequestDTO request) {
        SaveCustomDataCalcRunTimeForSnResponseDTO response = new SaveCustomDataCalcRunTimeForSnResponseDTO();
        try {
            if(request != null && request.validate()) {
                response = customDataCaptureService.saveCustomDataCalcRunTimeDataForSn(request);
            }
        } catch(Throwable e){
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "sn/dataCapture/validateAssetNumberOrFamily", method = RequestMethod.PUT)
    public BaseDTO validateAssetNumberOrFamily(@RequestBody CustomElementCreateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            if(request != null && request.validate()) {
                response.setMessage(customDataCaptureService.validateInputsForCustomElements(request));
            }
        } catch(Throwable e){
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "/dataCapture/getAllElementsForABatch", method = RequestMethod.PUT)
    public @ResponseBody GetCustomElementsInBatchResponseDTO getElementsByCustomRecord(@RequestBody GetCustomElementsInBatchRequestDTO request){
        GetCustomElementsInBatchResponseDTO response = new GetCustomElementsInBatchResponseDTO();
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getCustomElementsInBatch(request);
            }
        } catch (Exception e) {
            response = new GetCustomElementsInBatchResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/dataCapture/saveDataInBatches", method = RequestMethod.PUT)
    public @ResponseBody CustomElementsSaveInBatchResponseDTO saveCustomElementDataInBatchesForSn(@RequestBody CustomElementsSaveInBatchRequestDTO request) {
        CustomElementsSaveInBatchResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveSnCustomDataInBatches(request);
            }
        } catch (Throwable e) {
            response = new CustomElementsSaveInBatchResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/dataCapture/getSavedDataForMultipleSteps", method = RequestMethod.PUT)
    public @ResponseBody
    CustomElementGetSaveDataForMultipleStepsResponseDTO getSavedCustomElementDataForSn(@RequestBody CustomElementGetSaveDataForMultipleStepsRequestDTO request) {
        CustomElementGetSaveDataForMultipleStepsResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getSnCustomElementsDataForMultipleSteps(request);
            }
        } catch (Exception e) {
            response = new CustomElementGetSaveDataForMultipleStepsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sr/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody SrCustomDataGetResponseDTO getSavedCustomElementDataForNc(@RequestBody SrCustomDataGetRequestDTO request) {
        SrCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getSrCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new SrCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sr/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForSr(@RequestBody SrCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveSrCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/dataCapture/getGUiAssetSpecData", method = RequestMethod.PUT)
    public @ResponseBody
    GetGUiAssetSpecDataResponseDTO getGUiAssetSpecData (@RequestBody GetGUiAssetSpecDataRequestDTO request) {
        GetGUiAssetSpecDataResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = customDataCaptureService.getGUiAssetSpecData(request);
            }
        } catch (Exception e) {
            response = new GetGUiAssetSpecDataResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/dataCapture/deletePieceData", method = RequestMethod.PUT)
    public @ResponseBody
    DeletePieceDataResponseDTO deletePieceData(@RequestBody DeletePieceDataRequestDTO request) {
        DeletePieceDataResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.deleteSnPieceData(request);
            }
        } catch (Throwable e) {
            response = new DeletePieceDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "apq/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody ApqCustomDataGetResponseDTO getSavedCustomElementDataForApq(@RequestBody ApqCustomDataGetRequestDTO request) {
        ApqCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getApqCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new ApqCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "apq/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForApq(@RequestBody ApqCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveApqCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody
    RskCustomDataGetResponseDTO getSavedCustomElementDataForRsk(@RequestBody RskCustomDataGetRequestDTO request) {
        RskCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getRskCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new RskCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForRsk(@RequestBody RskCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveRskCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "fme/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody
    FmeCustomDataGetResponseDTO getSavedCustomElementDataForFme(@RequestBody FmeCustomDataGetRequestDTO request) {
        FmeCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getFmeCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new FmeCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "fme/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForFme(@RequestBody FmeCustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveFmeCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "im/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterCustomDataGetResponseDTO getSavedCustomElementDataForItemMaster(@RequestBody CustomDataGetRequestDTO request) {
        ItemMasterCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getItemMasterCustomElementData(request);
            }
        } catch (Exception e) {
            response = new ItemMasterCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "im/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForItemMaster(@RequestBody CustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveImCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "generic/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody GenericCustomDataGetResponseDTO getGenericCustomElementsData(@RequestBody GenericCustomDataGetRequestDTO request) {
        GenericCustomDataGetResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.getGenericCustomElementsData(request);
            }
        } catch (Exception e) {
            response = new GenericCustomDataGetResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCmCustomData(@RequestBody CustomDataSaveRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = customDataCaptureService.saveCmCustomData(request);
            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/dataCapture/saveData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO saveCustomElementDataForTraceableConfig(@RequestBody CustomElementTraceableConfigReqDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = customDataCaptureService.saveCustomElementDataForTraceableConfig(request);

            }
        } catch (Throwable e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/dataCapture/getSavedData", method = RequestMethod.PUT)
    public @ResponseBody TraceableConfigCustomDataResponseDTO getSavedCustomElementDataForTraceableConfig(@RequestBody TraceableConfigCustomDataRequestDTO request) {
        TraceableConfigCustomDataResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = customDataCaptureService.getSavedCustomElementDataForTraceableConfig(request);
            }
        } catch (Exception e) {
            response = new TraceableConfigCustomDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/dataCapture/applyCustomChangesToAllBatchInGroupFromShopData", method = RequestMethod.PUT)
    public @ResponseBody CustomElementSaveResponseDTO applyCustomDataChangesFromShopDataToAllBatchesInAGroup(@RequestBody ApplyCustomElementChangesToAllBatchInAGroupRequestDTO request) {
        CustomElementSaveResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = customDataCaptureService.applyCustomDataChangesFromShopDataToAllBatchesInAGroup(request);
            }
        } catch(Exception e) {
            response = new CustomElementSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
