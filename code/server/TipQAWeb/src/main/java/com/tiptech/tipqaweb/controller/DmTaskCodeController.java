// LINT_TAG 24300FF84E08E717EDEC4722E7F27DC71BAD2A51B058A6942F5874299E880ADD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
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
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Ryali
 */

@RestController(value = "DmTaskCodeController")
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
    public @ResponseBody DmTaskCodeResponseDTO getDmTaskCodeList(@RequestBody BaseRequestDTO req) {
        DmTaskCodeResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = dmTaskCodeService.getDmTaskCodeList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
}
