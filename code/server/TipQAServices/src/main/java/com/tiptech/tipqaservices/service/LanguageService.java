/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceRequestDTO;
import java.sql.Clob;
import java.sql.SQLException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */

@Service(value = "LanguageService")
@Scope("singleton")
public class LanguageService {
    
    final static Logger logger = LogManager.getLogger(LanguageService.class);

    
    @Autowired
    private GUserSettingsDAO gUserSettingDAO;
        
    public boolean setLanguage(UpdateLanguagePreferanceRequestDTO req) {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";
        String lData = req.getLanguage();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }

    public GetLanguagePreferanceResponseDTO getLanguage(GetLanguagePreferanceRequestDTO req) throws SQLException {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";

        String loginId = req.getLoginId();
        GetLanguagePreferanceResponseDTO response = new GetLanguagePreferanceResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        if (gUserSettings != null) {
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }
    
    public boolean setAvailableLanguage(UpdateLanguagePreferanceRequestDTO req) {
        final String settingType = "7";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";
        String lData = req.getLanguage();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }
    
    public GetLanguagePreferanceResponseDTO getAvailableLanguage() throws SQLException {
        final String settingType = "7";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";

        GetLanguagePreferanceResponseDTO response = new GetLanguagePreferanceResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGlobalGUserSettings(settingType, genericName, specificName);
        if (gUserSettings != null) {
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }
}
