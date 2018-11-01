// LINT_TAG CF71513B6731032680B351AEFAEBCC729C7D939974AA3376590BB3C5D01775AC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.service.CaTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author Dhaivat
 */
@Controller(value = "CaTypeController")
public class CaTypeController {
    
    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CaTypeService caTypeService;
    
    @RequestMapping(value = "ca/getCaTypeList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeListResponseDTO getCaTypeList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = caTypeService.getCaTypeList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeUpdateSaveResponseDTO updateSaveCaTypeRecord(@RequestBody CaTypeUpdateSaveRequestDTO request){
        CaTypeUpdateSaveResponseDTO response = null;
        try {
            response = caTypeService.updateSaveCaTypeRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeRecord(@RequestBody CaTypeRequestDTO request){
        BaseDTO response = null;
        try {
            response = caTypeService.deleteCaTypeRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
}
