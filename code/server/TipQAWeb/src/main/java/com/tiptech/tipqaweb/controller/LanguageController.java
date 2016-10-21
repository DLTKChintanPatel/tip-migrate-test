/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GetLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.LanguageResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.service.LanguageService;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */
@RestController
public class LanguageController {
    
    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaweb.controller.LanguageController.class);
    
    @Autowired
    private LanguageService langService;
    
    @RequestMapping(value = "/getLanguages", method = RequestMethod.PUT)
    public LanguageResponseDTO getLanguages(){
        LanguageResponseDTO response  = new LanguageResponseDTO();
        try {
            Locale[] languagesList = Locale.getAvailableLocales();
            List<String> tempList = new ArrayList();
            Locale locale = null;
            for (int i=1; i<languagesList.length; i++) {
                locale = languagesList[i];
               tempList.add(locale.getDisplayName());
               //System.out.println(tempList);
            }
            tempList.sort(null);
            System.out.println(tempList);
            response.setLanguageList(tempList);
            
        } catch (Exception e) {   
            logger.error(e.getMessage(), e);
        }
        return response;

    }
    
    
    @RequestMapping(value = "/updateLanguagePreferance", method = RequestMethod.PUT)
    public UpdateLanguagePreferanceResponseDTO updateLanguage(@RequestBody UpdateLanguagePreferanceRequestDTO req){
        UpdateLanguagePreferanceResponseDTO response  = new UpdateLanguagePreferanceResponseDTO();
        try {    
            boolean result = langService.setLanguage(req);
            if (result == true) {
                response.setMessageUpdate("The Language Update was successfull");
                response.setIsSuccess("true");
            }
            
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessageUpdate("Service failed due to unexpected exception.");
        }
        return response;

    }
    
    
    
    @RequestMapping(value = "/getLanguagePreferance", method = RequestMethod.PUT)
    public GetLanguagePreferanceResponseDTO getLanguagePreferance(@RequestBody GetLanguagePreferanceRequestDTO req){
        GetLanguagePreferanceResponseDTO response  = null;
    try {    
            response = langService.getLanguage(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetLanguagePreferanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;

    }
    
    
}
