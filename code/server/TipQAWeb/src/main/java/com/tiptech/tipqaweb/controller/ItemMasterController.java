// LINT_TAG 25212BD2113A2F9C5DD68F89263BE84B69B3DE93F9E0AE74C3A0712B7279C000
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.service.ItemMasterService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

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
