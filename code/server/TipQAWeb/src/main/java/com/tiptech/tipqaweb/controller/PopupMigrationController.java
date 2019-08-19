/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.PopupMigrationRequestDTO;
import com.tiptech.tipqaservices.service.PopupMigrationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "PopupMigrationController")
public class PopupMigrationController {

    final static Logger logger = LogManager.getLogger(PopupMigrationController.class);

    @Autowired
    private PopupMigrationService popupMigrationService;
    
    @RequestMapping(value = "/migration/ncPopup21", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO migrateNcPopup21(@RequestBody PopupMigrationRequestDTO requestDTO) throws Exception {
        BaseDTO responseDTO = null;
        try {
            responseDTO = popupMigrationService.migrateNcPopup21(requestDTO);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new BaseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

}
