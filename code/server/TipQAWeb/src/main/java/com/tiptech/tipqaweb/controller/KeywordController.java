// LINT_TAG F9652E0B76BB11B56A005D05282FFD8C9DA823B05C0481ECE4CA5870607D5C47
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.KeywordDAO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.KeywordListResponseDTO;
import com.tiptech.tipqaservices.dto.KeywordRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.KeywordService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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

@RestController(value = "KeywordController")
public class KeywordController {
    
    final static Logger logger = LogManager.getLogger(KeywordController.class);
    
    @Autowired
    private KeywordService keywordService;
    
    @Autowired
    private KeywordDAO keywordDAO;
    
    

   @RequestMapping(value = "dm/getKeywordList", method = RequestMethod.PUT)
    public @ResponseBody KeywordListResponseDTO getKeywordList(){
        KeywordListResponseDTO response = null;
        try {
            response = keywordService.getKeywordList();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new KeywordListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
     @RequestMapping(value = "dm/updateKeyword", method = RequestMethod.PUT)
    public ResultDTO updateKeyword(@RequestBody KeywordRequestDTO req) {
        ResultDTO response = new ResultDTO();
        try {
                if (req.getGkeywordPk()== 0) {
                    if (keywordDAO.dmGKeywordCheck(req.getKeyword(),req.getBusinessUnit())!=null) {
                            response.setMessage("DUPLICATE");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                    }else {
                    response = keywordService.updateKeyword(req);
                } 
                }else {
                    response = keywordService.updateKeyword(req);
                }
           
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "dm/deleteKeywordRecord", method = RequestMethod.PUT)
    public @ResponseBody KeywordListResponseDTO deleteKeywordRecord(@RequestBody KeywordRequestDTO request){
        KeywordListResponseDTO response = null;
        try {
            response = keywordService.deleteGKeywordRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new KeywordListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "dm/getGKeyword", method = RequestMethod.PUT)
    public KeywordListResponseDTO getGKeyword(@RequestBody KeywordRequestDTO req) {
        KeywordListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = keywordService.getGKeyword(req);
            } 
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new KeywordListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
}
