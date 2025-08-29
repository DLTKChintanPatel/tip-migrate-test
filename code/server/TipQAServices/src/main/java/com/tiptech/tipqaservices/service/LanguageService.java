// LINT_TAG CEDAE57CC5BC3251B89EB05BA046EA95837304796BD0DC74B078676B1070A13A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.type.TypeFactory;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.LanguageListDTO;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.LanguageResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePropertiesRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Properties;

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
    
    public LanguageResponseDTO getAllLanguages(){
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
            String availableLanguages = getAvailableLanguage().getLData();
//            String availableLanguages = "[{\"language\":\"Arabic (Algeria)\",\"langLocale\":\"ar_DZ\"},{\"language\":\"Arabic (Bahrain)\",\"langLocale\":\"ar_BH\"}]";
            List<LanguageListDTO> selectedLanguageList = null;
            HashMap<String, String> hm = new HashMap<>();
            if(availableLanguages != null){
                selectedLanguageList = readLanguageListFromLdata(availableLanguages);
                for(LanguageListDTO listItem : selectedLanguageList) {
                    hm.put(listItem.getLangLocale(), listItem.getLanguage());
                }
            }
            for(int i=0; i< response.getLangList().size(); i++){
               String localeKey = response.getLangList().get(i).getLangLocale();
               if(hm.containsKey(localeKey)){
                   response.getLangList().get(i).setIsEnabled(Boolean.TRUE); 
               }else{
                   response.getLangList().get(i).setIsEnabled(Boolean.FALSE); 
               }
               if(response.getLangList().get(i).getLangLocale().equals(Locale.US.toString())){
                   response.getLangList().get(i).setIsEnabled(Boolean.TRUE);  //en_US will be enabled all the time
               }
            }
         }catch (Exception e) {   
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    public List<LanguageListDTO> readLanguageListFromLdata(String lData) throws IOException{
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        List<LanguageListDTO> selectedLanguageList = mapper.readValue(lData,TypeFactory.defaultInstance().constructCollectionType(List.class, LanguageListDTO.class));
        return selectedLanguageList;
    }
    
    public LanguageListDTO readLanguageFromLdata(String lData) throws IOException{
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        LanguageListDTO selectedLanguage = mapper.readValue(lData,LanguageListDTO.class);
         return selectedLanguage;
    }
    
     public boolean setLanguagePreference(UpdateLanguagePreferanceRequestDTO req) {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "LANGUAGE_PREFERENCES";
        String lData = req.getLanguage();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }

    public LanguageResponseDTO getLanguagePreference(GetLanguagePreferanceRequestDTO req) throws SQLException, IOException {
        final String settingType = "4";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "LANGUAGE_PREFERENCES";

        String loginId = req.getLoginId();
        LanguageResponseDTO response = new LanguageResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGUserSettings(loginId, settingType, genericName, specificName);
        String selectedLangLdata = null;
        if (gUserSettings != null) {
            Clob lData = gUserSettings.getLData();
            selectedLangLdata = lData.getSubString(1, (int) lData.length());
//          response.setLData(s);
        }
        String availableLanguages = getAvailableLanguage().getLData();
        List<LanguageListDTO> allEnabledLanguages = null;
        if(availableLanguages != null){
            allEnabledLanguages = readLanguageListFromLdata(availableLanguages);
            LanguageListDTO selectedLanguage = null;
            if(selectedLangLdata != null){
                selectedLanguage = readLanguageFromLdata(selectedLangLdata);
            }
            if(selectedLanguage != null && allEnabledLanguages != null){
                for(int i=0; i < allEnabledLanguages.size(); i++){
                    if(allEnabledLanguages.get(i).getLangLocale().equals(selectedLanguage.getLanguage())){
                        allEnabledLanguages.get(i).setIsEnabled(Boolean.TRUE); 
                    }else{
                        allEnabledLanguages.get(i).setIsEnabled(Boolean.FALSE); 
                    } 
                }
            }            
        }
        if(allEnabledLanguages == null){
            allEnabledLanguages = new ArrayList<>();
            LanguageListDTO defaultLanguage = new LanguageListDTO();
            defaultLanguage.setIsEnabled(Boolean.TRUE);
            defaultLanguage.setLangLocale(Locale.US.toString());
            defaultLanguage.setLanguage(Locale.US.getDisplayName()); 
            allEnabledLanguages.add(defaultLanguage);
        }
        response.setLangList(allEnabledLanguages);
        return response;
    }
    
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
        final String specificName = "LANGUAGE_PREFERENCES";
        String lData = req.getLanguage();
        String loginId = req.getLoginId();
        boolean response;
        response = gUserSettingDAO.updateGUserSettings(loginId, settingType, genericName, specificName, lData);
            
        return response;
    }
    
    public GetLanguagePreferanceResponseDTO getAvailableLanguage() throws SQLException {
        final String settingType = "7";
        final String genericName = "GLOBAL_SETTING";
        final String specificName = "LANGUAGE_PREFERENCES";

        GetLanguagePreferanceResponseDTO response = new GetLanguagePreferanceResponseDTO();
        GUserSettings gUserSettings = gUserSettingDAO.getGlobalGUserSettings(settingType, genericName, specificName);
        if (gUserSettings != null) {
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int) lData.length());
            response.setLData(s);
        }
        return response;
    }

    public boolean isValidLanguage(String languageLocale, String loginId) throws IOException, SQLException {
        GetLanguagePreferanceRequestDTO request = new GetLanguagePreferanceRequestDTO();
        request.setLoginId(loginId);
        LanguageResponseDTO validLanguages = getLanguagePreference(request);
        for(LanguageListDTO language : validLanguages.getLangList()){
            if(language.getLangLocale().equals(languageLocale)){
                return true;
            }
        }
        return false;
    }

    public static Object getLanguagePropertiesOnly(String contextPath, String extensionOfLanguageToUpload) {
        Object propertyObjectAsJSON = "ERROR";
        if (contextPath == null || contextPath.trim().length() <= 0) {
            throw new IllegalArgumentException("Context Path cannot be NULL or Empty.");
        }

        try {
            Properties languageProperties = PropertyUtil.getLanguageProperties(contextPath, extensionOfLanguageToUpload);
            propertyObjectAsJSON = PropertyUtil.buildAndReturnPropertyObjectAsJSON(languageProperties);
        } catch (Exception ex) {
            logger.error("Exception occurred while loading property files.", ex);
        }
        return propertyObjectAsJSON;
    }

    public void saveCustomLanguageProperties(String contextPath, UpdateLanguagePropertiesRequestDTO req) throws Exception {
        if(req.getChanges() != null && !req.getChanges().isEmpty()) {
            PropertyUtil.saveCustomLanguageProperties(contextPath, req.getLanguage(), req.getChanges());
        }
    }

    public Object getLanguageBasedOnPreference(String loginId, boolean authenticated, String contextPath) throws Exception {
        LanguageResponseDTO preferenceDTO = null;
        try {
            preferenceDTO = getLanguagePreference(new GetLanguagePreferanceRequestDTO(loginId, authenticated));
        } catch (Exception ex) {
            ex.printStackTrace();
        }
        String language = Locale.US.toString();
        if (preferenceDTO != null && !preferenceDTO.getLangList().isEmpty()) {
            language = preferenceDTO.getLangList().stream()
                    .filter(lang -> Boolean.TRUE.equals(lang.getIsEnabled()))
                    .map(LanguageListDTO::getLangLocale)
                    .findFirst()
                    .orElse(Locale.US.toString());
        }
        return getLanguagePropertiesOnly(contextPath, language);
    }
}
