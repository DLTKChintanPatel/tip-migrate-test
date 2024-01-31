// LINT_TAG AAAE0836A5D9178B36B6B1A06D58DF61AF4603DD6423DCB1905DF76DD2ADB12A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.CreateOrUpdateItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldResponseDTO;
import com.tiptech.tipqaservices.service.ItemMasterHoldService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

@RestController(value = "ItemMasterHoldController")
public class ItemMasterHoldController {
    final static Logger logger = LogManager.getLogger(ItemMasterHoldController.class);
    
    @Autowired
    ItemMasterHoldService itemMasterHoldService;

    @RequestMapping(value = "/getItemMasterOnHold", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterHoldResponseDTO getItemMasterOnHold(@RequestBody ItemMasterHoldRequestDTO req){
        ItemMasterHoldResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return itemMasterHoldService.getItemMasterOnHold(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterHoldResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }    
    
    @RequestMapping(value = "itemMaster/getItemMasterHoldList", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterHoldListResponseDTO getItemMasterHoldList(@RequestBody ItemMasterHoldRequestDTO req){
        ItemMasterHoldListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return itemMasterHoldService.getItemMasterHoldList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterHoldListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }   
    
    @RequestMapping(value = "itemMaster/getItemMasterHoldAuditList", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterHoldListResponseDTO getItemMasterHoldAuditList(@RequestBody ItemMasterHoldRequestDTO req){
        ItemMasterHoldListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return itemMasterHoldService.getItemMasterHoldAuditList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterHoldListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }  
    
    @RequestMapping(value = "itemMaster/holdOrReleasePart", method = RequestMethod.PUT)
    public @ResponseBody CreateOrUpdateItemMasterHoldRequestDTO holdOrReleasePart(@RequestBody CreateOrUpdateItemMasterHoldRequestDTO req){
        CreateOrUpdateItemMasterHoldRequestDTO response = null;
        try {
            return itemMasterHoldService.createOrUpdateItemMaster(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CreateOrUpdateItemMasterHoldRequestDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    } 
    
    
    
}
