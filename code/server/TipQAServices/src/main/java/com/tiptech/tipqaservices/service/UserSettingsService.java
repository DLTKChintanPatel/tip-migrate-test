// LINT_TAG 6EBA4162AE99614EB31A104168678B4C887691E08BDA266DCCAB1FEE0667E315
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqaservices.dto.GetSplitterSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.SetSplitterSettingsResponseDTO;
import com.tiptech.tipqaservices.dto.SplitterSettingsDTO;
import com.tiptech.tipqaservices.dto.UserSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.UserSettingsResponseDTO;
import java.sql.Clob;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Anand
 */
@Service(value = "UserSettingsService")
@Scope("singleton")
public class UserSettingsService {
    
    @Autowired
    private GUserSettingsDAO gUserSettingDAO;
    
    public UserSettingsResponseDTO getUserPreferences(UserSettingsRequestDTO request) throws Exception{
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";
        
        String loginId = request.getLoginId();
        UserSettingsResponseDTO response = new UserSettingsResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        if(gUserSettings != null){
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }

    public boolean setUserPreferences(UserSettingsRequestDTO req) {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";
        String lData = req.getlData();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }
    
    public UserSettingsResponseDTO getMRUItems(UserSettingsRequestDTO request) throws Exception {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "MRU_ITEMS";
        
        String loginId = request.getLoginId();
        UserSettingsResponseDTO response = new UserSettingsResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        if(gUserSettings != null){
            Clob lData = gUserSettings.getLData();
            if(lData != null) {
                String s = lData.getSubString(1, (int) lData.length());
                response.setLData(s);        
            } else {
                response.setLData("[]");
            }
        }
        return response;
    }

    public boolean setMRUItems(UserSettingsRequestDTO req) {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "MRU_ITEMS";
        String lData = req.getlData();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }
    
    public UserSettingsResponseDTO getSfeSessionVars(UserSettingsRequestDTO request) throws Exception{
        final String settingType = "4";
        final String genericName = "SFESESSIONVARS";
        final String specificName = "SESSION_VARS";
        
        String loginId = request.getLoginId();
        UserSettingsResponseDTO response = new UserSettingsResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        if(gUserSettings != null){
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }

    public boolean setSfeSessionVars(UserSettingsRequestDTO req) {
        final String settingType = "4";
        final String genericName = "SFESESSIONVARS";
        final String specificName = "SESSION_VARS";
        String lData = req.getlData();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }
    
    public UserSettingsResponseDTO getUserFavorites(UserSettingsRequestDTO request) throws Exception{
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_FAVORITES";
        
        String loginId = request.getLoginId();
        UserSettingsResponseDTO response = new UserSettingsResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        if(gUserSettings != null){
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }

    public boolean setUserFavorites(UserSettingsRequestDTO req) {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_FAVORITES";
        String lData = req.getlData();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }
    
    public SplitterSettingsDTO getSplitterSettings(GetSplitterSettingsRequestDTO getSplitterSettingsRequestDTO) throws Exception{
        String loginId = getSplitterSettingsRequestDTO.getLoginId();
        String moduleId = getSplitterSettingsRequestDTO.getModuleId();
        String screenName = getSplitterSettingsRequestDTO.getScreenName();
        String configName = getSplitterSettingsRequestDTO.getConfigName();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSplitterSettings(loginId, screenName, configName, moduleId);
        SplitterSettingsDTO response = new SplitterSettingsDTO(gUserSettings);
        return response;
    }
    
    public SetSplitterSettingsResponseDTO setSplitterSettings(SplitterSettingsDTO splitterSettingsDTO) throws Exception{
        String loginId = splitterSettingsDTO.getLoginId();
        String moduleId = splitterSettingsDTO.getModuleId();
        String screenName = splitterSettingsDTO.getScreenName();
        String configName = splitterSettingsDTO.getConfigName();
        String ldata = splitterSettingsDTO.getLdata();
        boolean success = gUserSettingDAO.updateGUserSplitterSettings(loginId, screenName, configName, ldata, moduleId);
        SetSplitterSettingsResponseDTO setSplitterSettingsResponseDTO = new SetSplitterSettingsResponseDTO();
        setSplitterSettingsResponseDTO.setSuccess(success);
        return setSplitterSettingsResponseDTO;
    }
}
