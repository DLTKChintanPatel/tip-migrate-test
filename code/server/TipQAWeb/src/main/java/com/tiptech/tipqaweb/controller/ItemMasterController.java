// LINT_TAG 371D8508EB695FA2D85264F2A33865BE987CDD2498C37EEEBA7091827C4CF95B
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.StringListResponseDTO;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqaweb.aspect.Loggable;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller(value = "ItemMasterController")
public class ItemMasterController {
    
    final static Logger logger = LogManager.getLogger(ItemMasterController.class);
    
    @Autowired
    ItemMasterService itemMasterService;
    
    @Loggable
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
    public @ResponseBody StringListResponseDTO getPartFamilies(@RequestBody BusinessUnitOnlyRequestDTO req) {
        StringListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return itemMasterService.getPartFamilies( req );
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new StringListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
