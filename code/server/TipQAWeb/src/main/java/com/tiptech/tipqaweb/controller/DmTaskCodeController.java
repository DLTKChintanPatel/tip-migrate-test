// LINT_TAG E3E4B9016B6937404445BE914C391A21D5372058DDD38E05B29CF2C9D442E82D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.DmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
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
    
    @Autowired
    private DmTaskCodeDAO dmTaskCodeDAO;
    
    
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
    public ResultDTO updateDMTaskCode(@RequestBody DmTaskCodeRequestDTO req) {
        ResultDTO response = new ResultDTO();
        try {
            if(req != null && req.validate()) {
                    
                    if (dmTaskCodeDAO.checkDMTaskCode(req.getTaskCode())!=null && !req.isIsUpdate()) {
                            response.setMessage("DUPLICATE");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                    }else {
                    response = dmTaskCodeService.updateDmTaskCode(req);
            }
        } }catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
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
    
    
   @RequestMapping(value = "dm/deleteDMTaskCodeRecord", method = RequestMethod.PUT)
    public @ResponseBody DmTaskCodeResponseDTO deleteDMTaskCodeRecord(@RequestBody DmTaskCodeRequestDTO request){
        DmTaskCodeResponseDTO response = null;
        try {
            response = dmTaskCodeService.deleteDMTaskCodeRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    
}
