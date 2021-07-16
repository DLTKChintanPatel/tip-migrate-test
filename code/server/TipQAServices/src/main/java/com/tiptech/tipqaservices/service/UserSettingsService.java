// LINT_TAG 149A55F718AE7F585B17603E1BC4559EBECE6120EF48A6B665D3ED1951A2C210
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.GetNcSubAssyStateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubAssyStateSettingsDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UserSettingsGenericRequestDTO;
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
    
    public UserSettingsResponseDTO getGUserSettings(UserSettingsGenericRequestDTO request) throws Exception{
        UserSettingsResponseDTO response = new UserSettingsResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(request.getLoginId(), request.getSettingType(), request.getGenericName(), request.getSpecificName());
        if(gUserSettings != null){
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }

    public boolean setGUserSettings(UserSettingsGenericRequestDTO request) {
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(request.getLoginId(), request.getSettingType(), request.getGenericName(), request.getSpecificName(), request.getlData());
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

    public NcSubAssyStateSettingsDTO getNcSubAssyStateSettings(GetNcSubAssyStateRequestDTO requestDTO) throws Exception {
        long version = 3L;
        String splitterSpecificName = "NC_SUBASSY_PANEL_STATE";
        String loginId = requestDTO.getLoginId();
        String moduleId = requestDTO.getModuleId();
        String screenName = requestDTO.getScreenName();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserNcSubAssyStateSettings(loginId, moduleId, version, screenName, splitterSpecificName);
        NcSubAssyStateSettingsDTO response = new NcSubAssyStateSettingsDTO(gUserSettings);
        return response;
    }

    public SuccessDTO setNcSubAssyStateSettings(NcSubAssyStateSettingsDTO ncSubAssyStateSettingsDTO) {
        String loginId = ncSubAssyStateSettingsDTO.getLoginId();
        String moduleId = ncSubAssyStateSettingsDTO.getModuleId();
        String screenName = ncSubAssyStateSettingsDTO.getScreenName();
        String configName = ncSubAssyStateSettingsDTO.getConfigName();
        String ldata = ncSubAssyStateSettingsDTO.getLdata();
        boolean success = gUserSettingDAO.saveOrUpdateGUserNcSubAssySettings(loginId, screenName, configName, ldata, moduleId);
        SuccessDTO responseDto = new SuccessDTO();
        responseDto.setSuccess(success);
        return responseDto;
    }
}
