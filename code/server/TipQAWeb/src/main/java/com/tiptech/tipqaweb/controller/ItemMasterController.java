// LINT_TAG 8DA9B19FF4B0EE2D5C208C54A9E3647700A853AE88BBEA9FA36910070F715CDC
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.StringListResponseDTO;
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
