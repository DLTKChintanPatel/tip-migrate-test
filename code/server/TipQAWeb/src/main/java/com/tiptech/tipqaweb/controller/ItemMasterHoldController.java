package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldResponseDTO;
import com.tiptech.tipqaservices.service.ItemMasterHoldService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller(value = "ItemMasterHoldController")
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
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            //ItemMasterHoldResponseDTO response = new ItemMasterHoldResponseDTO();
            response = new ItemMasterHoldResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }    
}
