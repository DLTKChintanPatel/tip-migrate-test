// LINT_TAG D3D03B716D3AA14A8CC1255A4A43FF68E38488905158A38237361B1497E84031
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.KeywordResponseDTO;
import com.tiptech.tipqaservices.dto.KeywordRequestDTO;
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

//   @RequestMapping(value = "dm/getKeywordList", method = RequestMethod.PUT)
//    public @ResponseBody KeywordResponseDTO getKeywordList(){
//        KeywordResponseDTO response = null;
//        try {
//            response = keywordService.getKeywordList();
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new KeywordResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        
//        return response;
//    }
    
     @RequestMapping(value = "dm/updateKeyword", method = RequestMethod.PUT)
    public KeywordResponseDTO updateKeyword(@RequestBody KeywordRequestDTO req) {
        KeywordResponseDTO response = new KeywordResponseDTO();
        try {
            if(req != null && req.validate()) {
                response = keywordService.updateKeyword(req);
            }     
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new KeywordResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "dm/deleteKeywordRecord", method = RequestMethod.PUT)
    public @ResponseBody KeywordResponseDTO deleteKeywordRecord(@RequestBody KeywordRequestDTO request){
        KeywordResponseDTO response = null;
        try {
            response = keywordService.deleteGKeywordRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new KeywordResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "dm/getGKeyword", method = RequestMethod.PUT)
    public KeywordResponseDTO getGKeyword(@RequestBody KeywordRequestDTO req) {
        KeywordResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = keywordService.getGKeyword(req);
            } 
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new KeywordResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
}
