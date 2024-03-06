// LINT_TAG 21EC38B561C0BC731F59BAE314D2277A2F732DD3F8A1EB26708E32C0F6638D22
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
        //this end-point is not being called from front-end
        try {
            responseDTO = popupMigrationService.migrateNcPopup21(requestDTO);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new BaseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    //NC popup ID 32 => NC Generic Popup(2)
    @RequestMapping(value = "/migration/ncPopup32", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO migrateNcPopup32(@RequestBody PopupMigrationRequestDTO requestDTO) throws Exception {
        BaseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            responseDTO = popupMigrationService.migrateNcPopup32(requestDTO);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new BaseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    //CA popup ID 34 => CA Discrepancy Popup(1)
    //CA Popup ID 35 => CA Generic Popup(2)
    @RequestMapping(value = "/migration/caPopup", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO migrateCaPopup34(@RequestBody PopupMigrationRequestDTO requestDTO) throws Exception {
        BaseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            responseDTO = popupMigrationService.migrateCaPopup(requestDTO);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new BaseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/migration/popupMigration", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO migratePopups(@RequestBody PopupMigrationRequestDTO requestDTO) throws Exception {
        BaseDTO responseDTO = null;
        try {
            responseDTO = popupMigrationService.migratePopups(requestDTO);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new BaseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }
}
