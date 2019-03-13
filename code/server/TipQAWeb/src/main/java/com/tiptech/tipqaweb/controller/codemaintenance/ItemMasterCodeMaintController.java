// LINT_TAG B2E7FC526463703A9EC83DB4BB90FABCB3ADB8B5828483B49B041C02544DA369
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CreateOrUpdateOpportunityCountRequestDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListResponseDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterRequestDTO;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqadatamodel.aspect.Loggable;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "ItemMasterCodeMaintController")
public class ItemMasterCodeMaintController {
    
    final static Logger logger = LogManager.getLogger(ItemMasterCodeMaintController.class);
    
    @Autowired
    private ItemMasterService itemMasterService;
    
    @Loggable
    @RequestMapping(value = "itemMaster/getItemMasterList", method = RequestMethod.PUT)
    public @ResponseBody GetItemMasterQueryResponseDTO getItemMasterQueryResult(@RequestBody GetItemMasterQueryRequestDTO req) {
        GetItemMasterQueryResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = itemMasterService.getItemMasterQueryResult(req);
            }
        } catch (Throwable e) {
            response = new GetItemMasterQueryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "itemMaster/createOrUpdateItemMaster", method = RequestMethod.PUT)
    public @ResponseBody SaveItemMasterRequestDTO saveOrUpdateItemMasterRecord(@RequestBody SaveItemMasterRequestDTO req) {
        SaveItemMasterRequestDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = itemMasterService.createOrUpdateItemMaster(req);
            }
        } catch (Throwable e) {
            response = new SaveItemMasterRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "itemMaster/deactivateActivateItemMasterRecord", method = RequestMethod.PUT)
    public @ResponseBody SaveItemMasterRequestDTO activateDeactivateItemMasterRecord(@RequestBody SaveItemMasterRequestDTO req) {
        SaveItemMasterRequestDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = itemMasterService.activateDeactivateItemMasterRecord(req);
            }
        } catch (Throwable e) {
            response = new SaveItemMasterRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "itemMaster/massUpdateItemMaster", method = RequestMethod.PUT)
    public @ResponseBody SaveItemMasterMassUpdateResponseDTO massUpdateItemMasterData(@RequestBody SaveItemMasterMassUpdateRequestDTO req) {
        SaveItemMasterMassUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = itemMasterService.performMassUpdateForItemMasterData(req);
            }
        } catch (Throwable e) {
            response = new SaveItemMasterMassUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "itemMaster/getOpportunityCountList", method = RequestMethod.PUT)
    public @ResponseBody GetPnToOpeationRelListResponseDTO getOpportunityCountList(@RequestBody GetPnToOpeationRelListRequestDTO req) {
        GetPnToOpeationRelListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = itemMasterService.getPnToOperationByPnList(req);
            }
        } catch (Throwable e) {
            response = new GetPnToOpeationRelListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "itemMaster/getAlernatePartList", method = RequestMethod.PUT)
    public @ResponseBody GetAlternatePartListResponseDTO getAlernatePartList(@RequestBody GetAlternatePartListRequestDTO req) {
        GetAlternatePartListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = itemMasterService.getAlternatePartListByPn(req);
            }
        } catch (Throwable e) {
            response = new GetAlternatePartListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "itemMaster/createOrUpdateOpportunityCount", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateOpportunityCountForItemMaster(@RequestBody CreateOrUpdateOpportunityCountRequestDTO request){
        BaseDTO response = null;
        try {
            response = itemMasterService.createOrUpdateOpportunityCount(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "itemMaster/deleteOpportunityCount", method = RequestMethod.PUT)
    public BaseDTO deleteOpportunityCountForItemMaster(@RequestBody CreateOrUpdateOpportunityCountRequestDTO request){
        BaseDTO response = null;
        try {
            response = itemMasterService.deleteOpportunityCount(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

}
