// LINT_TAG B7B2977F1F82A94AF027B6110CDFD203DB492DD7A5C462611EA251E97A3F40D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.LanguageResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePropertiesRequestDTO;
import com.tiptech.tipqaservices.dto.getLanguageRequestDTO;
import com.tiptech.tipqaservices.service.LanguageService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.ServletContext;
import java.io.IOException;
import java.sql.SQLException;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;


/**
 *
 * @author Dhaivat
 */
@RestController(value = "LanguageController")
public class LanguageController {

    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaweb.controller.LanguageController.class);

    @Autowired
    private LanguageService langService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ServletContext context;

    @Autowired
    private HttpSession httpSession;

    //Get all languages from java.util.Locale
    @RequestMapping(value = "/getLanguages", method = RequestMethod.PUT)
    public LanguageResponseDTO getLanguages() {
        LanguageResponseDTO response = null;
        //this end-point is being called from the app.component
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
        //this end-point is being called from the app.component
        try {

            boolean result = langService.setLanguagePreference(req);
            if (result == true) {
                response = new UpdateLanguagePreferanceResponseDTO();
                response.setMessageUpdate("The Language Update was successfull");
                response.setIsSuccess("true");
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
    public LanguageResponseDTO getLanguagePreferance(@RequestBody GetLanguagePreferanceRequestDTO req
    ) {
        //this end-point is being called from the app.component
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
    public UpdateLanguagePreferanceResponseDTO setAvailableLanguages(@RequestBody UpdateLanguagePreferanceRequestDTO req
    ) {
        //this end-point is being called from the app.component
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
        //this end-point is not being called from the front-end
        try {
            response = langService.getAvailableLanguage();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetLanguagePreferanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/saveCustomLanguageProperties", method = RequestMethod.PUT)
    public BaseDTO saveCustomLanguageProperties(@RequestBody UpdateLanguagePropertiesRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"AMfrmAmType472","CMfrmCmType1135","DMfrmDmType651", "GTfrmGtType475", "CHfrmChType506", "CAfrmCaType416", "RIfrmRiSetup480",
        "RSKfrmRskType1124", "SNfrmSnSetup482", "SRfrmSrSetup468", "FMEfrmFmeType"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                langService.saveCustomLanguageProperties(context.getRealPath(""), req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getLanguagePropertiesOnly", method = RequestMethod.PUT)
    public synchronized Object getLanguagePropertiesOnly(@RequestBody getLanguageRequestDTO languageDTO) throws IOException, SQLException {
        //this end-point is being called from LocalizationService
        if(!langService.isValidLanguage(languageDTO.getLanguage(), userInfo.getLoginId())){
            languageDTO.setLanguage(null);
        }
        return LanguageService.getLanguagePropertiesOnly(context.getRealPath(""), languageDTO.getLanguage());
    }

    @RequestMapping(value = "/getLanguageBasedOnPreference", method = RequestMethod.PUT)
    public synchronized Object getLanguageBasedOnPreference(@RequestBody GetLanguagePreferanceRequestDTO requestDTO) {
        try {
            return langService.getLanguageBasedOnPreference(requestDTO.getLoginId(), requestDTO.isAuthenticated(), context.getRealPath(""));
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
        }
        return null;
    }
}
