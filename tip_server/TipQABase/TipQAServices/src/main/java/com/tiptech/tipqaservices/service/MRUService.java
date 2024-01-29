/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.MRURequestDTO;
import com.tiptech.tipqadatamodel.dto.MRUResponseDTO;
import com.tiptech.tipqadatamodel.dto.SetMRURequestDTO;

import java.sql.Clob;
import java.util.List;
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
    
    public MRUResponseDTO getMRUList(MRURequestDTO mruRequestDTO) throws Exception{
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "USER_PREFERENCES";
        
        String loginId = mruRequestDTO.getLoginId();
        MRUResponseDTO response = new MRUResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        Clob lData = gUserSettings.getLData();
        String s = lData.getSubString(1, (int) lData.length());
        response.setLData(s);
        return response;
    }

    public boolean setMRUList(SetMRURequestDTO req) {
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
