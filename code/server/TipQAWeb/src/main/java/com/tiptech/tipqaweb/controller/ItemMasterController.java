// LINT_TAG 8521A9DBB4B8FE30C4D9A247E251DD87C5460698478EACEF1A742595EEE5DB6C
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.GetIntervalControlRequestDTO;
import com.tiptech.tipqaservices.dto.GetIntervalControlResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateIntervalControlRequestDTO;
import com.tiptech.tipqaservices.service.ItemMasterService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ItemMasterController")
public class ItemMasterController {
    
    final static Logger logger = LogManager.getLogger(ItemMasterController.class);
    
    @Autowired
    ItemMasterService itemMasterService;
    
    @RequestMapping(value = "itemMaster/getItemMaster", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterResponseDTO getItemMaster(@RequestBody ItemMasterRequestDTO req){
        ItemMasterResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return itemMasterService.getItemMaster( req );
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/getIntervalControl", method = RequestMethod.PUT)
    public @ResponseBody
    GetIntervalControlResponseDTO getIntervalControl(@RequestBody GetIntervalControlRequestDTO req) {
        GetIntervalControlResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return itemMasterService.getIntervalControl( req );
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetIntervalControlResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/saveUpdateIntervalControl", method = RequestMethod.PUT)
    public @ResponseBody
    GetIntervalControlResponseDTO saveUpdateIntervalControl(@RequestBody SaveUpdateIntervalControlRequestDTO req) {
        GetIntervalControlResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return itemMasterService.saveUpdateIntervalControl( req );
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetIntervalControlResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/getPartFamilies", method = RequestMethod.PUT)
    public @ResponseBody FindPartNumberResponseDTO getPartFamilies(@RequestBody FindPartNumberRequestDTO req) {
        FindPartNumberResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response =  itemMasterService.getPartFamilies( req );
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FindPartNumberResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
