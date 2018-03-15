/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.type.TypeFactory;
import com.tiptech.tipqadatamodel.dto.LanguageListDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.LanguageResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.service.LanguageService;
import edu.emory.mathcs.backport.java.util.Collections;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import javax.json.JsonArray;
import javax.json.JsonObject;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.opensaml.saml2.core.Response;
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
    public LanguageResponseDTO getLanguages() {
        LanguageResponseDTO response = null;
        try {
            response = langService.getAllLanguages();
        } catch (Exception e) {
            response = new LanguageResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Service failed due to unexpected exception.");
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "/updateLanguagePreferance", method = RequestMethod.PUT)
    public UpdateLanguagePreferanceResponseDTO updateLanguage(@RequestBody UpdateLanguagePreferanceRequestDTO req) {
        UpdateLanguagePreferanceResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                boolean result = langService.setLanguagePreference(req);
                if (result == true) {
                    response = new UpdateLanguagePreferanceResponseDTO();
                    response.setMessageUpdate("The Language Update was successfull");
                    response.setIsSuccess("true");
                }
            }
        } catch (Exception e) {
            //System.out.println(req.toString());
            response = new UpdateLanguagePreferanceResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageUpdate(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getLanguagePreferance", method = RequestMethod.PUT)
    public LanguageResponseDTO getLanguagePreferance(@RequestBody GetLanguagePreferanceRequestDTO req) {
        LanguageResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = langService.getLanguagePreference(req);
            }
        } catch (Exception e) {
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new LanguageResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
            //response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/setAvailableLanguages", method = RequestMethod.PUT)
    public UpdateLanguagePreferanceResponseDTO setAvailableLanguages(@RequestBody UpdateLanguagePreferanceRequestDTO req) {
        UpdateLanguagePreferanceResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                boolean result = langService.setAvailableLanguage(req);
                if (result == true) {
                    response = new UpdateLanguagePreferanceResponseDTO();
                    response.setMessageUpdate("Available languages saved.");
                    response.setIsSuccess("true");
                }
            }
        } catch (Exception e) {
            response = new UpdateLanguagePreferanceResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessageUpdate(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getAvailableLanguages", method = RequestMethod.PUT)
    public GetLanguagePreferanceResponseDTO getAvailableLanguages() {
        GetLanguagePreferanceResponseDTO response = null;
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
