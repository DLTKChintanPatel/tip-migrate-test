// LINT_TAG 42F96FA362B91DA63B46B502D84D3C2E46B5D6F4BBA9B3DE464A33AF36D678D4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.DmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.service.DmTaskCodeService;
import static com.tiptech.tipqaweb.controller.DMCategoryController.logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

/**
 *
 * @author Ryali
 */

@Controller(value = "DmTaskCodeController")
public class DmTaskCodeController {
    
    
    @Autowired
    private DmTaskCodeService dmTaskCodeService;
    
    
    @RequestMapping(value = "dm/getDMTaskCode", method = RequestMethod.PUT)
    public DmTaskCodeResponseDTO getDMTaskCode(@RequestBody DmTaskCodeRequestDTO req) {
        DmTaskCodeResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = dmTaskCodeService.getDmTaskCode(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
    @RequestMapping(value = "dm/updateDMTaskCode", method = RequestMethod.PUT)
    public SaveOrUpdateDmTaskCodeResponseDTO updateDMTaskCode(@RequestBody SaveOrUpdateDmTaskCodeRequestDTO request){
        SaveOrUpdateDmTaskCodeResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = dmTaskCodeService.updateDmTaskCode(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateDmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "dm/getDmTaskCodeList", method = RequestMethod.PUT)
    public @ResponseBody DmTaskCodeResponseDTO getDmTaskCodeList(){
        DmTaskCodeResponseDTO response = null;
        try {
            response = dmTaskCodeService.getDmTaskCodeList();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
}
