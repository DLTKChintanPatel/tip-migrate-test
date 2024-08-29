// LINT_TAG E45797143EBC4DA1108F97AE52EC41F1134160CAC0A485782F52E621FFC6E455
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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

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
    private HttpSession httpSession;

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
         Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
         String[] menuAccessMapValues = {"DMfrmGKeyword649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = keywordService.updateKeyword(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmGKeyword649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = keywordService.deleteGKeywordRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmGKeyword649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = keywordService.getGKeyword(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
