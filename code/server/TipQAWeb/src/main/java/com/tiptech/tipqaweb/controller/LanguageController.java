/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.LanguageListDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.LanguageResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.service.LanguageService;
import edu.emory.mathcs.backport.java.util.Collections;
import java.util.ArrayList;
import java.util.Comparator;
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
@RestController(value = "LanguageController")
public class LanguageController {
    
    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaweb.controller.LanguageController.class);
    
    @Autowired
    private LanguageService langService;
    
    //Get all languages from java.util.Locale
    @RequestMapping(value = "/getLanguages", method = RequestMethod.PUT)
    public LanguageResponseDTO getLanguages(){
        List<LanguageListDTO> languageDTO = new ArrayList();
        LanguageResponseDTO response  = new LanguageResponseDTO();
        try {
            Locale[] languagesList = Locale.getAvailableLocales();
            List<Locale> temper = new ArrayList();
            for(int i=1;i<languagesList.length;i++){
                temper.add(languagesList[i]);
            }
            Locale locale = null;
            LanguageListDTO tempLanguageListDTO = null;
            for (Locale temp : temper) {
                locale = temp;
                tempLanguageListDTO = new LanguageListDTO();
                tempLanguageListDTO.setLangLocale(locale.toString());
                tempLanguageListDTO.setLanguage(locale.getDisplayName());
                languageDTO.add(tempLanguageListDTO);
            }
            Collections.sort(languageDTO, new Comparator() {
                @Override
                public int compare(Object o1, Object o2) {
                    LanguageListDTO o1Lang = (LanguageListDTO)o1;
                    LanguageListDTO o2Lang = (LanguageListDTO)o2;
                    return (o1Lang.getLanguage().compareTo(o2Lang.getLanguage()));
                }
            });
            response.setLangList(languageDTO);        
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
            System.out.println(req.toString());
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
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GetLanguagePreferanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/setAvailableLanguages", method = RequestMethod.PUT)
    public UpdateLanguagePreferanceResponseDTO setAvailableLanguages(@RequestBody UpdateLanguagePreferanceRequestDTO req){
        UpdateLanguagePreferanceResponseDTO response  = new UpdateLanguagePreferanceResponseDTO();
        try {    
            boolean result = langService.setAvailableLanguage(req);
            if (result == true) {
                response.setMessageUpdate("Available languages saved.");
                response.setIsSuccess("true");
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessageUpdate("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/getAvailableLanguages", method = RequestMethod.PUT)
    public GetLanguagePreferanceResponseDTO getAvailableLanguages(){
        GetLanguagePreferanceResponseDTO response  = null;
    try {    
            response = langService.getAvailableLanguage();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetLanguagePreferanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
}
