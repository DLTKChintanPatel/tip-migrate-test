/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqaservices.dto.UserPreferenceRequestDTO;
import com.tiptech.tipqaservices.dto.UserPreferenceResponseDTO;
import java.sql.Clob;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Anand
 */
@Service(value = "UserPreferenceService")
@Scope("singleton")
public class UserPreferenceService {
    
    @Autowired
    private GUserSettingsDAO gUserSettingDAO;
    
    public UserPreferenceResponseDTO getUserPreferences(UserPreferenceRequestDTO request) throws Exception{
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";
        
        String loginId = request.getLoginId();
        UserPreferenceResponseDTO response = new UserPreferenceResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        if(gUserSettings != null){
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }

    public boolean setUserPreferences(UserPreferenceRequestDTO req) {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";
        String lData = req.getlData();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }
    
}
