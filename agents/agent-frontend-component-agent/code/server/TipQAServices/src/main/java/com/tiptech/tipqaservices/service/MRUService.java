// LINT_TAG 189349291DD464C16BFE351ABCD43E1C6B03D3E993722EBDC2DE9F059FAB353
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.MRUResponseDTO;
import com.tiptech.tipqadatamodel.dto.SetMRURequestDTO;

import java.sql.Clob;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */

@Service(value = "MRUService")
@Scope("singleton")
public class MRUService {
    
    @Autowired
    private GUserSettingsDAO gUserSettingDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    public MRUResponseDTO getMRUList() throws Exception{
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "MRU_ITEMS";
        
        MRUResponseDTO response = new MRUResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(userInfo.getLoginId(), settingType, genericName, specificName);
        Clob lData = gUserSettings.getLData();
        String s = lData.getSubString(1, (int) lData.length());
        response.setLData(s);
        return response;
    }

    public boolean setMRUList(SetMRURequestDTO req) {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "MRU_ITEMS";
        String lData = req.getlData();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(userInfo.getLoginId(), settingType, genericName, specificName, lData);
            
        return response;
    }

 
}
